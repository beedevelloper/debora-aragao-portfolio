import type { Project } from '../types';

export const projectsIntro = {
  title: 'PROJETOS',
} as const;

export const projects: Project[] = [
  {
    id: 'banda-vermelhos',
    script: 'Projeto',
    title: 'BANDA VERMELHOS',
    description:
      'A Banda Vermelhos nasce do encontro entre diferentes referências musicais, da criação compartilhada e do desejo de fazer da música uma experiência coletiva. Um projeto dedicado à interpretação, à pesquisa de repertório e à construção de uma identidade artística própria, transitando entre apresentações e possibilidades autorais.',
    photo: {
      image: 'banda-vermelhos',
      alt: 'Colagem com os integrantes da Banda Vermelhos, entre teclas de piano, partituras e fitas vermelhas.',
      focus: '50% 40%',
    },
    link: {
      label: '@bandavermelhos',
      href: 'https://www.instagram.com/bandavermelhos/',
    },
  },
  {
    id: 'coro-infantil-pastoral-do-menor',
    script: 'Projeto',
    title: 'CORO INFANTIL PASTORAL DO MENOR',
    description:
      'Um projeto de educação musical por meio do canto coral, desenvolvido com crianças da Pastoral do Menor. A proposta é construir um espaço de acolhimento, descoberta e expressão, onde cada criança possa reconhecer sua própria voz e experimentar a força de cantar em conjunto.',
    photo: {
      image: 'coro-infantil',
      alt: 'Débora conduzindo, com as mãos, um grupo de crianças de camisetas amarelas sentadas à sua frente.',
      focus: '50% 40%',
    },
  },
];
