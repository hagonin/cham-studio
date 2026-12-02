import { describe, expect, it } from 'vitest';
import { sectionInView } from '../lib/sections';

/**
 * L'ancre posée au changement de langue : la dernière section dont le haut a
 * passé la ligne de lecture (40 % de la fenêtre), ou `top` au-dessus de la
 * première, pour que l'URL garde une ancre et que le rideau ne rejoue pas.
 */
const page = (offset: number) => [
  { id: 'about-title', top: 1500 - offset },
  { id: 'work', top: 2700 - offset },
  { id: 'services-title', top: 4000 - offset },
  { id: 'contact-title', top: 5200 - offset },
];

describe('section lue', () => {
  it('prend la dernière section passée au-dessus de la ligne de lecture', () => {
    expect(sectionInView(page(3900), 900)).toBe('services-title');
  });

  it('retombe sur top au-dessus de la première section', () => {
    expect(sectionInView(page(0), 900)).toBe('top');
    expect(sectionInView([], 900)).toBe('top');
  });

  it('reste sur la dernière section une fois passée', () => {
    expect(sectionInView(page(9000), 900)).toBe('contact-title');
  });

  it('attend que le haut passe la ligne de lecture', () => {
    expect(sectionInView(page(3640), 900)).toBe('services-title');
    expect(sectionInView(page(3639), 900)).toBe('work');
  });
});
