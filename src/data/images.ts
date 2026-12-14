import manifest from './imageManifest.json';

/** Nome de uma foto (= nome do arquivo em photos-originais/, sem extensão). */
export type ImageName = keyof typeof manifest;

export interface ImageMeta {
  width: number;
  height: number;
  widths: number[];
}

export function getImageMeta(name: ImageName): ImageMeta {
  return manifest[name];
}
