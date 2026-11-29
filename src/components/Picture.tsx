import type { Picture as PictureData } from 'vite-imagetools'

const mime = (format: string) => `image/${format === 'jpg' ? 'jpeg' : format}`

interface Props {
  picture: PictureData
  alt: string
  sizes: string
  className?: string
  /** true só para a imagem principal acima da dobra. */
  priority?: boolean
}

export function Picture({ picture, alt, sizes, className, priority }: Props) {
  return (
    <picture>
      {Object.entries(picture.sources).map(([format, srcSet]) => (
        <source key={format} type={mime(format)} srcSet={srcSet} sizes={sizes} />
      ))}
      <img
        className={className}
        src={picture.img.src}
        width={picture.img.w}
        height={picture.img.h}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
      />
    </picture>
  )
}
