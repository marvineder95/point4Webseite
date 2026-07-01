import type { Lang } from '../i18n/ui';

export interface Project {
  title: Record<Lang, string>;
  desc?: Record<Lang, string>;
  domain: string;
  url?: string;        // live demo / project link
  tags: string[];
  soon?: boolean;      // placeholder / in progress
  embed?: boolean;     // set true to show a live <iframe> preview (only if the site allows framing)
  shot?: string;       // key into the screenshot map in Portfolio.astro (optimized via astro:assets)
}

// Extend this list as projects land. `embed: true` swaps the demo button for a live iframe preview.
export const projects: Project[] = [
  {
    title: { de: 'MyMove', en: 'MyMove' },
    desc: {
      de: 'App für Umzugs- und Transportfirmen: Nutzer laden Infos, Fotos oder Videos hoch, die KI ermittelt den Umzugsumfang, findet Parkplätze und mehr.',
      en: 'App for moving & transport companies: users upload info, photos or videos, the AI determines the scope of the move, finds parking and more.',
    },
    domain: '',
    tags: ['App', 'AI'],
    soon: true,
  },
  {
    title: { de: 'Glücksrad', en: 'Wheel of Fortune' },
    desc: {
      de: 'Für Marketing-Firmen: Gewinnchancen, Preise und Screen-Design frei konfigurierbar.',
      en: 'For marketing companies: odds, prizes and screen design fully configurable.',
    },
    domain: '',
    tags: ['App', 'Marketing'],
    soon: true,
  },
  {
    title: { de: 'Verska', en: 'Verska' },
    desc: {
      de: 'Bauplan-Annotation für Baustellen: PDF-Pläne als Grundlage, Pins für Mängel, Notizen und Fotos, mit Status-Workflow, Rollen und Offline-Modus.',
      en: 'Construction-plan annotation for job sites: PDF plans as the base, pins for defects, notes and photos, with status workflow, roles and offline mode.',
    },
    domain: 'verska.kwlc.pl',
    url: 'https://verska.kwlc.pl',
    tags: ['Web', 'Construction'],
    // TODO: echtes Web-Screenshot (Landscape) einsetzen → shot: 'verska-plan'
  },
];
