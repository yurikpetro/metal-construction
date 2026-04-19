import { LeadType, Prisma } from "@prisma/client";
import { NextResponse } from "next/server";

import { sendLeadNotificationEmail } from "@/lib/email";
import { prisma } from "@/lib/prisma";
import { saveUploadToPublic } from "@/lib/upload-local";
import { customLeadFormSchema, leadCreateSchema } from "@/lib/validators";

function escapeHtml(s: string) {
  return s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export async function POST(req: Request) {
  const contentType = req.headers.get("content-type") || "";

  try {
    if (contentType.includes("multipart/form-data")) {
      const form = await req.formData();
      const type = String(form.get("type") || "");
      if (type !== LeadType.CUSTOM) {
        return NextResponse.json({ error: "Неверный тип заявки" }, { status: 400 });
      }

      const fileEntries = form.getAll("files").filter((x): x is File => x instanceof File);
      const urls: string[] = [];
      for (const f of fileEntries) {
        if (f.size === 0) continue;
        const saved = await saveUploadToPublic(f);
        urls.push(saved.url);
      }

      const base = {
        type: LeadType.CUSTOM,
        name: String(form.get("name") || ""),
        phone: String(form.get("phone") || ""),
        email: String(form.get("email") || ""),
        message: String(form.get("message") || "") || undefined,
        projectDescription: String(form.get("projectDescription") || ""),
        dimensions: String(form.get("dimensions") || "") || undefined,
        material: String(form.get("material") || "") || undefined,
        coating: String(form.get("coating") || "") || undefined,
        quantity: String(form.get("quantity") || "") || undefined,
        deadline: String(form.get("deadline") || "") || undefined,
      };

      const parsed = customLeadFormSchema.safeParse({
        ...base,
        type: LeadType.CUSTOM,
      });
      if (!parsed.success) {
        return NextResponse.json({ error: "Проверьте поля формы", issues: parsed.error.flatten() }, { status: 400 });
      }

      const data = parsed.data;
      const metadata = {
        projectDescription: data.projectDescription,
        dimensions: data.dimensions,
        material: data.material,
        coating: data.coating,
        quantity: data.quantity,
        deadline: data.deadline,
        attachments: urls,
      };

      const lead = await prisma.lead.create({
        data: {
          type: LeadType.CUSTOM,
          name: data.name,
          phone: data.phone,
          email: data.email || null,
          message: data.message || null,
          metadata,
        },
      });

      await sendLeadNotificationEmail({
        subject: `Новая заявка «На заказ» — ${lead.name}`,
        html: `<p><b>Имя:</b> ${escapeHtml(lead.name)}</p>
<p><b>Телефон:</b> ${escapeHtml(lead.phone)}</p>
${lead.email ? `<p><b>Email:</b> ${escapeHtml(lead.email)}</p>` : ""}
<p><b>Описание:</b> ${escapeHtml(data.projectDescription)}</p>
<p><b>Вложения:</b> ${urls.map((u) => `<a href="${escapeHtml(u)}">${escapeHtml(u)}</a>`).join(", ") || "—"}</p>`,
      });

      return NextResponse.json({ ok: true, id: lead.id });
    }

    const json = await req.json().catch(() => null);
    const parsed = leadCreateSchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json({ error: "Неверные данные", issues: parsed.error.flatten() }, { status: 400 });
    }

    const body = parsed.data;
    const lead = await prisma.lead.create({
      data: {
        type: body.type,
        name: body.name,
        phone: body.phone,
        email: body.email || null,
        message: body.message || null,
        productId: body.productId || null,
        metadata: (body.metadata ?? undefined) as Prisma.InputJsonValue | undefined,
      },
    });

    await sendLeadNotificationEmail({
      subject: `Новая заявка (${body.type}) — ${lead.name}`,
      html: `<p><b>Тип:</b> ${escapeHtml(body.type)}</p>
<p><b>Имя:</b> ${escapeHtml(lead.name)}</p>
<p><b>Телефон:</b> ${escapeHtml(lead.phone)}</p>
${lead.email ? `<p><b>Email:</b> ${escapeHtml(lead.email)}</p>` : ""}
${lead.message ? `<p><b>Сообщение:</b> ${escapeHtml(lead.message)}</p>` : ""}
${lead.productId ? `<p><b>Product ID:</b> ${escapeHtml(lead.productId)}</p>` : ""}`,
    });

    return NextResponse.json({ ok: true, id: lead.id });
  } catch (e) {
    console.error(e);
    const message = e instanceof Error ? e.message : "Ошибка сервера";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
