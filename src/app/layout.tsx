import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { profile } from "@/data/profile";
import { LanguageProvider } from "@/i18n/LanguageProvider";

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-chi-topaz-77.vercel.app"),
  title: {
    default: `${profile.name} — Cybersecurity, AI & Web Development`,
    template: `%s — ${profile.name}`,
  },
  description: "A professional portfolio focused on cybersecurity, artificial intelligence, secure web development, and full-stack applications.",
  openGraph: {
    title: `${profile.name} — Cybersecurity, AI & Web Development`,
    description: "Secure, intelligent digital experiences with a focus on web application security and practical AI.",
    type: "website",
  },
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <LanguageProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
