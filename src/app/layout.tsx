import type { Metadata } from "next";
import { Inter } from "next/font/google"; // Esto se auto-corregirá si Inter no está, pero lo mantengo
import { RandomGameFab } from "@/components/molecules";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "BoardGame Vault | Descubre tu proximo juego favorito",
  description: "Explora nuestra coleccion curada de juegos de mesa. Desde clasicos atemporales hasta las ultimas novedades.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className={`${inter.className} bg-slate-950 text-white antialiased`}>
        {children}
        <RandomGameFab />
      </body>
    </html>
  );
}
