import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { hanken, atkinson } from "../fonts";
import { SITE } from "@/lib/site";
import Header from "@/components/nav/Header";
import Footer from "@/components/nav/Footer";
import JsonLd from "@/components/seo/JsonLd";
import "../globals.css";

export function generateStaticParams() {
  return routing.locales.map(locale => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: [{ media: "(prefers-color-scheme: light)", color: "#0b6b43" }, { media: "(prefers-color-scheme: dark)", color: "#0b1510" }],
  width: "device-width", initialScale: 1,
};

export async function generateMetadata(): Promise<Metadata> {
  return {
    metadataBase: new URL(SITE.url),
    title: { default: "Sehat Sahara AI — Private Health Companion for Rural Sindh", template: "%s | Sehat Sahara AI" },
    description: SITE.description,
    applicationName: SITE.name,
    manifest: "/manifest.webmanifest",
    openGraph: { type: "website", siteName: SITE.name, title: "Sehat Sahara AI", description: SITE.description, images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Sehat Sahara AI" }] },
    twitter: { card: "summary_large_image", title: "Sehat Sahara AI", description: SITE.description, images: ["/og.jpg"] },
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
        { url: "/icon-48.png", sizes: "48x48", type: "image/png" },
        { url: "/icon-96.png", sizes: "96x96", type: "image/png" },
        { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
        { url: "/icon.svg", type: "image/svg+xml" },
      ],
      shortcut: "/favicon.ico",
      apple: "/apple-icon.png",
    },
  };
}

/* Structured data for search engines: the exact brand name Google should show, and who we are */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite", "@id": `${SITE.url}/#website`, url: `${SITE.url}/`,
      name: "Sehat Sahara AI", alternateName: ["Saathi AI", "Sehat Sahara"],
      description: SITE.description, inLanguage: "en", publisher: { "@id": `${SITE.url}/#org` },
    },
    {
      "@type": "NGO", "@id": `${SITE.url}/#org`, name: "Sehat Sahara AI", alternateName: "Sehat Sahara",
      url: `${SITE.url}/`, logo: { "@type": "ImageObject", url: `${SITE.url}/icon-512.png`, width: 512, height: 512 },
      image: `${SITE.url}/og.jpg`, description: SITE.description,
      areaServed: { "@type": "AdministrativeArea", name: "Sindh, Pakistan" },
      knowsAbout: ["Tuberculosis", "HIV/AIDS", "Women's health", "Adolescent health", "Preventive healthcare"],
      ...(SITE.email ? { email: SITE.email, contactPoint: { "@type": "ContactPoint", contactType: "general enquiries", email: SITE.email, availableLanguage: ["English", "Urdu", "Sindhi"] } } : {}),
      ...(Object.values(SITE.socialLinks).some(Boolean) ? { sameAs: Object.values(SITE.socialLinks).filter(Boolean) } : {}),
    },
  ],
};

/* Applies the saved theme before paint so there is no flash */
const themeScript = `document.documentElement.classList.add('js');try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch(e){}`;

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const messages = await getMessages();
  const t = await getTranslations("nav");

  return (
    <html lang="en" suppressHydrationWarning className={`${hanken.variable} ${atkinson.variable}`}>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>
        <a className="skip" href="#main">{t("skip")}</a>
        <JsonLd data={jsonLd} />
        <NextIntlClientProvider messages={messages}>
          <Header />
          <main id="main" tabIndex={-1} className="outline-none">{children}</main>
          <Footer />
        </NextIntlClientProvider>
        <script dangerouslySetInnerHTML={{ __html: `if('serviceWorker' in navigator&&location.hostname!=='localhost'){addEventListener('load',function(){navigator.serviceWorker.register('/sw.js').catch(function(){})})}` }} />
      </body>
    </html>
  );
}
