import { getImageMeta, type ImageName } from '../../data/images';
import './Photo.css';

interface PhotoProps {
  image: ImageName;
  alt: string;
  /** Atributo `sizes` do HTML: diz ao navegador que largura a foto ocupa em cada tela. */
  sizes: string;
  /** Foto acima da dobra: carrega na hora. As demais usam lazy loading. */
  priority?: boolean;
  /** object-position do recorte (ex.: "50% 30%"). */
  focus?: string;
  className?: string;
}

const imageUrl = (name: string, width: number) =>
  `${import.meta.env.BASE_URL}images/${name}-${width}.webp`;

/**
 * Foto responsiva: gera `srcset` a partir do manifesto criado por `npm run images`,
 * reserva o espaço (width/height) para evitar saltos de layout e usa lazy loading.
 */
export function Photo({ image, alt, sizes, priority = false, focus, className }: PhotoProps) {
  const { width, height, widths } = getImageMeta(image);
  const largest = widths[widths.length - 1];

  return (
    <img
      className={['photo', className].filter(Boolean).join(' ')}
      src={imageUrl(image, largest)}
      srcSet={widths.map((w) => `${imageUrl(image, w)} ${w}w`).join(', ')}
      sizes={sizes}
      width={width}
      height={height}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : 'auto'}
      style={focus ? { objectPosition: focus } : undefined}
    />
  );
}
