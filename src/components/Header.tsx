import Link from "next/link";

export function Header({ current }: { current?: "catalog" | "home" }) {
  return (
    <header className="header">
      <Link href="/" className="logo">НОТА</Link>
      <nav aria-label="Основное меню" className="nav">
        <Link href="/catalog" aria-current={current === "catalog" ? "page" : undefined}>Каталог</Link>
        <Link href="/#how">Распив</Link>
        <Link href="/#finder">Подбор по нотам</Link>
        <Link href="/#set">Наборы</Link>
      </nav>
      <div style={{ display: "flex", gap: 4 }}>
        <button className="icon-btn" aria-label="Поиск" type="button">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-4-4" />
          </svg>
        </button>
        <button className="icon-btn" aria-label="Корзина" type="button">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M5 8h14l-1 12H6L5 8z" />
            <path d="M9 8V6a3 3 0 0 1 6 0v2" />
          </svg>
        </button>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <span className="logo" style={{ color: "var(--ink)" }}>НОТА</span>
      <nav aria-label="Информация" style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
        <a href="#">Доставка и оплата</a>
        <a href="#">Об оригинальности</a>
        <a href="#">Контакты</a>
      </nav>
      <span className="mono" style={{ fontSize: 11 }}>© {new Date().getFullYear()} НОТА</span>
    </footer>
  );
}
