import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Domo del Bosque — Glamping en Costa Rica",
  description: "Escápate al bosque. Un domo exclusivo rodeado de naturaleza, con todas las comodidades.",
  keywords: "glamping, costa rica, domo, naturaleza, retiro, lujo",
  openGraph: {
    title: "Domo del Bosque — Glamping en Costa Rica",
    description: "Escápate al bosque. Un domo exclusivo rodeado de naturaleza.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
