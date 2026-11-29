// Tipos dos imports processados pelo vite-imagetools.
declare module '*&as=picture' {
  import type { Picture } from 'vite-imagetools'
  const picture: Picture
  export default picture
}

declare module '*&format=webp' {
  const src: string
  export default src
}
