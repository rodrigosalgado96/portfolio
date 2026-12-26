// Edit this file to personalize the site.
export const CONFIG = {
  name: 'Rodrigo Salgado',
  githubUser: 'rodrigosalgado96',
  links: [
    { label: 'GitHub', url: 'https://github.com/rodrigosalgado96' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/rodrigo-j-salgado/' },
    { label: 'Email', url: 'mailto:rodrigo_salgado_@hotmail.com' },
  ],
  stack: ['TypeScript', 'Angular', 'React', 'Node.js'],
  // Logos shown next to the job title (files in public/icons, from devicon.dev).
  techIcons: [
    { name: 'TypeScript', src: 'icons/typescript.svg' },
    { name: 'Angular', src: 'icons/angular.svg' },
    { name: 'React', src: 'icons/react.svg' },
    { name: 'Node.js', src: 'icons/nodejs.svg' },
  ],
  // Repositories to show, in this order. Leave empty to list the most recent ones.
  pinnedRepos: ['ng-pokedex', 'movies-channel', 'argos-vision-api', 'water-tank-control', 'angular-lab'],
  maxRepos: 6,
  // Optional descriptions per repo (used when the GitHub description is empty or you want your own text).
  descriptions: {
    'ng-pokedex': {
      en: 'Kanto Pokédex built with Angular and deployed on Vercel.',
      pt: 'Pokédex de Kanto feita com Angular e publicada na Vercel.',
    },
    'movies-channel': {
      en: 'Movie catalog using the TMDB API, with search, ratings and personal collections. Built twice: in Angular and in React.',
      pt: 'Catálogo de filmes com a API do TMDB, com busca, avaliações e coleções pessoais. Feito em duas versões: Angular e React.',
    },
    'argos-vision-api': {
      en: 'Identifies items in a photo using an ESP32-CAM.',
      pt: 'Identifica itens em uma foto usando uma ESP32-CAM.',
    },
    'water-tank-control': {
      en: 'Water tank control with a sensor, a pump and an LCD.',
      pt: 'Controle de caixa d\u2019água com sensor, bomba e display LCD.',
    },
    'angular-lab': {
      en: 'Angular playground environment.',
      pt: 'Ambiente de experimentos com Angular.',
    },
  } as Record<string, { en: string; pt: string }>,
};
