import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import WhatsAppButton from "@/components/WhatsAppButton";
import ContactModal from "@/components/ContactModal";
import ThemeProvider from "@/components/ThemeProvider";
import { LanguageProvider } from "@/contexts/LanguageContext";

// Fontes hospedadas no projeto (src/fonts) para o build não depender do Google Fonts.
const roboto = localFont({
  src: [
    { path: "../fonts/roboto-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../fonts/roboto-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-roboto",
  display: "swap",
});

const montserrat = localFont({
  src: [
    { path: "../fonts/montserrat-latin-700-normal.woff2", weight: "700", style: "normal" },
    { path: "../fonts/montserrat-latin-800-normal.woff2", weight: "800", style: "normal" },
  ],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL('https://andersoncrush.dev'),
  title: "Anderson de Lima | Developer",
  description: "Portfólio de Anderson de Lima, Desenvolvedor Full Stack.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className="scroll-smooth" suppressHydrationWarning>
      <body className={`${roboto.variable} ${montserrat.variable} bg-background text-foreground transition-colors duration-300`}>
        <ThemeProvider>
          <LanguageProvider>
            {children}
            <ContactModal />
            <WhatsAppButton />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
