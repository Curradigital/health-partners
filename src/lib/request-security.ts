import { createHash } from 'node:crypto';

export class RequestError extends Error {
  constructor(message: string, readonly status: number) { super(message); }
}

/** Bound actual streamed bytes, even when Content-Length is absent or false. */
export async function readRequestJson(request: Request, maxBytes = 350000): Promise<unknown> {
  if (!request.headers.get('content-type')?.toLowerCase().startsWith('application/json')) throw new RequestError('Send a JSON request.', 415);
  if (Number(request.headers.get('content-length')) > maxBytes) throw new RequestError('The request is too large. Start a new conversation.', 413);
  if (!request.body) throw new RequestError('Please send a question.', 400);
  const reader = request.body.getReader();
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => { void reader.cancel(); reject(new RequestError('The request timed out.', 408)); }, 5000);
  });
  try {
    return await Promise.race([timeout, (async () => {
      let bytes = 0;
      const chunks: Uint8Array[] = [];
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        bytes += value.byteLength;
        if (bytes > maxBytes) { void reader.cancel(); throw new RequestError('The request is too large. Start a new conversation.', 413); }
        chunks.push(value);
      }
      try { return JSON.parse(Buffer.concat(chunks).toString('utf8')); }
      catch { throw new RequestError('Please send a valid question.', 400); }
    })()]);
  } finally { clearTimeout(timer); reader.releaseLock(); }
}

const buckets = new Map<string, { count: number; until: number }>();
/** Per-instance fallback. Configure Redis or Vercel Firewall for shared limits. */
function localLimit(key: string, limit: number, seconds: number) {
  const now = Date.now();
  for (const [id, value] of buckets) if (value.until <= now) buckets.delete(id);
  const bucket = buckets.get(key) || { count: 0, until: now + seconds * 1000 };
  if (!buckets.has(key) && buckets.size >= 2000) return false;
  bucket.count++;
  buckets.set(key, bucket);
  return bucket.count <= limit;
}

export async function allowAssistantRequest(request: Request): Promise<boolean> {
  // Vercel overwrites x-real-ip. Never trust arbitrary forwarded headers on a
  // self-hosted server: its fallback intentionally shares a single bucket.
  const ip = process.env.VERCEL === '1' ? request.headers.get('x-real-ip') || 'unknown' : 'local';
  const id = createHash('sha256').update(ip).digest('hex');
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url && !token) return localLimit(`assistant:${id}`, 10, 60) && localLimit('assistant:global', 100, 60);
  if (!url?.startsWith('https://') || !token) throw new RequestError('The assistant is temporarily unavailable.', 503);
  // Atomic counters and expirations shared by every Vercel function instance.
  const script = "local n=redis.call('INCR',KEYS[1]); if n==1 then redis.call('EXPIRE',KEYS[1],ARGV[1]) end; return n";
  try {
    const response = await fetch(`${url.replace(/\/$/, '')}/pipeline`, {
      method: 'POST', headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify([
        ['EVAL', script, '1', `hp:assistant:${id}`, '60'],
        ['EVAL', script, '1', 'hp:assistant:global', '60'],
      ]), cache: 'no-store', signal: AbortSignal.timeout(3000),
    });
    if (!response.ok) throw new Error('Limiter unavailable');
    const data = await response.json();
    if (!Array.isArray(data) || data.length !== 2 || data.some(item => !Number.isInteger(item.result) || item.result < 1)) throw new Error('Invalid limiter response');
    return data[0].result <= 10 && data[1].result <= 100;
  } catch { throw new RequestError('The assistant is temporarily unavailable. Please try again later.', 503); }
}
