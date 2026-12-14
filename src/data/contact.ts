import { contactLinks, contacts } from './site';

export const contactIntro = {
  script: 'Conexões',
  title: 'CONTATO',
  invitation: 'Vamos criar algo juntos?',
  photo: {
    image: 'contato-violao',
    alt: 'Débora Aragão sorrindo, abraçada ao braço de um violão.',
    focus: '50% 40%',
  },
} as const;

export interface ContactChannel {
  id: string;
  label: string;
  value: string;
  href: string;
  /** Links externos abrem em nova aba. */
  external: boolean;
  ariaLabel: string;
}

export const contactChannels: ContactChannel[] = [
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    value: contacts.phoneDisplay,
    href: contactLinks.whatsapp,
    external: true,
    ariaLabel: `Conversar pelo WhatsApp: ${contacts.phoneDisplay}`,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    value: `@${contacts.instagramHandle}`,
    href: contactLinks.instagram,
    external: true,
    ariaLabel: `Abrir o Instagram @${contacts.instagramHandle} em nova aba`,
  },
  {
    id: 'email',
    label: 'E-mail',
    value: contacts.email,
    href: contactLinks.email,
        external: true,
    ariaLabel: `Enviar e-mail para ${contacts.email} pelo Gmail (abre em nova aba)`,
  },
];
