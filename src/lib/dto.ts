import type { FragranceWithVariants } from "@/lib/catalog";
import { familyLabel } from "@/lib/catalog";

export type VariantDTO = {
  id: string;
  kind: "DECANT" | "FULL";
  volumeMl: number;
  priceKopecks: number;
};

export type ProductDTO = {
  slug: string;
  num: string;
  name: string;
  brand: string;
  tint: string;
  familyLabel: string;
  notesLine: string;
  variants: VariantDTO[];
};

export function toProductDTO(f: FragranceWithVariants): ProductDTO {
  const notes = [...f.topNotes, ...f.heartNotes, ...f.baseNotes];
  const line = notes.slice(0, 4).join(" · ");
  return {
    slug: f.slug,
    num: `№ ${String(f.sortOrder + 1).padStart(2, "0")}`,
    name: f.name,
    brand: f.brand.name,
    tint: f.tint,
    familyLabel: f.families[0] ? familyLabel(f.families[0]) : "",
    notesLine: line ? line.charAt(0).toUpperCase() + line.slice(1) : "",
    variants: f.variants.map((v) => ({
      id: v.id,
      kind: v.kind,
      volumeMl: v.volumeMl,
      priceKopecks: v.priceKopecks,
    })),
  };
}
