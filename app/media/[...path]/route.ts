import path from "node:path";
import { getImagePaths, readImage } from "@/lib/content";

// Serves the images that live next to each project's index.mdx.
export const dynamic = "force-static";

const TYPES: Record<string, string> = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
};

export function generateStaticParams() {
  return getImagePaths().map((segments) => ({ path: segments }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ path: string[] }> }
) {
  const segments = (await params).path;
  const file = readImage(segments);
  if (!file) return new Response("Not found", { status: 404 });
  const type = TYPES[path.extname(segments.at(-1) ?? "").toLowerCase()];
  return new Response(new Uint8Array(file), {
    headers: { "Content-Type": type },
  });
}
