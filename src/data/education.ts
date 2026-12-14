import type { EducationEntry } from '../types';

export const educationIntro = {
  title: 'FORMAÇÃO E CAMINHOS',
  subtitle:
    'Experiências de aprendizagem, encontros e descobertas que continuam construindo minha identidade musical.',
} as const;

export const educationEntries: EducationEntry[] = [
  {
    id: 'procec-neojiba',
    label: 'Trocas',
    title: 'PROCEC/NEOJIBA 2024',
    description:
      'Em 2024, participei de atividades do PROCEC/NEOJIBA, vivenciando experiências formativas, práticas coletivas e momentos de troca. Uma etapa importante para ampliar meu olhar sobre a música, sua dimensão educativa e seu potencial de transformação social.',
    photos: [
      {
        image: 'procec-atividade',
        alt: 'Participantes de uma atividade coletiva em uma sala ampla, com os braços erguidos.',
        focus: '50% 50%',
      },
      {
        image: 'procec-grupo',
        alt: 'Grupo numeroso de participantes de camisetas roxas, de braços erguidos, em frente a um casarão.',
        focus: '50% 70%',
      },
      {
        image: 'procec-roda',
        alt: 'Roda de conversa entre participantes de camisetas roxas e um educador.',
        focus: '45% 40%',
      },
    ],
  },
  {
    id: 'conservatorio',
    label: 'Atualmente',
    title: 'CONSERVATÓRIO MUNICIPAL DE MÚSICA DE VITÓRIA DA CONQUISTA — BA',
    description:
      'Atualmente, dedico-me ao estudo do Violão Clássico e da Teoria Musical, aprofundando conhecimentos técnicos, teóricos e interpretativos. Uma jornada de aprendizado contínuo que amplia minha percepção musical e fortalece minha formação artística.',
    photos: [
      {
        image: 'conservatorio',
        alt: 'Jovens conversando e sorrindo ao redor de uma mesa de madeira, ao ar livre.',
        focus: '35% 55%',
      },
    ],
  },
];
