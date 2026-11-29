// Toda a mídia passa por aqui. As imagens viram AVIF/WebP/JPEG em várias
// larguras no build (vite-imagetools). Os vídeos já saem comprimidos de
// scripts/compress-video.sh.
import avatar from '../assets/media/avatar.png?w=240;320;455&format=avif;webp;jpg&quality=72&as=picture'

import fakebookDesktop from '../assets/media/fakebook-desktop.png?w=640;960;1440&format=avif;webp;jpg&quality=72&as=picture'
import fakebookMobile from '../assets/media/fakebook-mobile.png?w=390;780&format=avif;webp;jpg&quality=72&as=picture'
import fakebookPoster from '../assets/media/fakebook-poster.png?w=1280&quality=78&format=webp'
import fakebookMp4 from '../assets/media/fakebook.mp4'
import fakebookWebm from '../assets/media/fakebook.webm'

import bookshelfDesktop from '../assets/media/bookshelf-desktop.png?w=640;960;1440&format=avif;webp;jpg&quality=72&as=picture'
import bookshelfMobile from '../assets/media/bookshelf-mobile.png?w=390;780&format=avif;webp;jpg&quality=72&as=picture'

import skymapDesktop from '../assets/media/skymap-desktop.png?w=640;960;1440&format=avif;webp;jpg&quality=72&as=picture'
import skymapMobile from '../assets/media/skymap-mobile.png?w=390;780&format=avif;webp;jpg&quality=72&as=picture'
import skymapPoster from '../assets/media/skymap-poster.png?w=1280&quality=78&format=webp'
import skymapMp4 from '../assets/media/skymap.mp4'
import skymapWebm from '../assets/media/skymap.webm'

import klimateDesktop from '../assets/media/klimate-desktop.png?w=640;960;1440&format=avif;webp;jpg&quality=72&as=picture'
import klimateMobile from '../assets/media/klimate-mobile.png?w=390;780&format=avif;webp;jpg&quality=72&as=picture'
import klimatePoster from '../assets/media/klimate-poster.png?w=1280&quality=78&format=webp'
import klimateMp4 from '../assets/media/klimate.mp4'
import klimateWebm from '../assets/media/klimate.webm'

import type { Picture } from 'vite-imagetools'

export interface LoopSource {
  webm: string
  mp4: string
  poster: string
  width: number
  height: number
}

export interface ProjectMedia {
  desktop: Picture
  mobile: Picture
  video?: LoopSource
}

const loop = (webm: string, mp4: string, poster: string): LoopSource => ({
  webm,
  mp4,
  poster,
  width: 1280,
  height: 800,
})

export const media = {
  avatar,
  fakebook: {
    desktop: fakebookDesktop,
    mobile: fakebookMobile,
    video: loop(fakebookWebm, fakebookMp4, fakebookPoster),
  },
  bookshelf: { desktop: bookshelfDesktop, mobile: bookshelfMobile },
  skymap: {
    desktop: skymapDesktop,
    mobile: skymapMobile,
    video: loop(skymapWebm, skymapMp4, skymapPoster),
  },
  klimate: {
    desktop: klimateDesktop,
    mobile: klimateMobile,
    video: loop(klimateWebm, klimateMp4, klimatePoster),
  },
}
