import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import {
  PrismaClient,
  type Concentration,
  type Family,
} from "../src/generated/prisma/client";

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL! }),
});

type SeedFragrance = {
  slug: string;
  name: string;
  brand: { slug: string; name: string; country: string };
  concentration: Concentration;
  families: Family[];
  top: string[];
  heart: string[];
  base: string[];
  tint: string;
  fullMl: number;
  // ТЕСТОВЫЕ цены в рублях: [2 мл, 5 мл, 10 мл, флакон]. Реальные выставите в админке (шаг 4).
  prices: [number, number, number, number];
};

const fragrances: SeedFragrance[] = [
  {
    slug: "baccarat-rouge-540",
    name: "Baccarat Rouge 540",
    brand: { slug: "mfk", name: "Maison Francis Kurkdjian", country: "Франция" },
    concentration: "EDP",
    families: ["AMBER", "WOOD"],
    top: ["шафран", "жасмин"],
    heart: ["амбровое дерево", "амбергрис"],
    base: ["смола ели", "кедр"],
    tint: "#EFE4DD",
    fullMl: 70,
    prices: [1000, 2000, 3500, 30000],
  },
  {
    slug: "santal-33",
    name: "Santal 33",
    brand: { slug: "le-labo", name: "Le Labo", country: "США" },
    concentration: "EDP",
    families: ["WOOD", "LEATHER"],
    top: ["фиалка", "кардамон"],
    heart: ["ирис", "амброксан", "сандал"],
    base: ["папирус", "кедр", "кожа"],
    tint: "#E8E4DA",
    fullMl: 100,
    prices: [1000, 2000, 3500, 30000],
  },
  {
    slug: "gypsy-water",
    name: "Gypsy Water",
    brand: { slug: "byredo", name: "Byredo", country: "Швеция" },
    concentration: "EDP",
    families: ["WOOD", "FRESH"],
    top: ["бергамот", "лимон", "перец", "можжевельник"],
    heart: ["ладан", "сосновая хвоя", "ирис"],
    base: ["амбра", "ваниль", "сандал"],
    tint: "#E2E7E3",
    fullMl: 100,
    prices: [1000, 2000, 3500, 30000],
  },
  {
    slug: "molecule-01",
    name: "Molecule 01",
    brand: { slug: "escentric-molecules", name: "Escentric Molecules", country: "Германия" },
    concentration: "EDT",
    families: ["MUSK", "WOOD"],
    top: [],
    heart: ["Iso E Super"],
    base: [],
    tint: "#E4E5EB",
    fullMl: 100,
    prices: [1000, 2000, 3500, 30000],
  },
];

async function main() {
  for (const [i, f] of fragrances.entries()) {
    const brand = await prisma.brand.upsert({
      where: { slug: f.brand.slug },
      update: {},
      create: f.brand,
    });

    const data = {
      name: f.name,
      brandId: brand.id,
      concentration: f.concentration,
      families: f.families,
      topNotes: f.top,
      heartNotes: f.heart,
      baseNotes: f.base,
      tint: f.tint,
      sortOrder: i,
    };
    const fragrance = await prisma.fragrance.upsert({
      where: { slug: f.slug },
      update: data,
      create: { slug: f.slug, ...data },
    });

    const variants = [
      { kind: "DECANT" as const, volumeMl: 2, price: f.prices[0] },
      { kind: "DECANT" as const, volumeMl: 5, price: f.prices[1] },
      { kind: "DECANT" as const, volumeMl: 10, price: f.prices[2] },
      { kind: "FULL" as const, volumeMl: f.fullMl, price: f.prices[3] },
    ];
    for (const v of variants) {
      const sku = `${f.slug}-${v.kind === "FULL" ? "full" : "d"}${v.volumeMl}`;
      await prisma.variant.upsert({
        where: { sku },
        update: { priceKopecks: v.price * 100 },
        create: {
          sku,
          fragranceId: fragrance.id,
          kind: v.kind,
          volumeMl: v.volumeMl,
          priceKopecks: v.price * 100,
        },
      });
    }

    // Тестовый флакон-источник для распива (код маркировки — заглушка)
    const dataMatrix = `TEST-DM-${f.slug}`;
    await prisma.sourceBottle.upsert({
      where: { dataMatrix },
      update: {},
      create: {
        dataMatrix,
        fragranceId: fragrance.id,
        volumeMl: f.fullMl,
        remainingMl: f.fullMl,
        purpose: "DECANT_SOURCE",
      },
    });
  }

  const counts = {
    brands: await prisma.brand.count(),
    fragrances: await prisma.fragrance.count(),
    variants: await prisma.variant.count(),
    bottles: await prisma.sourceBottle.count(),
  };
  console.log("Seed done:", counts);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
