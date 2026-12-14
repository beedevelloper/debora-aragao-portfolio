import type { ImageName } from './data/images';

/** Uma fotografia do portfólio, com texto alternativo e ponto de foco do enquadramento. */
export interface PhotoSpec {
  image: ImageName;
  alt: string;
  /** Valor CSS de object-position (ex.: "50% 30%") para escolher o que fica visível no recorte. */
  focus?: string;
}

export interface NavItem {
  /** id da seção no HTML (âncora). */
  id: string;
  label: string;
}

/** Item da galeria "Onde minha voz floresceu". */
export interface Experience {
  id: string;
  title: string;
  description: string;
  /** 1 ou 2 fotos. Com 2 fotos, `arrangement` define como elas se dividem no cartão. */
  photos: PhotoSpec[];
  arrangement?: 'row' | 'column';
}

export interface Project {
  id: string;
  /** Palavra caligráfica que acompanha o título. */
  script: string;
  title: string;
  description: string;
  photo: PhotoSpec;
  link?: { label: string; href: string };
}

export interface EducationEntry {
  id: string;
  /** Pequeno rótulo acima do título (ex.: ano ou "Atualmente"). */
  label: string;
  title: string;
  description: string;
  photos: PhotoSpec[];
}
