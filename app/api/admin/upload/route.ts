import { NextResponse } from "next/server";

import { requireAdminSession } from "@/lib/admin-session";
import { saveUploadToPublic } from "@/lib/upload-local";

export async function POST(req: Request) {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const form = await req.formData().catch(() => null);
  if (!form) {
    return NextResponse.json({ error: "Нет данных" }, { status: 400 });
  }

  const file = form.get("file");
  if (!(file instanceof File) || file.size === 0) {
    return NextResponse.json({ error: "Файл не выбран" }, { status: 400 });
  }

  try {
    const saved = await saveUploadToPublic(file);
    return NextResponse.json({ url: saved.url });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Ошибка загрузки";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
