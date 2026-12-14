import type { Experience } from '../types';

/**
 * Conteúdo da galeria "Onde minha voz floresceu".
 * Para adicionar uma experiência, inclua um objeto em um dos grupos abaixo.
 * `image` é o nome do arquivo em photos-originais/ (sem extensão).
 */

export const experienceIntro = {
  title: 'ONDE MINHA VOZ FLORESCEU',
  subtitle:
    'Uma trajetória construída entre corais, encontros, palcos e experiências que deram forma à minha identidade musical.',
} as const;

export const featuredExperience: Experience = {
  id: 'gilberto-gil',
  title: 'Cerimônia de concessão do título de Doutor Honoris Causa a Gilberto Gil',
  description:
    'Uma experiência marcante ao lado do Madrigal do IFBA, participando da cerimônia de concessão do título de Doutor Honoris Causa a Gilberto Gil. Um encontro entre música, cultura e memória brasileira.',
  photos: [
    {
      image: 'gilberto-gil',
      alt: 'Coro vestido de branco cantando no palco da cerimônia, ao lado de retratos de Gilberto Gil.',
      focus: '50% 45%',
    },
  ],
};

export const stageExperiences: Experience[] = [
  {
    id: 'opera-elomar',
    title: 'Ópera Fantasia Leiga para um Rio Seco — Elomar Figueira Mello',
    description:
      'Uma experiência de palco dedicada à obra de Elomar Figueira Mello, aproximando interpretação, canto e a riqueza da música brasileira de raízes sertanejas.',
            photos: [
      {
        image: 'opera-palco',
        alt: 'Palco da ópera com orquestra e coro diante de uma plateia lotada.',
        focus: '50% 50%',
      },
    ],
  },
  {
    id: 'fliconquista',
    title: 'Abertura do FliConquista 2026',
    description:
      'Participação musical na abertura do FliConquista 2026, em uma apresentação que reuniu vozes e expressões artísticas em celebração à literatura e à cultura.',
    arrangement: 'column',
    photos: [
      {
        image: 'fli-plateia',
        alt: 'Vista do teatro lotado, com o coro regido ao fundo do palco.',
        focus: '50% 62%',
      },
      {
        image: 'fli-coro',
        alt: 'Coro de preto e branco cantando durante a abertura do festival.',
        focus: '50% 45%',
      },
    ],
  },
];

export const choirExperiences: Experience[] = [
  {
    id: 'madrigal-ifba',
    title: 'Madrigal do IFBA',
    description:
      'Uma etapa fundamental da minha formação musical. No Madrigal do IFBA, aprofundei meus estudos vocais, a percepção musical e a experiência de construir interpretações em conjunto.',
    photos: [
      {
        image: 'madrigal-ifba',
        alt: 'Regente conduzindo cantores do Madrigal do IFBA durante uma apresentação.',
        focus: '58% 50%',
      },
    ],
  },
  {
    id: 'vozes-da-industria',
    title: 'Vozes da Indústria',
    description:
      'Uma experiência de canto coral que ampliou meu contato com diferentes vozes, repertórios e possibilidades de construção musical coletiva.',
    arrangement: 'column',
    photos: [
      {
        image: 'vozes-industria-palco',
        alt: 'Coro em semicírculo no palco, ao lado da regente.',
        focus: '50% 55%',
      },
      {
        image: 'vozes-industria-detalhe',
        alt: 'Cantores do coro com partituras nas mãos.',
        focus: '50% 35%',
      },
    ],
  },
  {
    id: 'neojiba',
    title: 'Coro Comunitário NEOJIBA',
    description:
      'Uma vivência de música coletiva, formação e intercâmbio artístico. No NEOJIBA, encontrei mais um espaço para desenvolver minha expressão vocal e fortalecer minha relação com o fazer musical em conjunto.',
    photos: [
      {
        image: 'neojiba-coro',
        alt: 'Coro comunitário do NEOJIBA em apresentação, com flores em primeiro plano.',
        focus: '42% 50%',
      },
    ],
  },
  {
    id: 'joias-do-sertao',
    title: 'Coro de Câmara Joias do Sertão',
    description:
      'Uma experiência de aprofundamento no canto de câmara, marcada pela escuta atenta, pela integração das vozes e pela busca de uma identidade sonora coletiva.',
    photos: [
      {
        image: 'joias-do-sertao',
        alt: 'Coro de câmara reunido em uma sala, conduzido pelo regente.',
        focus: '50% 50%',
      },
    ],
  },
];
