import type { Metadata } from "next";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { siteConfig } from "@/lib/data/site";
import SkipLink from "@/components/ui/SkipLink";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "site" });

  return {
    title: t("title"),
    description: t("description"),
    metadataBase: new URL(siteConfig.url),
    openGraph: {
      type: "website",
      locale: locale === "fr" ? "fr_FR" : "en_US",
      url: siteConfig.url,
      siteName: siteConfig.name,
      title: t("title"),
      description: t("description"),
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: t("title") }],
    },
    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: t("description"),
      images: ["/opengraph-image"],
    },
    authors: [{ name: siteConfig.name, url: siteConfig.url }],
    keywords: t.raw("keywords") as string[],
    alternates: {
      canonical: `${siteConfig.url}/${locale}`,
      languages: {
        fr: `${siteConfig.url}/fr`,
        en: `${siteConfig.url}/en`,
      },
    },
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const messages = await getMessages();
  const t = await getTranslations({ locale, namespace: "site" });

  const personId = `${siteConfig.url}/#person`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: siteConfig.name,
        jobTitle: t("jobTitle"),
        url: siteConfig.url,
        // Pas de champ `email` ici : le JSON-LD Person.email est la cible n°1 des
        // scrapers et n'est lu que par des machines. Contact via le formulaire ou
        // les profils `sameAs` ci-dessous.
        address: { "@type": "PostalAddress", addressRegion: "Île-de-France", addressCountry: "FR" },
        sameAs: [siteConfig.linkedin, siteConfig.github],
      },
      // Relie le SaaS à son fondateur, pour que les moteurs associent les deux sites.
      {
        "@type": "Organization",
        "@id": "https://commandio.fr/#organization",
        name: "Commandio",
        url: "https://commandio.fr",
        founder: { "@id": personId },
      },
      {
        "@type": "SoftwareSourceCode",
        name: "photo-retouch",
        codeRepository: "https://github.com/jlange91/photo-retouch",
        programmingLanguage: "Python",
        license: "https://opensource.org/licenses/MIT",
        author: { "@id": personId },
      },
    ],
  };

  return (
    <>
      <script
        id="ld-json"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <NextIntlClientProvider messages={messages}>
        <SkipLink />
        {children}
      </NextIntlClientProvider>
    </>
  );
}
