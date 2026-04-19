import "dotenv/config";
import bcrypt from "bcryptjs";
import { ProductCategory } from "@prisma/client";

import { prisma } from "../lib/prisma";

async function main() {
  const email = (process.env.ADMIN_EMAIL || "admin@example.com").toLowerCase();
  const password = process.env.ADMIN_PASSWORD || "change-me-strong";

  const passwordHash = await bcrypt.hash(password, 12);
  await prisma.adminUser.upsert({
    where: { email },
    create: { email, passwordHash },
    update: { passwordHash },
  });

  const samples = [
    {
      name: "Входная дверь для капремонта ЖК (стандарт)",
      slug: "vhodnaya-dver-kapremont-zhk",
      category: ProductCategory.DOORS,
      shortDescription: "Надёжная сварная коробка, усиленные петли, антивандальное покрытие.",
      description:
        "Изготовление под типовые проемы капитального ремонта. Возможны варианты заполнения, фурнитуры и цвета по согласованию. Порошковое покрытие, контроль геометрии на производстве.",
      priceFrom: 42000,
      images: [
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1600&q=80",
        "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1600&q=80",
      ],
      specifications: {
        "Производство": "Россия, собственный цех",
        "Срок изготовления": "от 10 рабочих дней",
        "Покрытие": "Порошковая краска (RAL по запросу)",
      },
    },
    {
      name: "Техническая дверь с классом огнестойкости",
      slug: "tehnicheskaya-protivopozharnaya",
      category: ProductCategory.DOORS,
      shortDescription: "Для инженерных помещений и эвакуационных маршрутов — по проекту и нормам.",
      description:
        "Проектирование и изготовление технических и противопожарных дверей с комплектом документации для согласований. Возможна установка доводчиков, антипаник и доводчиков по ТЗ.",
      priceFrom: 58000,
      images: [
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
      ],
      specifications: {
        "Исполнение": "По эскизу / по проекту",
        "Монтаж": "По согласованию",
      },
    },
    {
      name: "Секционное ограждение 3D-сетка",
      slug: "sekcionnoe-ograzhdenie-3d",
      category: ProductCategory.FENCES,
      shortDescription: "Современный вид, быстрый монтаж, стойкое полимерное покрытие.",
      description:
        "Панели 3D-сетка на столбах с заглублением или плитой. Расчёт по периметру, высоте и типу покрытия. Доставка и монтаж по региону.",
      priceFrom: 3200,
      images: [
        "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&w=1600&q=80",
      ],
      specifications: {
        "Высота": "1.5–2.4 м (по запросу)",
        "Покрытие": "Полимерное",
      },
    },
    {
      name: "Парапетное ограждение кровли",
      slug: "parapetnoe-ograzhdenie-krovli",
      category: ProductCategory.ROOF_RAILINGS,
      shortDescription: "Оцинковка/нержавейка, крепление по несущим элементам, проходные элементы.",
      description:
        "Изготовление парапетных и кровельных ограждений по размерам объекта. Обследование узлов крепления, сварка в цехе, антикоррозийная обработка и покраска.",
      priceFrom: 9500,
      images: [
        "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1600&q=80",
      ],
      specifications: {
        "Материал": "Сталь оцинкованная / нержавеющая сталь",
        "Монтаж": "Бригада производителя",
      },
    },
    {
      name: "Козырёк входной группы",
      slug: "kozyrek-vhodnoy-gruppy",
      category: ProductCategory.OTHER,
      shortDescription: "Несущий каркас, облицовка, водосток — под архитектуру фасада.",
      description:
        "Индивидуальный проект козырька: нагрузки, крепление, дренаж, интеграция с освещением. Производство и монтаж «под ключ».",
      priceFrom: 68000,
      images: [
        "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1600&q=80",
      ],
      specifications: {
        "Проектирование": "По фото/обмеру",
        "Сроки": "По согласованию",
      },
    },
  ];

  for (const p of samples) {
    await prisma.product.upsert({
      where: { slug: p.slug },
      create: {
        name: p.name,
        slug: p.slug,
        category: p.category,
        shortDescription: p.shortDescription,
        description: p.description,
        priceFrom: p.priceFrom,
        images: p.images,
        specifications: p.specifications,
        isPublished: true,
      },
      update: {
        name: p.name,
        category: p.category,
        shortDescription: p.shortDescription,
        description: p.description,
        priceFrom: p.priceFrom,
        images: p.images,
        specifications: p.specifications,
        isPublished: true,
      },
    });
  }

  console.log("Seed OK:", { admin: email, products: samples.length });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
