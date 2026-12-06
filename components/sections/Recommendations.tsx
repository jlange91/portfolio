"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useFormatter, useLocale, useTranslations } from "next-intl";
import Section from "@/components/ui/Section";
import { recommendations } from "@/lib/data/recommendations";

export default function Recommendations() {
  const t = useTranslations("recommendations");
  const format = useFormatter();
  const locale = useLocale();
  const shouldReduce = useReducedMotion();

  return (
    // Colonnes CSS plutôt qu'une grille : les textes vont d'une ligne à quatre paragraphes.
    // L'ordre du DOM (et donc de lecture) reste celui des données.
    <Section id="recommandations" number="05" title={t("sectionTitle")} alternate>
      <div className="md:columns-2 gap-5">
        {recommendations.map((reco, index) => {
          const source = t(`sources.${reco.source}`);
          return (
            <motion.figure
              key={reco.id}
              initial={{ opacity: 0, y: shouldReduce ? 0 : 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: (index % 2) * 0.1, ease: "easeOut" }}
              className="
                break-inside-avoid mb-5 rounded-xl p-6
                dark:bg-slate-800/50 bg-white
                border dark:border-slate-700/60 border-slate-200
              "
            >
              <blockquote
                cite={reco.sourceUrl}
                lang={reco.lang}
                className="space-y-3 text-sm dark:text-slate-300 text-slate-700 leading-relaxed"
              >
                {reco.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                ))}
              </blockquote>

              <figcaption className="mt-5 pt-4 border-t dark:border-slate-700/60 border-slate-200 text-sm">
                <a
                  href={reco.url}
                  target="_blank"
                  rel="noopener"
                  aria-label={t("ariaAuthorLink", { name: reco.author })}
                  className="font-bold dark:text-slate-100 text-slate-900 hover:text-accent transition-colors"
                >
                  {reco.author}
                </a>
                {reco.authorRole && (
                  <span className="dark:text-slate-400 text-slate-600"> · {reco.authorRole}</span>
                )}
                <span className="block dark:text-slate-400 text-slate-600">
                  {t(`items.${reco.id}.relation`)}
                </span>
                <span className="block mt-1 font-mono text-xs dark:text-slate-500 text-slate-500">
                  <time dateTime={reco.date}>
                    {format.dateTime(new Date(reco.date), { month: "long", year: "numeric" })}
                  </time>
                  {" · "}
                  <a
                    href={reco.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t("ariaSourceLink", { source })}
                    className="underline underline-offset-2 hover:text-accent transition-colors"
                  >
                    {source}
                  </a>
                  {reco.lang !== locale && ` · ${t("writtenIn", { lang: reco.lang })}`}
                </span>
              </figcaption>
            </motion.figure>
          );
        })}
      </div>
    </Section>
  );
}
