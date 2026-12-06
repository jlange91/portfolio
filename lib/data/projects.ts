export type Project = {
  id: string;
  title: string;
  /** Company name, shown as is. Omit it to use the translated `items.<id>.context`. */
  context?: string;
  description: string;
  tags: string[];
  /** Source repository (GitHub), shown as an icon. */
  link?: string;
  /** Product website, shown as a visible text link (its host name is the anchor text). */
  website?: string;
  /** Spans the full width of the grid. */
  featured?: boolean;
};

export const projects: Project[] = [
  {
    id: "commandio",
    title: "Commandio — Commande en ligne pour restaurants",
    description:
      "Plateforme multi-restaurants de commande en ligne : page de commande par établissement, console de service, bot WhatsApp, paiement Stripe Connect.",
    tags: [
      "TypeScript",
      "NestJS",
      "Next.js 16",
      "PostgreSQL",
      "Prisma",
      "Stripe Connect",
      "WhatsApp Cloud API",
      "Playwright",
      "Scaleway",
    ],
    website: "https://commandio.fr",
    featured: true,
  },
  {
    id: "photo-retouch",
    title: "photo-retouch — Retouche photo IA en local",
    description:
      "Plugin Claude Code de retouche photo avec des modèles qui tournent en local : Segment Anything, LaMa, FLUX.2 / SDXL.",
    tags: [
      "Python",
      "PyTorch",
      "Claude Code",
      "Segment Anything",
      "LaMa",
      "FLUX.2 / SDXL",
      "GitHub Actions",
    ],
    link: "https://github.com/jlange91/photo-retouch",
  },
  {
    id: "huisclos",
    title: "Huis Clos — Transcription de réunions en local",
    description:
      "Enregistreur et transcripteur de réunions pour macOS, privé par défaut, avec statistiques de conversation.",
    tags: ["Swift 6", "SwiftUI", "macOS", "WhisperKit", "Threat model"],
  },
  {
    id: "smile",
    title: "SMILE — Refonte CMS interne",
    context: "Fnac Darty",
    description:
      "Conception des maquettes Figma en autonomie et refonte technique complète du front d'un CMS interne. Déployé en production et utilisé quotidiennement par ~50 éditeurs de contenu sur 8 marchés (France, Belgique, Suisse, Espagne, Portugal, Fnac Pro).",
    tags: ["Figma", "JavaScript", "Web Components", "CMS", "8 marchés"],
  },
  {
    id: "web-components-lib",
    title: "Librairie Web Components / Design System",
    context: "Fnac Darty",
    description:
      "Création et maintenance d'une librairie NPM interne de 20 à 30 composants UI en Custom Elements natifs, consommée par 3 équipes front sur fnac.com. Packages partagés (design tokens SCSS, configs ESLint/Babel communes) constituant le socle d'un Design System.",
    tags: ["Web Components", "Custom Elements", "NPM", "Design Tokens", "SCSS", "ESLint"],
  },
  {
    id: "42-lisboa-ecommerce",
    title: "Site e-commerce Next.js — 42 Lisboa",
    context: "42 Lisboa",
    description:
      "Site de merchandising pour l'école 42 Lisboa : catalogue produits, authentification OAuth via l'API officielle de 42, gestion des commandes. Développé en autonomie, from scratch, déployé en production.",
    tags: ["Next.js", "TypeScript", "OAuth", "API 42", "E-commerce", "Node.js"],
  },
  {
    id: "robot-pepper",
    title: "Robot Pepper — Interface web",
    context: "Société Générale",
    description:
      "Interface web et cas d'usage pour le robot conversationnel Pepper de Softbank Robotics, développé au sein du Lab Innovation de la Société Générale et mis en production dans les agences bancaires.",
    tags: ["React", "Redux", "JavaScript ES6", "Python", "Docker", "Webpack"],
  },
];
