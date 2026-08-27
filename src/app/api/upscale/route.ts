import { NextResponse } from "next/server";

import {
  getUpscaleTask,
  requestUpscale,
  MagnificError,
  type UpscaleOptions,
} from "@/lib/magnific";

/**
 * Server-side proxy for the Magnific upscaler so the API key never reaches the
 * browser.
 *
 *   POST /api/upscale        body: { image, scaleFactor?, prompt?, ... }  -> { taskId, status }
 *   GET  /api/upscale?taskId=<id>                                         -> { taskId, status, generated }
 *
 * The client starts a task with POST, then polls GET until `status` is
 * `COMPLETED` and reads the result from `generated[0]`.
 */

export const runtime = "nodejs";

export async function POST(req: Request) {
  let payload: Partial<UpscaleOptions>;
  try {
    payload = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  if (!payload.image || typeof payload.image !== "string") {
    return NextResponse.json(
      { error: "`image` (URL or base64 string) is required" },
      { status: 400 },
    );
  }

  try {
    const task = await requestUpscale(payload as UpscaleOptions);
    return NextResponse.json(task, { status: 202 });
  } catch (err) {
    return errorResponse(err);
  }
}

export async function GET(req: Request) {
  const taskId = new URL(req.url).searchParams.get("taskId");
  if (!taskId) {
    return NextResponse.json({ error: "`taskId` query param is required" }, { status: 400 });
  }

  try {
    const task = await getUpscaleTask(taskId);
    return NextResponse.json(task);
  } catch (err) {
    return errorResponse(err);
  }
}

function errorResponse(err: unknown) {
  if (err instanceof MagnificError) {
    // Missing key is a server config problem (500); upstream errors are a bad gateway (502).
    const isConfigError = err.message.includes("MAGNIFIC_API_KEY");
    const status = err.status ?? (isConfigError ? 500 : 502);
    return NextResponse.json({ error: err.message }, { status });
  }
  console.error("[/api/upscale]", err);
  return NextResponse.json({ error: "Upscale request failed" }, { status: 500 });
}
