import { randomBytes } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const MAX_BYTES = 8 * 1024 * 1024;
const ALLOWED = new Set(["image/jpeg", "image/png", "image/webp", "application/pdf"]);

export async function saveUploadToPublic(file: File): Promise<{ url: string; name: string }> {
  if (file.size > MAX_BYTES) {
    throw new Error("Файл слишком большой (макс. 8 МБ)");
  }
  if (!ALLOWED.has(file.type)) {
    throw new Error("Допустимы JPG, PNG, WebP, PDF");
  }

  const buf = Buffer.from(await file.arrayBuffer());
  const ext =
    file.type === "image/jpeg"
      ? ".jpg"
      : file.type === "image/png"
        ? ".png"
        : file.type === "image/webp"
          ? ".webp"
          : ".pdf";

  const name = `${Date.now()}-${randomBytes(8).toString("hex")}${ext}`;
  const dir = path.join(process.cwd(), "public", "uploads");
  await mkdir(dir, { recursive: true });
  const fsPath = path.join(dir, name);
  await writeFile(fsPath, buf);

  return { url: `/uploads/${name}`, name };
}
