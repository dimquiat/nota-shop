import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "./globals.css";
import { StaffBackground } from "@/components/StaffBackground";

export const metadata: Metadata = {
  title: { default: "НОТА — нишевая парфюмерия и распив", template: "%s — НОТА" },
  description: "Распив оригинальной нишевой и селективной парфюмерии от 2 мл.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>
        <StaffBackground />
        {children}
      </body>
    </html>
  );
}
