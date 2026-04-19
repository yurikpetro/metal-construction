import type { Prisma } from "@prisma/client";

export function parseImages(images: Prisma.JsonValue): string[] {
  if (!Array.isArray(images)) return [];
  return images.filter((x): x is string => typeof x === "string");
}

export function parseSpecifications(
  specs: Prisma.JsonValue | null | undefined,
): Record<string, string> | null {
  if (specs === null || specs === undefined) return null;
  if (typeof specs !== "object" || Array.isArray(specs)) return null;
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(specs as Record<string, unknown>)) {
    if (typeof v === "string") out[k] = v;
    else if (typeof v === "number" || typeof v === "boolean") out[k] = String(v);
  }
  return Object.keys(out).length ? out : null;
}
