import Link from "next/link";

/** Восьмая нота — знак бренда */
function NoteMark() {
  return (
    <svg className="logo-mark" aria-hidden="true" width="10" height="15" viewBox="0 0 16 24" fill="none">
      <ellipse cx="5.6" cy="19" rx="4.3" ry="3.1" transform="rotate(-22 5.6 19)" fill="currentColor" />
      <path d="M9.4 18.2V2.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M9.4 2.5c0 3.2 5.2 4.4 5.2 9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function Logo() {
  return (
    <>
      <span>НОТА</span>
      <NoteMark />
    </>
  );
}

export function Header({ current }: { current?: "catalog" | "home" }) {
  return (
    <header className="header">
      <Link href="/" className="logo" aria-label="НОТА — на главную"><Logo /></Link>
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
      <span className="logo" style={{ color: "var(--ink)" }}><Logo /></span>
      <nav aria-label="Информация" style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
        <a href="#">Доставка и оплата</a>
        <a href="#">Об оригинальности</a>
        <a href="#">Контакты</a>
      </nav>
      <span className="mono" style={{ fontSize: 11 }}>© {new Date().getFullYear()} НОТА</span>
    </footer>
  );
}
