import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import ts from 'typescript';

const compiled = ts.transpileModule(readFileSync(new URL('../src/lib/request-security.ts', import.meta.url), 'utf8'), {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022 },
}).outputText;
const { readRequestJson, allowAssistantRequest } = await import(`data:text/javascript;base64,${Buffer.from(compiled).toString('base64')}`);
const request = body => new Request('https://example.com/api/knowledge-hub', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body });

test('valid JSON is parsed and malformed input is rejected', async () => {
  assert.deepEqual(await readRequestJson(request('{"question":"TB"}')), { question: 'TB' });
  await assert.rejects(readRequestJson(request('{broken')), error => error.status === 400);
});
test('content type and actual streamed size are enforced without Content-Length', async () => {
  await assert.rejects(readRequestJson(new Request('https://example.com', { method: 'POST', body: '{}' })), error => error.status === 415);
  const stream = new ReadableStream({ start(controller) { controller.enqueue(new Uint8Array(80)); controller.enqueue(new Uint8Array(80)); controller.close(); } });
  await assert.rejects(readRequestJson(new Request('https://example.com', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: stream, duplex: 'half' }), 100), error => error.status === 413);
});
test('local limiter caps anonymous requests', async () => {
  const saved = { url: process.env.UPSTASH_REDIS_REST_URL, token: process.env.UPSTASH_REDIS_REST_TOKEN, vercel: process.env.VERCEL };
  delete process.env.UPSTASH_REDIS_REST_URL; delete process.env.UPSTASH_REDIS_REST_TOKEN; delete process.env.VERCEL;
  try { for (let i = 0; i < 10; i++) assert.equal(await allowAssistantRequest(request('{}')), true); assert.equal(await allowAssistantRequest(request('{}')), false); }
  finally { for (const [key, value] of Object.entries({ UPSTASH_REDIS_REST_URL: saved.url, UPSTASH_REDIS_REST_TOKEN: saved.token, VERCEL: saved.vercel })) { if (value === undefined) delete process.env[key]; else process.env[key] = value; } }
});
test('shared limiter uses atomic counters and fails closed if Redis is unavailable', async () => {
  const originalFetch = globalThis.fetch;
  const oldUrl = process.env.UPSTASH_REDIS_REST_URL; const oldToken = process.env.UPSTASH_REDIS_REST_TOKEN;
  process.env.UPSTASH_REDIS_REST_URL = 'https://redis.example.com'; process.env.UPSTASH_REDIS_REST_TOKEN = 'test-token';
  try {
    globalThis.fetch = async (_url, init) => { const body = JSON.parse(init.body); assert.equal(body[0][0], 'EVAL'); assert.equal(body.length, 2); return Response.json([{ result: 11 }, { result: 11 }]); };
    assert.equal(await allowAssistantRequest(request('{}')), false);
    globalThis.fetch = async () => new Response('', { status: 503 });
    await assert.rejects(allowAssistantRequest(request('{}')), error => error.status === 503);
  } finally {
    globalThis.fetch = originalFetch;
    if (oldUrl === undefined) delete process.env.UPSTASH_REDIS_REST_URL; else process.env.UPSTASH_REDIS_REST_URL = oldUrl;
    if (oldToken === undefined) delete process.env.UPSTASH_REDIS_REST_TOKEN; else process.env.UPSTASH_REDIS_REST_TOKEN = oldToken;
  }
});
