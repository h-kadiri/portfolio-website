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
  'projects.tag.ml': 'Apprentissage automatique',
  'projects.tag.meta': 'Métaheuristiques',
  'projects.tag.viz': 'Visualisation de données',

  'projects.private': 'Privé',

  'dialog.close': 'Fermer',
  'foams.kicker': 'IRIMAS · Université de Haute-Alsace · 2026',
  'foams.intro':
    "Une application web qui aide les chimistes à concevoir des mousses rigides de polyuréthane. On saisit la formulation d'une mousse, et des modèles d'apprentissage automatique prédisent sa densité, sa résistance en compression et sa conductivité thermique avant même de la fabriquer en laboratoire.",
  'foams.f1.title': 'Prédire',
  'foams.f1.text':
    'Choisir un algorithme ou les comparer tous (scikit-learn, XGBoost, CatBoost), et situer le résultat parmi les mousses publiées.',
  'foams.f2.title': 'Suivre les essais',
  'foams.f2.text':
    "Chaque formulation est enregistrée avec son statut au laboratoire, et l'historique des prédictions s'exporte en PDF.",
  'foams.f3.title': 'Vos propres données',
  'foams.f3.text':
    "Créer ou importer une base de mousses, la vérifier, puis entraîner et utiliser ses propres modèles.",
  'foams.f4.title': 'Bilingue',
  'foams.f4.text': "Toute l'interface fonctionne en français et en anglais.",
  'foams.note': "Le code est privé : il a été conçu pour un laboratoire de recherche.",

  'skills.title': 'Compétences.',
  'skills.programming': 'Programmation',
  'skills.certifications': 'Certifications',
  'skills.cert.meta': 'Udemy · oct. 2026',

  'contact.title': 'Me contacter.',
  'contact.email': 'Courriel',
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
