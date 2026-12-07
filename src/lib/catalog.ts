import { db } from "@/lib/db";
import type { Family } from "@/generated/prisma/client";

export const FAMILIES: { id: Family; slug: string; label: string }[] = [
  { id: "WOOD", slug: "wood", label: "Древесные" },
  { id: "AMBER", slug: "amber", label: "Амбровые" },
  { id: "FRESH", slug: "fresh", label: "Свежие" },
  { id: "MUSK", slug: "musk", label: "Мускусные" },
  { id: "LEATHER", slug: "leather", label: "Кожаные" },
  { id: "FLORAL", slug: "floral", label: "Цветочные" },
  { id: "CITRUS", slug: "citrus", label: "Цитрусовые" },
  { id: "SPICY", slug: "spicy", label: "Пряные" },
];

export function familyBySlug(slug?: string) {
  return FAMILIES.find((f) => f.slug === slug);
}

export function familyLabel(id: Family) {
  return FAMILIES.find((f) => f.id === id)?.label ?? id;
}

const withBrandAndVariants = {
  brand: true,
  variants: {
    where: { isActive: true },
    orderBy: [{ kind: "asc" as const }, { volumeMl: "asc" as const }],
  },
};

export async function listFragrances(family?: Family) {
  return db.fragrance.findMany({
    where: { isPublished: true, ...(family ? { families: { has: family } } : {}) },
    include: withBrandAndVariants,
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
  });
}

export async function getFragrance(slug: string) {
  return db.fragrance.findFirst({
    where: { slug, isPublished: true },
    include: withBrandAndVariants,
  });
}

export async function listSimilar(id: string, families: Family[], take = 3) {
  return db.fragrance.findMany({
    where: { isPublished: true, id: { not: id }, families: { hasSome: families } },
    include: withBrandAndVariants,
    orderBy: { sortOrder: "asc" },
    take,
  });
}

/** Families that have at least one published fragrance — only these show as filter chips */
export async function activeFamilies() {
  const rows = await db.fragrance.findMany({
    where: { isPublished: true },
    select: { families: true },
  });
  const present = new Set(rows.flatMap((r) => r.families));
  return FAMILIES.filter((f) => present.has(f.id));
}

export type FragranceWithVariants = Awaited<ReturnType<typeof listFragrances>>[number];

export function formatRub(kopecks: number) {
  return new Intl.NumberFormat("ru-RU").format(Math.round(kopecks / 100)) + " ₽";
}

export function pluralRu(n: number, one: string, few: string, many: string) {
  const m10 = n % 10;
  const m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 10 || m100 >= 20)) return few;
  return many;
}
