export type Recommendation = {
  id: string;
  author: string;
  /** Author's current title, shown under their name. */
  authorRole?: string;
  /** Link on the author's name: their website if they have one, otherwise their profile. */
  url: string;
  /** Where the recommendation is published. */
  source: "linkedin" | "malt";
  /** Page where the recommendation can be read and checked. */
  sourceUrl: string;
  /** ISO date the recommendation was written. */
  date: string;
  /** Language the recommendation was written in. Quoted as is, never translated. */
  lang: "fr" | "en";
  /** Verbatim text, one entry per paragraph: typos included, a quote is never edited. */
  paragraphs: string[];
};

const LINKEDIN_RECOMMENDATIONS =
  "https://www.linkedin.com/in/julien-lange-870a52112/details/recommendations/";
const MALT_PROFILE = "https://www.malt.fr/profile/julienlange";

export const recommendations: Recommendation[] = [
  {
    id: "philippe-lopes-pinto",
    author: "Philippe Lopes Pinto",
    authorRole: "Founder & Chief Executive, Stargazers.space",
    url: "https://www.linkedin.com/in/philippe-lopes-pinto-b2511180/",
    source: "linkedin",
    sourceUrl: LINKEDIN_RECOMMENDATIONS,
    date: "2026-07-23",
    lang: "fr",
    paragraphs: [
      "C'est avec grand plaisir que je recommande Julien Lange pour tout poste de développeur full stack. J'ai eu l'opportunité de travailler étroitement avec Julien à la Fnac, et je peux attester de ses excellentes qualités tant techniques que relationnelles.",
      "Julien possède un très bon niveau en JavaScript et maîtrise l'ensemble de la pile technologique du front au back end. Au-delà de simples compétences, il se distingue par sa curiosité intellectuelle et son engagement continu dans l'amélioration de ses pratiques.",
      "Ce qui m'a particulièrement impressionné, c'est sa capacité à adopter les nouvelles technologies comme l'IA de manière réfléchie et structurée. Contrairement à certains approches hâtives, Julien applique des bonnes pratiques éprouvées plutôt que de suivre aveuglément les tendances. Il est moteur dans l'adoption technologique responsable au sein des équipes. En pratique, il a dirigé plusieurs ateliers pour expliquer comment bien utiliser l’IA et surtout il a pointer les ressources pertinentes qui permettent de chacun d’être autonome dans notre formation à l’usage de ces outils.",
      "Sur un plan plus personnel, Julien est extrêmement sympathique et s'intègre parfaitement aux équipes. Il sait écouter et proposer. Il crée un environnement collaboratif positif et contribue à une ambiance sereine.",
    ],
  },
  {
    id: "david-dacruz",
    author: "David Dacruz",
    authorRole: "AI SEO Consultant",
    url: "https://daviddacruz.dev/",
    source: "malt",
    sourceUrl: MALT_PROFILE,
    date: "2019-09-07",
    lang: "fr",
    paragraphs: [
      "Je travaille quotidiennement avec Julien, il à une capacité d'adaptation phénoménale et le travaille est toujours bien fait, c'est un véritable atout dans n'importe quel équipe.",
    ],
  },
  {
    id: "yann-petitjean",
    author: "Yann Petitjean",
    url: "https://www.malt.fr/profile/yannpetitjean",
    source: "malt",
    sourceUrl: MALT_PROFILE,
    date: "2019-09-06",
    lang: "fr",
    paragraphs: [
      "J'ai eu la chance de faire un projet avec Julien en Javascript et je retravaillerai sans hésiter avec lui.",
      "Julien maitrise très bien React et Node, ses compétences solides m'ont aidé à avancer dans notre projet.",
      "Il sait travailler en équipe et prend le temps d'expliquer aux autres ses solutions.",
    ],
  },
  {
    id: "thibault-you",
    author: "Thibault You",
    authorRole: "Ingénieur Full Stack Senior / Lead",
    url: "https://www.linkedin.com/in/thibault-you/",
    source: "linkedin",
    sourceUrl: LINKEDIN_RECOMMENDATIONS,
    date: "2018-08-29",
    lang: "fr",
    paragraphs: [
      "J'ai eu l'occasion de travailler avec Julien lors d'un de ses stages à la Société Générale. Très réceptif, il a su s'intégrer à l'environnement technique et humain en un temps record. La complexité ne lui fait visiblement pas peur et l'impossible n'a pas lieu en sa présence. Débordant de joie de vivre et de volonté, il sera un élément clé pour toute équipe souhaitant l'adopter. Je le recommande vivement à qui pourra lui donner les moyens de déployer ses ailes, vous ne serez pas déçus ... 😉",
    ],
  },
  {
    id: "dylan-merigaud",
    author: "Dylan Mérigaud",
    url: "https://www.malt.fr/profile/dylanmerigaud",
    source: "malt",
    sourceUrl: MALT_PROFILE,
    date: "2018-10-24",
    lang: "fr",
    paragraphs: [
      "Julien est un collège avec lequel il fait bon travailler.",
      "Rigoureux, pertinent et en perpétuelle soif d'apprendre.",
      "Je le recommande !",
    ],
  },
];
