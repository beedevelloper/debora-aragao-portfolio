import type { NavItem } from '../types';

/**
 * Informações gerais do site: identidade, contatos, SEO e navegação.
 * Para trocar telefone, e-mail ou Instagram, edite apenas este arquivo.
 */

export const site = {
  name: 'Débora Aragão',
  nameUpper: 'DÉBORA ARAGÃO',
  roleScript: 'Cantora',
  tagline: 'Soprano, educadora musical e conquistense',
  heroCta: 'Conheça minha trajetória',

  /** Endereço oficial do site (usado no botão de compartilhar). */
  url: 'https://cantoradeboraaragao.vercel.app/',
  shareTitle: 'Débora Aragão — Cantora, soprano e educadora musical',
  shareText: 'Conheça o portfólio da cantora e educadora musical Débora Aragão.',

  /** Frase-síntese usada como conceito do design. */
  motto: 'Mais do que fazer música, escolhi fazer dela uma maneira de estar no mundo.',
} as const;

export const contacts = {
  phoneDisplay: '(77) 99862-7546',
  /** Formato internacional (55 = Brasil) usado no link do WhatsApp. */
  whatsappNumber: '5577998627546',
  instagramHandle: 'debora_agj',
  email: 'deboraaragao2004@gmail.com',
} as const;

export const contactLinks = {
  whatsapp: `https://wa.me/${contacts.whatsappNumber}`,
  instagram: `https://www.instagram.com/${contacts.instagramHandle}/`,
  /** Abre o Gmail já com destinatário, assunto e mensagem preenchidos. */
  email:
    'https://mail.google.com/mail/?view=cm&fs=1' +
    `&to=${encodeURIComponent(contacts.email)}` +
    `&su=${encodeURIComponent('Contato pelo portfólio')}` +
    `&body=${encodeURIComponent(
      'Olá, Débora! Conheci o seu portfólio e gostaria de conversar sobre uma possível parceria musical.\n\nAguardo o seu retorno.',
    )}`,
} as const;

/** Os ids precisam coincidir com os `id` das seções em App.tsx. */
export const navItems: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'experiencia', label: 'Experiência' },
  { id: 'qualificacao', label: 'Qualificação' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'contato', label: 'Contato' },
];

/** Palavras caligráficas usadas nas transições entre seções. */
export const dividerWords = {
  beforeExperience: 'Vozes',
  beforeEducation: 'Caminhos',
  beforeProjects: 'Criação',
} as const;
