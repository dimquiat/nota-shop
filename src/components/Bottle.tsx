type Props = { width?: number; strokeWidth?: number; detailed?: boolean };

/** Линейная иллюстрация флакона — пока нет фото */
export function Bottle({ width = 96, strokeWidth = 1.3, detailed = false }: Props) {
  return (
    <svg
      aria-hidden="true"
      width={width}
      height={(width * 200) / 120}
      viewBox="0 0 120 200"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
    >
      <rect x="40" y="8" width="40" height="32" rx="2" />
      <rect x="52" y="40" width="16" height="14" />
      <rect x="16" y="54" width="88" height="138" rx="6" />
      <rect x="36" y="108" width="48" height="30" />
      {detailed && <path d="M44 118h32M48 126h24" />}
    </svg>
  );
}

/** Атомайзер для распива */
export function Vial({ width = 44, stroke = "currentColor", fill = true }: { width?: number; stroke?: string; fill?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      width={width}
      height={(width * 160) / 40}
      viewBox="0 0 40 160"
      fill="none"
      stroke={stroke}
      strokeWidth={1.1}
    >
      <rect x="12" y="4" width="16" height="22" rx="1" />
      <rect x="8" y="26" width="24" height="128" rx="12" />
      {fill && <rect x="11" y="70" width="18" height="81" rx="9" fill="var(--accent)" fillOpacity=".18" stroke="none" />}
    </svg>
  );
}
