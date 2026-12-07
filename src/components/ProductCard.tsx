"use client";

import Link from "next/link";
import { useState } from "react";
import { Bottle } from "@/components/Bottle";
import type { ProductDTO } from "@/lib/dto";

const rub = (k: number) => new Intl.NumberFormat("ru-RU").format(Math.round(k / 100)) + " ₽";

export function ProductCard({ p }: { p: ProductDTO }) {
  const defaultId = p.variants.find((v) => v.kind === "DECANT" && v.volumeMl === 5)?.id ?? p.variants[0]?.id;
  const [selected, setSelected] = useState(defaultId);
  const current = p.variants.find((v) => v.id === selected);
  const href = `/p/${p.slug}`;

  return (
    <article className="card">
      <Link href={href} className="card-media" style={{ background: p.tint }} aria-label={p.name}>
        <span className="mono corner" style={{ left: 14, top: 14 }}>{p.num}</span>
        <span className="mono corner" style={{ right: 14, top: 14 }}>{p.familyLabel}</span>
        <Bottle />
      </Link>
      <div className="card-body">
        <p className="mono eyebrow" style={{ fontSize: 11 }}>{p.brand}</p>
        <Link href={href} className="card-title">{p.name}</Link>
        <p className="card-notes">{p.notesLine}</p>
        <div className="pills" role="group" aria-label="Объём">
          {p.variants.map((v) => (
            <button
              key={v.id}
              type="button"
              className="pill"
              aria-pressed={v.id === selected}
              onClick={() => setSelected(v.id)}
            >
              {v.kind === "FULL" ? "Флакон" : `${v.volumeMl} мл`}
            </button>
          ))}
        </div>
        <div className="card-foot">
          <span className="price">{current ? rub(current.priceKopecks) : "—"}</span>
          <button type="button" className="btn-sm" disabled title="Корзина появится на шаге 2">
            В корзину
          </button>
        </div>
      </div>
    </article>
  );
}
