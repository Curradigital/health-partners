import "server-only";

import { env } from "@/lib/env";

/**
 * Minimal typed client for the Magnific AI image upscaler.
 * Docs: https://docs.magnific.com/api-reference/image-upscaler-creative/post-image-upscaler
 *
 * Server-only — the `server-only` import above throws a build error if this is
 * ever pulled into a client bundle, keeping MAGNIFIC_API_KEY off the browser.
 *
 * Reusing this in another project: copy this file and swap `env.MAGNIFIC_API_KEY`
 * for `process.env.MAGNIFIC_API_KEY` (and drop the `@/lib/env` import).
 */

const BASE_URL = "https://api.magnific.com/v1/ai";

export type ScaleFactor = "2x" | "4x" | "8x" | "16x";

export type OptimizedFor =
  | "standard"
  | "soft_portraits"
  | "hard_portraits"
  | "art_n_illustration"
  | "videogame_assets"
  | "nature_n_landscapes"
  | "films_n_photography"
  | "3d_renders"
  | "science_fiction_n_horror";

export type Engine =
  | "automatic"
  | "magnific_illusio"
  | "magnific_sharpy"
  | "magnific_sparkle";

export type TaskStatus = "CREATED" | "IN_PROGRESS" | "COMPLETED" | "FAILED";

export interface UpscaleOptions {
  /**
   * The image to upscale — either a public https URL (best quality) or a raw
   * base64 string with no `data:` prefix. Output is capped at 25.3M pixels.
   */
  image: string;
  scaleFactor?: ScaleFactor;
  optimizedFor?: OptimizedFor;
  /** Prompt to guide the upscale. Reuse the original generation prompt for AI images. */
  prompt?: string;
  /** AI creativity, -10..10 (default 0). */
  creativity?: number;
  /** Definition / detail level, -10..10 (default 0). */
  hdr?: number;
  /** Resemblance to the original, -10..10 (default 0). */
  resemblance?: number;
  /** Prompt strength / intricacy per pixel, -10..10 (default 0). */
  fractality?: number;
  engine?: Engine;
  /** Scan and filter NSFW content from the output (default false). */
  filterNsfw?: boolean;
  /** Optional callback URL notified whenever the task changes status. */
  webhookUrl?: string;
}

export interface UpscaleTask {
  taskId: string;
  status: TaskStatus;
  /** Result image URLs — populated once `status` is `COMPLETED`. */
  generated: string[];
}

interface RawTaskResponse {
  data: {
    task_id: string;
    status: TaskStatus;
    generated: string[] | null;
  };
}

class MagnificError extends Error {
  constructor(
    message: string,
    readonly status?: number,
  ) {
    super(message);
    this.name = "MagnificError";
  }
}

export { MagnificError };

function apiKey(): string {
  if (!env.MAGNIFIC_API_KEY) {
    throw new MagnificError(
      "MAGNIFIC_API_KEY is not set — add it to .env (see .env.example).",
    );
  }
  return env.MAGNIFIC_API_KEY;
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    ...init,
    headers: {
      "x-magnific-api-key": apiKey(),
      ...(init?.body ? { "Content-Type": "application/json" } : {}),
      ...init?.headers,
    },
    // Upscale tasks are one-shot; never serve a cached response.
    cache: "no-store",
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new MagnificError(
      `Magnific API ${res.status} ${res.statusText}${detail ? `: ${detail}` : ""}`,
      res.status,
    );
  }

  return res.json() as Promise<T>;
}

function normalize(raw: RawTaskResponse): UpscaleTask {
  return {
    taskId: raw.data.task_id,
    status: raw.data.status,
    generated: raw.data.generated ?? [],
  };
}

/** Start an upscale task. Returns immediately with a `taskId` to poll. */
export async function requestUpscale(options: UpscaleOptions): Promise<UpscaleTask> {
  const body: Record<string, unknown> = { image: options.image };

  if (options.scaleFactor) body.scale_factor = options.scaleFactor;
  if (options.optimizedFor) body.optimized_for = options.optimizedFor;
  if (options.prompt) body.prompt = options.prompt;
  if (options.creativity !== undefined) body.creativity = options.creativity;
  if (options.hdr !== undefined) body.hdr = options.hdr;
  if (options.resemblance !== undefined) body.resemblance = options.resemblance;
  if (options.fractality !== undefined) body.fractality = options.fractality;
  if (options.engine) body.engine = options.engine;
  if (options.filterNsfw !== undefined) body.filter_nsfw = options.filterNsfw;
  if (options.webhookUrl) body.webhook_url = options.webhookUrl;

  const raw = await request<RawTaskResponse>("/image-upscaler", {
    method: "POST",
    body: JSON.stringify(body),
  });
  return normalize(raw);
}

/** Fetch the current status (and result, once ready) of an upscale task. */
export async function getUpscaleTask(taskId: string): Promise<UpscaleTask> {
  const raw = await request<RawTaskResponse>(
    `/image-upscaler/${encodeURIComponent(taskId)}`,
  );
  return normalize(raw);
}

export interface WaitOptions {
  /** Delay between status checks. Default 3000ms. */
  pollIntervalMs?: number;
  /** Give up after this long. Default 180000ms (3 min). */
  timeoutMs?: number;
  signal?: AbortSignal;
}

/**
 * Start an upscale and poll until it finishes. Resolves with the completed
 * task (`generated[0]` is the result URL) or throws on FAILED / timeout.
 *
 * For production, prefer `requestUpscale` + a `webhookUrl` over long-lived
 * polling in a request handler.
 */
export async function upscaleAndWait(
  options: UpscaleOptions,
  { pollIntervalMs = 3000, timeoutMs = 180_000, signal }: WaitOptions = {},
): Promise<UpscaleTask> {
  const { taskId } = await requestUpscale(options);
  const deadline = Date.now() + timeoutMs;

  while (Date.now() < deadline) {
    signal?.throwIfAborted();
    await new Promise((resolve) => setTimeout(resolve, pollIntervalMs));

    const task = await getUpscaleTask(taskId);
    if (task.status === "COMPLETED") return task;
    if (task.status === "FAILED") {
      throw new MagnificError(`Upscale task ${taskId} failed`);
    }
  }

  throw new MagnificError(
    `Upscale task ${taskId} did not complete within ${timeoutMs}ms`,
  );
}
