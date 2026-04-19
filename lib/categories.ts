import type { ProductCategory } from "@prisma/client";

export const CATEGORY_LABELS: Record<ProductCategory, string> = {
  DOORS: "Двери",
  FENCES: "Заборы и ограждения",
  ROOF_RAILINGS: "Ограждения крыши",
  OTHER: "Другое",
};

export const CATEGORY_ORDER: ProductCategory[] = [
  "DOORS",
  "FENCES",
  "ROOF_RAILINGS",
  "OTHER",
];
