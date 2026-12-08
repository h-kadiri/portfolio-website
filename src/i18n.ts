/**
 * English / French switch.
 * English lives in index.html. Elements marked data-i18n="key" get their text from FR below,
 * and data-i18n-href="key" swaps a link target. A key missing from FR keeps the English.
 */
type Lang = 'en' | 'fr';

const FR: Record<string, string> = {
  'meta.title': 'Hatim Kadiri — Portfolio',
  'meta.description':
    "Hatim Kadiri, étudiant en génie logiciel (Co-op) à l'Université Concordia, qui conçoit des outils d'apprentissage automatique et d'optimisation.",

  'nav.experience': 'Expérience',
  'nav.projects': 'Projets',
  'nav.skills': 'Compétences',
  'nav.contact': 'Contact',
  'nav.resume': 'CV',
  'resume.href': './Hatim_Kadiri_CV.pdf',

  'hero.bio':
    "Étudiant en génie logiciel (Co-op) à l'Université Concordia, à Montréal. J'ai récemment effectué un stage à l'IRIMAS, en France, où j'ai conçu des outils d'apprentissage automatique et d'optimisation pour des chercheurs. J'aime rendre les outils techniques simples à utiliser pour tout le monde.",

  'exp.title': 'Expérience.',
  'exp.irimas.role': 'Stagiaire en apprentissage automatique et optimisation (Coop)',
  'exp.irimas.date': 'sept. — déc. 2026',
  'exp.irimas.tags': 'Python · Apprentissage automatique · Métaheuristiques · PHP',

  'projects.title': 'Projets.',
  'projects.foams.desc':
    "Permet aux chimistes de tester des formulations avant la synthèse en laboratoire, de suivre les expériences par rapport aux résultats mesurés et d'entraîner environ 40 modèles d'apprentissage automatique sur leurs propres données.",
  'projects.foams.tags': 'Python · Apprentissage automatique',
  'projects.de.desc':
    "Application interactive d'évolution différentielle qui minimise les fonctions Sphere, Rastrigin et Ackley, avec des vues 2D et 3D et des graphiques de convergence.",
  'projects.de.tags': 'Python · Métaheuristiques · Visualisation de données',
  'projects.site.name': 'Ce portfolio',
  'projects.site.desc':
    'Le site que vous consultez : défilement fluide, arrière-plan animé et apparitions au défilement, compilé et déployé avec GitHub Actions.',

  'skills.title': 'Compétences.',
  'skills.programming': 'Programmation',
  'skills.tools': 'Outils',
  'skills.certifications': 'Certifications',
  'skills.languages': 'Langues',
  'skills.french': 'Français (courant)',
  'skills.english': 'Anglais (courant)',

  'contact.title': 'Me contacter.',
  'contact.email': 'Courriel',
  'contact.resume': 'CV (PDF)',
};

const STORAGE_KEY = 'lang';

function readSaved(): Lang | null {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    return v === 'en' || v === 'fr' ? v : null;
  } catch {
    return null;
  }
}

function save(lang: Lang): void {
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    /* storage blocked: the choice just isn't remembered */
  }
}

/** ?lang=fr in the URL wins, then the visitor's last choice, then the browser language. */
function initialLang(): Lang {
  const param = new URLSearchParams(location.search).get('lang');
  if (param === 'en' || param === 'fr') return param;
  return readSaved() ?? (navigator.language.toLowerCase().startsWith('fr') ? 'fr' : 'en');
}

export function initI18n(): void {
  const textEls = [...document.querySelectorAll<HTMLElement>('[data-i18n]')];
  const hrefEls = [...document.querySelectorAll<HTMLAnchorElement>('[data-i18n-href]')];
  const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
  const toggle = document.querySelector<HTMLButtonElement>('.lang-toggle');

  // Remember the English from the page so switching back restores it exactly.
  const enText = new Map(textEls.map((el) => [el, el.textContent ?? '']));
  const enHref = new Map(hrefEls.map((el) => [el, el.getAttribute('href') ?? '']));
  const enTitle = document.title;
  const enMeta = meta?.content ?? '';

  const apply = (lang: Lang): void => {
    const fr = lang === 'fr';
    const pick = (key: string | undefined, en: string): string => (fr && key && FR[key]) || en;

    for (const [el, en] of enText) el.textContent = pick(el.dataset.i18n, en);
    for (const [el, en] of enHref) el.setAttribute('href', pick(el.dataset.i18nHref, en));
    document.title = pick('meta.title', enTitle);
    if (meta) meta.content = pick('meta.description', enMeta);
    document.documentElement.lang = lang;

    if (toggle) {
      // The button shows the language you can switch to.
      toggle.textContent = fr ? 'EN' : 'FR';
      toggle.setAttribute('aria-label', fr ? 'Switch to English' : 'Passer en français');
      toggle.lang = fr ? 'en' : 'fr';
    }
  };

  let current = initialLang();
  apply(current);

  toggle?.addEventListener('click', () => {
    current = current === 'en' ? 'fr' : 'en';
    apply(current);
    save(current);
  });
}
