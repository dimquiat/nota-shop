import Link from "next/link";
import { Bottle, Vial } from "@/components/Bottle";
import { Footer, Header } from "@/components/Header";
import { ProductCard } from "@/components/ProductCard";
import { activeFamilies, listFragrances } from "@/lib/catalog";
import { toProductDTO } from "@/lib/dto";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [fragrances, families] = await Promise.all([listFragrances(), activeFamilies()]);
  const featured = fragrances[0];
  const products = fragrances.slice(0, 4).map(toProductDTO);

  return (
    <div className="container">
      <Header current="home" />

      <section id="finder" className="hero">
        <div className="hero-text">
          <p className="mono eyebrow">Нишевая и селективная парфюмерия</p>
          <h1>Оригинальные ароматы флаконом и на распив</h1>
          <p className="hero-lead">Атомайзеры 2, 5 и 10 мл из оригинальных флаконов.</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <p className="mono eyebrow">Подобрать по нотам</p>
            <nav className="chips" aria-label="Семейства нот">
              {families.map((f) => (
                <Link key={f.id} href={`/catalog?family=${f.slug}`} className="chip">{f.label}</Link>
              ))}
            </nav>
          </div>
          <div>
            <Link href="/catalog" className="btn btn-primary">Весь каталог</Link>
          </div>
        </div>

        <div className="hero-visual">
          <span className="mono corner" style={{ left: 20 }}>№ 01</span>
          {featured && (
            <span className="mono corner" style={{ right: 20 }}>
              2 мл → {featured.variants.find((v) => v.kind === "FULL")?.volumeMl ?? 70} мл
            </span>
          )}
          <Bottle width={190} strokeWidth={0.9} detailed />
          <Vial width={44} />
          {featured && (
            <div className="spec">
              <p className="mono eyebrow" style={{ fontSize: 11 }}>{featured.brand.name}</p>
              <p style={{ margin: 0, fontSize: 18, fontWeight: 500 }}>{featured.name}</p>
              <div className="mono" style={{ display: "grid", gridTemplateColumns: "72px 1fr", rowGap: 6, fontSize: 11, textTransform: "none", letterSpacing: ".02em" }}>
                {featured.topNotes.length > 0 && (<><span className="muted">ВЕРХ</span><span>{featured.topNotes.join(", ")}</span></>)}
                {featured.heartNotes.length > 0 && (<><span className="muted">СЕРДЦЕ</span><span>{featured.heartNotes.join(", ")}</span></>)}
                {featured.baseNotes.length > 0 && (<><span className="muted">БАЗА</span><span>{featured.baseNotes.join(", ")}</span></>)}
              </div>
              <Link href={`/p/${featured.slug}`} style={{ fontSize: 13, fontWeight: 500 }}>Открыть аромат →</Link>
            </div>
          )}
        </div>
      </section>

      <section className="section">
        <div style={{ display: "flex", flexWrap: "wrap", gap: 24, justifyContent: "space-between", alignItems: "flex-end" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: 620 }}>
            <p className="mono eyebrow">01 / Каталог</p>
            <h2 className="h2">Ароматы</h2>
          </div>
          <Link href="/catalog" className="mono" style={{ fontSize: 12 }}>Весь каталог →</Link>
        </div>
        <div className="grid">
          {products.map((p) => <ProductCard key={p.slug} p={p} />)}
        </div>
      </section>

      <section id="how" className="section">
        <p className="mono eyebrow">02 / Как устроен распив</p>
        <div className="steps">
          <div className="step">
            <span className="mono" style={{ fontSize: 12, color: "var(--accent)" }}>01</span>
            <p style={{ fontSize: 20, fontWeight: 500 }}>Выбираете объём</p>
            <p className="muted" style={{ fontSize: 15, lineHeight: 1.5 }}>2 мл — познакомиться, 5 мл — поносить неделю, 10 мл — взять в поездку.</p>
          </div>
          <div className="step">
            <span className="mono" style={{ fontSize: 12, color: "var(--accent)" }}>02</span>
            <p style={{ fontSize: 20, fontWeight: 500 }}>Отливаем из оригинала</p>
            <p className="muted" style={{ fontSize: 15, lineHeight: 1.5 }}>Из запечатанного флакона в стеклянный атомайзер с маркировкой аромата.</p>
          </div>
          <div className="step">
            <span className="mono" style={{ fontSize: 12, color: "var(--accent)" }}>03</span>
            <p style={{ fontSize: 20, fontWeight: 500 }}>Решаете без спешки</p>
            <p className="muted" style={{ fontSize: 15, lineHeight: 1.5 }}>Понравился — полный флакон в один клик из истории заказов.</p>
          </div>
        </div>
      </section>

      <section id="set" className="set">
        <div style={{ flex: "1 1 380px", display: "flex", flexDirection: "column", gap: 16 }}>
          <p className="mono" style={{ margin: 0, fontSize: 12, color: "#b9b7b0" }}>03 / Набор-знакомство</p>
          <h2 className="h2">Пять ароматов по 2 мл</h2>
          <p style={{ margin: 0, fontSize: 16, color: "#b9b7b0", lineHeight: 1.5, maxWidth: 440 }}>
            Соберите свой набор из каталога или возьмите готовый по выбранным нотам.
          </p>
          <div style={{ paddingTop: 8 }}>
            <Link href="/catalog" className="btn btn-light">Собрать набор</Link>
          </div>
        </div>
        <div style={{ display: "flex", gap: 20, alignItems: "flex-end", flexWrap: "wrap" }}>
          {["01", "02", "03", "04", "05"].map((n) => (
            <div key={n} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
              <Vial width={30} stroke="#f5f4f1" fill={false} />
              <span className="mono" style={{ fontSize: 11, color: "#b9b7b0" }}>{n}</span>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
