export const LANGS = ['pt', 'en', 'de', 'nl', 'es'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'pt';

export const LANG_META: Record<Lang, { label: string; short: string; htmlLang: string; locale: string }> = {
  pt: { label: 'Português', short: 'PT', htmlLang: 'pt-PT', locale: 'pt-PT' },
  en: { label: 'English', short: 'EN', htmlLang: 'en', locale: 'en-GB' },
  de: { label: 'Deutsch', short: 'DE', htmlLang: 'de', locale: 'de-DE' },
  nl: { label: 'Nederlands', short: 'NL', htmlLang: 'nl', locale: 'nl-NL' },
  es: { label: 'Español', short: 'ES', htmlLang: 'es', locale: 'es-ES' },
};

export interface Strings {
  home: string;
  articles: string;
  about: string;
  tagline: string;
  latest: string;
  allArticles: string;
  readArticle: string;
  explore: string;
  minutes: string;
  published: string;
  sources: string;
  related: string;
  backToArticles: string;
  language: string;
  featured: string;
  archiveKicker: string;
  archiveTitle: string;
  archiveIntro: string;
  noPosts: string;
  translationNote: string;
  aboutKicker: string;
  aboutTitle: string;
  aboutLead: string;
  aboutBody1: string;
  aboutBody2: string;
  valuesTitle: string;
  value1Title: string;
  value1Text: string;
  value2Title: string;
  value2Text: string;
  value3Title: string;
  value3Text: string;
  heroKicker: string;
  heroTitle: string;
  heroLead: string;
  manifestoQuote: string;
  manifestoBy: string;
  contact: string;
  brandNote: string;
  skip: string;
}

export const UI: Record<Lang, Strings> = {
  pt: {
    home: 'Início',
    articles: 'Análises',
    about: 'Sobre',
    tagline: 'Contexto, dados e contraditório para ler o que o poder esconde.',
    latest: 'Últimas análises',
    allArticles: 'Todas as análises',
    readArticle: 'Ler análise',
    explore: 'Explorar o arquivo',
    minutes: 'min de leitura',
    published: 'Publicado a',
    sources: 'Fontes e notas',
    related: 'Continue a ler',
    backToArticles: 'Voltar às análises',
    language: 'Idioma',
    featured: 'Em destaque',
    archiveKicker: 'Arquivo',
    archiveTitle: 'Todas as análises',
    archiveIntro: 'Política, economia, direitos e comportamento, com contexto e contraditório.',
    noPosts: 'Ainda não há análises neste idioma.',
    translationNote: 'Esta análise também existe em',
    aboutKicker: 'Quem somos',
    aboutTitle: 'O poder também se lê nas entrelinhas.',
    aboutLead:
      'O Contraditório é uma revista de análise social, política e económica para quem quer contexto antes da opinião.',
    aboutBody1:
      'Publicamos textos que distinguem facto de interpretação, mostram o contraditório e nomeiam as consequências. Não fazemos campanha por partidos nem transformamos a dúvida em espetáculo.',
    aboutBody2:
      'Cada análise é preparada com fontes verificáveis e escrita em português de Portugal. Quando não sabemos, dizemos que não sabemos.',
    valuesTitle: 'Como trabalhamos',
    value1Title: 'Com fontes',
    value1Text: 'Uma afirmação sem origem é apenas uma versão.',
    value2Title: 'Sem propaganda',
    value2Text: 'Não há lugar para palavras de ordem disfarçadas de análise.',
    value3Title: 'Com contraditório',
    value3Text: 'A melhor crítica é a que sobrevive à objeção mais forte.',
    heroKicker: 'Análise e sociedade',
    heroTitle: 'O contraditório não é um ornamento.',
    heroLead: 'Política, economia, direitos e comportamento, com contexto, dados e consequências.',
    manifestoQuote:
      'Uma opinião sem contraditório é apenas poder com boa retórica.',
    manifestoBy: 'Caderno de análise, O Contraditório',
    contact: 'Contacto',
    brandNote: 'Um portal editorial da Compadre Boinas.',
    skip: 'Saltar para o conteúdo',
  },
  en: {
    home: 'Home',
    articles: 'Analysis',
    about: 'About',
    tagline: 'Context, data and counterargument to read what power hides.',
    latest: 'Latest analysis',
    allArticles: 'All analysis',
    readArticle: 'Read analysis',
    explore: 'Browse the archive',
    minutes: 'min read',
    published: 'Published',
    sources: 'Sources and notes',
    related: 'Keep reading',
    backToArticles: 'Back to analysis',
    language: 'Language',
    featured: 'Featured',
    archiveKicker: 'Archive',
    archiveTitle: 'All analysis',
    archiveIntro: 'Politics, economics, rights and behaviour, with context and counterargument.',
    noPosts: 'No analysis in this language yet.',
    translationNote: 'This analysis is also available in',
    aboutKicker: 'About us',
    aboutTitle: 'Power is also read between the lines.',
    aboutLead:
      'O Contraditório is a magazine of social, political and economic analysis for readers who want context before opinion.',
    aboutBody1:
      'We publish texts that separate fact from interpretation, show the counterargument and name the consequences. We do not campaign for parties or turn doubt into a spectacle.',
    aboutBody2:
      'Every analysis is prepared with verifiable sources and written with care. When we do not know something, we say so.',
    valuesTitle: 'How we work',
    value1Title: 'With sources',
    value1Text: 'A claim without an origin is just a version.',
    value2Title: 'No propaganda',
    value2Text: 'There is no room for slogans disguised as analysis.',
    value3Title: 'With counterargument',
    value3Text: 'The best criticism is the one that survives the strongest objection.',
    heroKicker: 'Analysis and society',
    heroTitle: 'Counterargument is not an ornament.',
    heroLead: 'Politics, economics, rights and behaviour, with context, data and consequences.',
    manifestoQuote:
      'An opinion without a counterargument is just power with good rhetoric.',
    manifestoBy: 'Analysis notebook, O Contraditório',
    contact: 'Contact',
    brandNote: 'An editorial portal by Compadre Boinas.',
    skip: 'Skip to content',
  },
  de: {
    home: 'Start',
    articles: 'Analysen',
    about: 'Über uns',
    tagline: 'Kontext, Daten und Widerspruch, um zu lesen, was die Macht verdeckt.',
    latest: 'Neueste Analysen',
    allArticles: 'Alle Analysen',
    readArticle: 'Analyse lesen',
    explore: 'Zum Archiv',
    minutes: 'Min. Lesezeit',
    published: 'Veröffentlicht am',
    sources: 'Quellen und Notizen',
    related: 'Weiterlesen',
    backToArticles: 'Zurück zu den Analysen',
    language: 'Sprache',
    featured: 'Empfohlen',
    archiveKicker: 'Archiv',
    archiveTitle: 'Alle Analysen',
    archiveIntro: 'Politik, Wirtschaft, Rechte und Verhalten, mit Kontext und Widerspruch.',
    noPosts: 'Noch keine Analysen in dieser Sprache.',
    translationNote: 'Diese Analyse ist auch verfügbar in',
    aboutKicker: 'Über uns',
    aboutTitle: 'Macht liest man auch zwischen den Zeilen.',
    aboutLead:
      'O Contraditório ist ein Magazin für gesellschaftliche, politische und wirtschaftliche Analyse für Leserinnen und Leser, die Kontext vor der Meinung suchen.',
    aboutBody1:
      'Wir veröffentlichen Texte, die Fakten von Deutung trennen, den Widerspruch zeigen und Folgen benennen. Wir machen keine Parteikampagne und verwandeln Zweifel nicht in ein Spektakel.',
    aboutBody2:
      'Jede Analyse wird mit überprüfbaren Quellen vorbereitet und sorgfältig geschrieben. Wenn wir etwas nicht wissen, sagen wir es.',
    valuesTitle: 'Wie wir arbeiten',
    value1Title: 'Mit Quellen',
    value1Text: 'Eine Behauptung ohne Herkunft ist nur eine Version.',
    value2Title: 'Keine Propaganda',
    value2Text: 'Parolen, die sich als Analyse verkleiden, haben hier keinen Platz.',
    value3Title: 'Mit Widerspruch',
    value3Text: 'Die beste Kritik ist die, die den stärksten Einwand übersteht.',
    heroKicker: 'Analyse und Gesellschaft',
    heroTitle: 'Widerspruch ist kein Ornament.',
    heroLead: 'Politik, Wirtschaft, Rechte und Verhalten, mit Kontext, Daten und Folgen.',
    manifestoQuote:
      'Eine Meinung ohne Widerspruch ist nur Macht mit guter Rhetorik.',
    manifestoBy: 'Analyseheft, O Contraditório',
    contact: 'Kontakt',
    brandNote: 'Ein redaktionelles Portal von Compadre Boinas.',
    skip: 'Zum Inhalt springen',
  },
  nl: {
    home: 'Start',
    articles: 'Analyses',
    about: 'Over ons',
    tagline: 'Context, data en tegenspraak om te lezen wat macht verbergt.',
    latest: 'Nieuwste analyses',
    allArticles: 'Alle analyses',
    readArticle: 'Lees analyse',
    explore: 'Naar het archief',
    minutes: 'min leestijd',
    published: 'Gepubliceerd op',
    sources: 'Bronnen en notities',
    related: 'Verder lezen',
    backToArticles: 'Terug naar analyses',
    language: 'Taal',
    featured: 'Uitgelicht',
    archiveKicker: 'Archief',
    archiveTitle: 'Alle analyses',
    archiveIntro: 'Politiek, economie, rechten en gedrag, met context en tegenspraak.',
    noPosts: 'Nog geen analyses in deze taal.',
    translationNote: 'Deze analyse is ook beschikbaar in',
    aboutKicker: 'Over ons',
    aboutTitle: 'Macht lees je ook tussen de regels.',
    aboutLead:
      'O Contraditório is een tijdschrift voor maatschappelijke, politieke en economische analyse voor lezers die context zoeken vóór de mening.',
    aboutBody1:
      'We publiceren teksten die feiten van interpretatie scheiden, de tegenspraak tonen en de gevolgen benoemen. We voeren geen partijcampagne en maken van twijfel geen spektakel.',
    aboutBody2:
      'Elke analyse wordt met controleerbare bronnen voorbereid en zorgvuldig geschreven. Als we iets niet weten, zeggen we dat.',
    valuesTitle: 'Hoe we werken',
    value1Title: 'Met bronnen',
    value1Text: 'Een bewering zonder herkomst is alleen een versie.',
    value2Title: 'Geen propaganda',
    value2Text: 'Er is geen plaats voor leuzen vermomd als analyse.',
    value3Title: 'Met tegenspraak',
    value3Text: 'De beste kritiek is de kritiek die de sterkste tegenwerping overleeft.',
    heroKicker: 'Analyse en samenleving',
    heroTitle: 'Tegenspraak is geen ornament.',
    heroLead: 'Politiek, economie, rechten en gedrag, met context, data en gevolgen.',
    manifestoQuote:
      'Een mening zonder tegenspraak is alleen macht met goede retoriek.',
    manifestoBy: 'Analysenotities, O Contraditório',
    contact: 'Contact',
    brandNote: 'Een redactioneel portaal van Compadre Boinas.',
    skip: 'Naar de inhoud',
  },
  es: {
    home: 'Inicio',
    articles: 'Análisis',
    about: 'Sobre nosotros',
    tagline: 'Contexto, datos y contradicción para leer lo que el poder esconde.',
    latest: 'Últimos análisis',
    allArticles: 'Todos los análisis',
    readArticle: 'Leer análisis',
    explore: 'Explorar el archivo',
    minutes: 'min de lectura',
    published: 'Publicado el',
    sources: 'Fuentes y notas',
    related: 'Seguir leyendo',
    backToArticles: 'Volver a los análisis',
    language: 'Idioma',
    featured: 'Destacado',
    archiveKicker: 'Archivo',
    archiveTitle: 'Todos los análisis',
    archiveIntro: 'Política, economía, derechos y comportamiento, con contexto y contradicción.',
    noPosts: 'Todavía no hay análisis en este idioma.',
    translationNote: 'Este análisis también está disponible en',
    aboutKicker: 'Quiénes somos',
    aboutTitle: 'El poder también se lee entre líneas.',
    aboutLead:
      'O Contraditório es una revista de análisis social, político y económico para quien busca contexto antes que opinión.',
    aboutBody1:
      'Publicamos textos que distinguen hecho de interpretación, muestran la contradicción y nombran las consecuencias. No hacemos campaña por partidos ni convertimos la duda en espectáculo.',
    aboutBody2:
      'Cada análisis se prepara con fuentes verificables y se escribe con cuidado. Cuando no sabemos algo, lo decimos.',
    valuesTitle: 'Cómo trabajamos',
    value1Title: 'Con fuentes',
    value1Text: 'Una afirmación sin origen es solo una versión.',
    value2Title: 'Sin propaganda',
    value2Text: 'No hay lugar para consignas disfrazadas de análisis.',
    value3Title: 'Con contradicción',
    value3Text: 'La mejor crítica es la que sobrevive a la objeción más fuerte.',
    heroKicker: 'Análisis y sociedad',
    heroTitle: 'La contradicción no es un adorno.',
    heroLead: 'Política, economía, derechos y comportamiento, con contexto, datos y consecuencias.',
    manifestoQuote:
      'Una opinión sin contradicción es solo poder con buena retórica.',
    manifestoBy: 'Cuaderno de análisis, O Contraditório',
    contact: 'Contacto',
    brandNote: 'Un portal editorial de Compadre Boinas.',
    skip: 'Saltar al contenido',
  },
};

export function t(lang: Lang): Strings {
  return UI[lang] || UI.pt;
}

export function homePath(lang: Lang): string {
  return lang === DEFAULT_LANG ? '/' : `/${lang}/`;
}

export function articlesPath(lang: Lang): string {
  return lang === DEFAULT_LANG ? '/artigos/' : `/${lang}/artigos/`;
}

export function aboutPath(lang: Lang): string {
  return lang === DEFAULT_LANG ? '/sobre/' : `/${lang}/sobre/`;
}

export function articlePath(lang: Lang, slug: string): string {
  return lang === DEFAULT_LANG ? `/artigos/${slug}/` : `/${lang}/artigos/${slug}/`;
}
