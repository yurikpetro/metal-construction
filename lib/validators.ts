import { z } from "zod";
import { LeadType, LeadStatus, ProductCategory } from "@prisma/client";

const optionalEmail = z.preprocess(
  (v) => (v === "" || v === null || v === undefined ? undefined : v),
  z.string().email().optional(),
);

export const leadCreateSchema = z.object({
  type: z.nativeEnum(LeadType),
  name: z.string().min(2, "Укажите имя"),
  phone: z.string().min(6, "Укажите телефон"),
  email: optionalEmail,
  message: z.string().optional(),
  productId: z.string().optional(),
  metadata: z.record(z.string(), z.unknown()).optional(),
});

export const customLeadFormSchema = z.object({
  type: z.literal(LeadType.CUSTOM),
  name: z.string().min(2),
  phone: z.string().min(6),
  email: optionalEmail,
  message: z.string().optional(),
  projectDescription: z.string().min(10, "Опишите задачу"),
  dimensions: z.string().optional(),
  material: z.string().optional(),
  coating: z.string().optional(),
  quantity: z.string().optional(),
  deadline: z.string().optional(),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export const productCreateSchema = z.object({
  name: z.string().min(2),
  slug: z
    .string()
    .min(2)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "slug: латиница и дефисы"),
  category: z.nativeEnum(ProductCategory),
  description: z.string().min(10),
  shortDescription: z.string().optional(),
  priceFrom: z.coerce.number().positive(),
  images: z.array(z.string()).min(1),
  specifications: z.record(z.string(), z.string()).optional(),
  isPublished: z.boolean().optional(),
});

export const leadStatusSchema = z.object({
  status: z.nativeEnum(LeadStatus),
});
