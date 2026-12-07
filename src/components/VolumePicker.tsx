"use client";

import { useState } from "react";
import type { VariantDTO } from "@/lib/dto";

const rub = (k: number) => new Intl.NumberFormat("ru-RU").format(Math.round(k / 100)) + " ₽";

// ~0,1 мл на одно распыление
function subtitle(v: VariantDTO) {
  if (v.kind === "FULL") return "оригинальный флакон";
  const sprays = `≈ ${v.volumeMl * 10} распылений`;
  if (v.volumeMl <= 2) return `${sprays} · познакомиться`;
  if (v.volumeMl <= 5) return `${sprays} · на неделю`;
  return `${sprays} · в поездку`;
}

export function VolumePicker({ variants }: { variants: VariantDTO[] }) {
  const defaultId = variants.find((v) => v.kind === "DECANT" && v.volumeMl === 5)?.id ?? variants[0]?.id;
  const [selected, setSelected] = useState(defaultId);
  const current = variants.find((v) => v.id === selected);

  return (
    <>
      <fieldset style={{ border: 0, margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 10 }}>
        <legend className="mono eyebrow" style={{ padding: "0 0 10px" }}>Объём</legend>
        <div className="vol-grid">
          {variants.map((v) => (
            <button
              key={v.id}
              type="button"
              className="vol"
              aria-pressed={v.id === selected}
              onClick={() => setSelected(v.id)}
            >
              <span style={{ fontSize: 17, fontWeight: 500 }}>{v.volumeMl} мл</span>
              <span className="mono" style={{ fontSize: 11, letterSpacing: ".02em", textTransform: "none", opacity: 0.75 }}>
                {subtitle(v)}
              </span>
            </button>
          ))}
        </div>
      </fieldset>

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <span className="mono eyebrow">
            {current ? (current.kind === "FULL" ? `Флакон ${current.volumeMl} мл` : `Распив ${current.volumeMl} мл`) : ""}
          </span>
          <span className="price" style={{ fontSize: 22 }}>{current ? rub(current.priceKopecks) : "—"}</span>
        </div>
        <button type="button" className="btn btn-primary" style={{ height: 56 }} disabled title="Корзина появится на шаге 2">
          Добавить в корзину
        </button>
      </div>
    </>
  );
}
