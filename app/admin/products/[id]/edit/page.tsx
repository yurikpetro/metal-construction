import { notFound } from "next/navigation";

import { ProductForm } from "@/components/admin/product-form";
import { prisma } from "@/lib/prisma";
import { parseImages, parseSpecifications } from "@/lib/product-json";

export const dynamic = "force-dynamic";

type Params = { params: Promise<{ id: string }> };

export default async function EditProductPage({ params }: Params) {
  const { id } = await params;
  const product = await prisma.product.findUnique({ where: { id } });
  if (!product) notFound();

  const imagesText = parseImages(product.images).join("\n");
  const specs = parseSpecifications(product.specifications);
  const specsText = specs
    ? Object.entries(specs)
        .map(([k, v]) => `${k}: ${v}`)
        .join("\n")
    : "";

  return (
    <ProductForm
      mode="edit"
      initial={{
        id: product.id,
        name: product.name,
        slug: product.slug,
        category: product.category,
        description: product.description,
        shortDescription: product.shortDescription ?? "",
        priceFrom: String(product.priceFrom),
        imagesText,
        specsText,
        isPublished: product.isPublished,
      }}
    />
  );
}
