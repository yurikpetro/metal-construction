import { ProductCategory } from "@prisma/client";

import { ProductForm } from "@/components/admin/product-form";

export default function NewProductPage() {
  return (
    <ProductForm
      mode="create"
      initial={{
        name: "",
        slug: "",
        category: ProductCategory.DOORS,
        description: "",
        shortDescription: "",
        priceFrom: "0",
        imagesText: "",
        specsText: "",
        isPublished: true,
      }}
    />
  );
}
