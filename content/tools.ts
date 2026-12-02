import {
  siDjango,
  siFigma,
  siMariadb,
  siMongodb,
  siNextdotjs,
  siNodedotjs,
  siOpenjdk,
  siPostgresql,
  siReact,
  siRedis,
  siSpringboot,
  siTailwindcss,
  siTypescript,
  type SimpleIcon,
} from 'simple-icons';
import type { L10n } from './types';

/**
 * Les outils listés sous les prestations, tels que l'owner les a arrêtés
 * (2026-10-12), puis étendus le 2026-11-20 et le 2026-11-27 — rien d'autre. Les marques ne
 * se traduisent pas (`string`) ; les pratiques, si (`L10n`). Une pratique n'a pas
 * de logo : `icon` absent. Java n'a pas de logo dans `simple-icons` : il porte
 * celui d'OpenJDK, l'implémentation libre de Java (choix de l'owner, 2026-11-27).
 * Les bases de données sont nommées (pas « SQL » / « NoSQL », des catégories
 * sans logo) : seulement celles que l'owner utilise réellement.
 *
 * Les icônes sont importées une à une : `Process` est un composant serveur, donc
 * seuls ces treize tracés partent dans le HTML, et aucun octet de `simple-icons`
 * n'atteint le JavaScript client. Une icône mal nommée échoue à `tsc`.
 */
export type Tool = { name: string | L10n; icon?: SimpleIcon };
export type ToolGroup = { label: L10n; tools: Tool[] };

export const toolGroups: ToolGroup[] = [
  {
    label: { fr: 'Design', en: 'Design' },
    tools: [
      { name: 'Figma', icon: siFigma },
      { name: { fr: 'Prototypage', en: 'Prototyping' } },
      { name: 'Design systems' },
    ],
  },
  {
    label: { fr: 'Code', en: 'Code' },
    tools: [
      { name: 'React', icon: siReact },
      { name: 'Next.js', icon: siNextdotjs },
      { name: 'Node.js', icon: siNodedotjs },
      { name: 'TypeScript', icon: siTypescript },
      { name: 'Tailwind CSS', icon: siTailwindcss },
      { name: 'Java', icon: siOpenjdk },
      { name: 'Spring Boot', icon: siSpringboot },
      { name: 'Django', icon: siDjango },
      { name: 'MariaDB', icon: siMariadb },
      { name: 'PostgreSQL', icon: siPostgresql },
      { name: 'MongoDB', icon: siMongodb },
      { name: 'Redis', icon: siRedis },
    ],
  },
];
