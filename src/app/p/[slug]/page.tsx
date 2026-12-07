import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer, Header } from "@/components/Header";
import { VolumePicker } from "@/components/VolumePicker";
import { Bottle } from "@/components/Bottle";
import { ProductCard } from "@/components/ProductCard";
import { familyLabel, getFragrance, listSimilar } from "@/lib/catalog";
import { toProductDTO } from "@/lib/dto";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

const CONCENTRATION: Record<string, string> = {
  EDT: "Eau de Toilette",
  EDP: "Eau de Parfum",
  EXTRAIT: "Extrait de Parfum",
  PARFUM: "Parfum",
  COLOGNE: "Eau de Cologne",
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const f = await getFragrance(slug);
  return f ? { title: `${f.name} — ${f.brand.name}` } : {};
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const f = await getFragrance(slug);
  if (!f) notFound();

  const similar = (await listSimilar(f.id, f.families)).map(toProductDTO);
  const product = toProductDTO(f);
  const pyramid = [
    { label: "Верх", notes: f.topNotes },
    { label: "Сердце", notes: f.heartNotes },
    { label: "База", notes: f.baseNotes },
  ].filter((row) => row.notes.length > 0);

  return (
    <div className="container">
      <Header />

      <nav aria-label="Хлебные крошки" className="mono crumbs">
        <Link href="/catalog">Каталог</Link>
        <span aria-hidden="true">/</span>
        <span>{f.brand.name}</span>
        <span aria-hidden="true">/</span>
        <span style={{ color: "var(--ink)" }}>{f.name}</span>
      </nav>

      <section className="pdp">
        <div className="pdp-media">
          <div style={{ aspectRatio: "1 / 1", background: f.tint, borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
            <span className="mono corner" style={{ left: 20 }}>{product.num}</span>
            <span className="mono corner" style={{ right: 20 }}>{f.concentration}</span>
            <Bottle width={220} strokeWidth={0.8} detailed />
          </div>
        </div>

        <div className="pdp-info">
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <p className="mono eyebrow">{f.brand.name}</p>
            <h1 style={{ margin: 0, fontSize: "clamp(36px, 4vw, 56px)", fontWeight: 300, letterSpacing: "-.03em", lineHeight: 1.05 }}>{f.name}</h1>
            <p className="muted" style={{ margin: 0, fontSize: 15 }}>
              {[CONCENTRATION[f.concentration], f.brand.country, f.families.map(familyLabel).join(", ").toLowerCase()]
                .filter(Boolean)
                .join(" · ")}
            </p>
          </div>

          <div className="pyramid">
            {pyramid.map((row) => (
              <div key={row.label} className="pyramid-row">
                <span className="mono muted" style={{ fontSize: 11, paddingTop: 3 }}>{row.label}</span>
                <span style={{ fontSize: 15 }}>{row.notes.join(", ").replace(/^./, (c) => c.toUpperCase())}</span>
              </div>
            ))}
          </div>

          <VolumePicker variants={product.variants} />

          <div className="mono muted" style={{ display: "flex", flexDirection: "column", gap: 8, fontSize: 11, textTransform: "none", letterSpacing: ".02em" }}>
            <span>— Отливаем из оригинального флакона</span>
            <span>— Стеклянный атомайзер с маркировкой</span>
          </div>
        </div>
      </section>

      {similar.length > 0 && (
        <section className="section">
          <h2 className="h2" style={{ fontSize: "clamp(26px, 3vw, 36px)" }}>Похожее звучание</h2>
          <div className="grid">
            {similar.map((p) => <ProductCard key={p.slug} p={p} />)}
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
}
