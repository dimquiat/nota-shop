import type { Metadata } from "next";
import Link from "next/link";
import { Footer, Header } from "@/components/Header";
import { ProductCard } from "@/components/ProductCard";
import { activeFamilies, familyBySlug, listFragrances, pluralRu } from "@/lib/catalog";
import { toProductDTO } from "@/lib/dto";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Каталог" };

type Props = { searchParams: Promise<{ family?: string }> };

export default async function CatalogPage({ searchParams }: Props) {
  const { family: familySlug } = await searchParams;
  const family = familyBySlug(familySlug);
  const [fragrances, families] = await Promise.all([listFragrances(family?.id), activeFamilies()]);
  const products = fragrances.map(toProductDTO);
  const n = products.length;

  return (
    <div className="container">
      <Header current="catalog" />

      <section className="section" style={{ borderTop: 0 }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 24, justifyContent: "space-between", alignItems: "flex-end" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <p className="mono eyebrow">Каталог</p>
            <h1 className="h2">{family ? family.label : "Все ароматы"}</h1>
          </div>
          <p className="mono" style={{ margin: 0, fontSize: 12 }} aria-live="polite">
            {n ? `Найдено: ${n} ${pluralRu(n, "аромат", "аромата", "ароматов")}` : "Ничего не найдено"}
          </p>
        </div>

        <nav className="chips" aria-label="Семейства нот">
          <Link href="/catalog" className="chip" aria-current={!family ? "true" : undefined}>Все</Link>
          {families.map((f) => (
            <Link
              key={f.id}
              href={`/catalog?family=${f.slug}`}
              className="chip"
              aria-current={family?.id === f.id ? "true" : undefined}
            >
              {f.label}
            </Link>
          ))}
        </nav>

        {n > 0 ? (
          <div className="grid">
            {products.map((p) => <ProductCard key={p.slug} p={p} />)}
          </div>
        ) : (
          <p className="muted">В этом семействе пока нет ароматов.</p>
        )}
      </section>

      <Footer />
    </div>
  );
}
