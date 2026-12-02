import { workSectionIsReady } from '@/content/projects';

/**
 * Les sections ancrables de la page unique, et celles qui y sont RÉELLEMENT
 * montées aujourd'hui.
 *
 * Dans un `.ts` et non dans le composant : les tests importent ces listes, et
 * un fichier `.tsx` ne se parse pas sous Vitest (`jsx: preserve` pour Next).
 * Même raison que `lib/gallery/carousel.ts` — la logique qui doit se vérifier vit
 * à part du rendu.
 *
 * L'écart entre les deux listes est le sujet : une ancre vers une cible absente
 * défile vers rien, et la page répond quand même 200, donc aucun test de route
 * ne l'attrape. `work` n'entre dans `MOUNTED` que quand `workSectionIsReady()`
 * dit oui, exactement la condition qui monte la section `id="work"` dans
 * `app/[locale]/page.tsx`. Deux listes dérivées de la même source ne peuvent
 * pas diverger — une constante écrite à la main, elle, se serait désynchronisée
 * au premier vrai projet. `scripts/check-html.mjs` vérifie le résultat sur le
 * HTML construit : chaque ancre de la nav a sa cible.
 *
 * Aucune section n'est montée « en attente » avec un titre vide : un titre sans
 * contenu occupe la place de ce qui manque, exactement ce que
 * `content/projects.ts` refuse pour la liste des travaux.
 *
 * ORDRE = celui du dessin : à propos → travaux → prestations → contact. Le hero
 * et la scène tactile n'ont pas d'ancre de nav, donc ne figurent pas ici. La
 * personne vient avant la preuve ; l'ancien ordre (preuve, offre, méthode,
 * personne en dernier) est abandonné, parce que le dessin le contredit.
 * `services` est le bloc de `Process.tsx` (`<h2 id="services-title">`) : il n'y
 * a plus de section « méthode » à part.
 *
 * La FAQ (`components/Faq.tsx`, `<h2 id="faq-title">`) est montée entre
 * `services` et `contact` mais ABSENTE de cette liste, volontairement : la barre
 * garde les quatre liens du dessin à toutes les largeurs, et la FAQ n'a pas de
 * numéro, donc les « / 05 » restent justes.
 *
 * Cet ordre vit à deux endroits, qui doivent bouger ensemble : cette liste (la
 * nav) et le JSX de `app/[locale]/page.tsx`. Les numéros que le dessin affiche
 * à l'écran — 02 / 05 sur la scène tactile, 03 pour « à propos », 04 / 05 pour
 * les travaux — l'ENCODENT sans en être dérivés : changer l'ordre les périme en
 * silence.
 */
export const SECTION_KEYS = ['about', 'work', 'services', 'contact'] as const;
export type SectionKey = (typeof SECTION_KEYS)[number];

export function sectionHref(key: SectionKey): string {
  // Le titre éditorial des projets suit la galerie : l'ancre doit montrer les
  // images avant le titre, contrairement aux autres sections.
  return key === 'work' ? '#work' : `#${key}-title`;
}

export const MOUNTED_SECTIONS: readonly SectionKey[] = SECTION_KEYS.filter(
  (key) => key !== 'work' || workSectionIsReady(),
);

/** La ligne de lecture : la part de la hauteur de fenêtre sous laquelle on lit. */
const READING_LINE = 0.4;

/**
 * La section que la personne est en train de lire, pour la retrouver après un
 * changement de langue : le dernier repère dont le haut (`getBoundingClientRect().top`)
 * est passé au-dessus de la ligne de lecture. Au-dessus de la première section
 * (le hero, la scène tactile), on renvoie `top` : l'`id` du `<body>`, qui garde la
 * page en haut tout en donnant une ancre à l'URL — sans ancre, le rideau
 * d'ouverture (`loaderWillPlay`) rejouerait ses quatre secondes.
 *
 * Fonction pure, sans DOM, pour se tester sous Node. `NavMotion` fournit les repères.
 */
export function sectionInView(
  headings: readonly { id: string; top: number }[],
  viewportHeight: number,
): string {
  const line = viewportHeight * READING_LINE;
  let found: { id: string; top: number } | undefined;
  for (const heading of headings) {
    if (heading.top <= line && (!found || heading.top >= found.top)) found = heading;
  }
  return found?.id ?? 'top';
}
