import type { Localized } from '../i18n/context'
import { media, type ProjectMedia } from './media'

export interface Project {
  slug: string
  name: string
  /** Data de criação do repositório (AAAA-MM-DD). Define a ordem. */
  created: string
  repo: string
  live: string
  stack: string[]
  media: ProjectMedia
  summary: Localized<string>
  context: Localized<string>
  role: Localized<string>
  features: Localized<string[]>
  decisions: Localized<string[]>
  mediaNote?: Localized<string>
}

const soloRole: Localized<string> = {
  pt: 'Projeto individual: interface, integração com as APIs e deploy na Vercel.',
  en: 'Solo project: interface, API integration and deployment on Vercel.',
}

const list: Project[] = [
  {
    slug: 'klimate',
    name: 'Klimate',
    created: '2026-08-24',
    repo: 'https://github.com/enzomedeiros0109/Klimate-App',
    live: 'https://kilmate.vercel.app',
    stack: [
      'React 19',
      'TypeScript',
      'Vite',
      'React Router',
      'TanStack Query',
      'Recharts',
      'cmdk',
      'date-fns',
      'Tailwind CSS',
      'shadcn/ui',
      'OpenWeather API',
    ],
    media: media.klimate,
    summary: {
      pt: 'Dashboard de clima que usa a localização do navegador e busca qualquer cidade.',
      en: 'Weather dashboard that uses the browser location and can search any city.',
    },
    context: {
      pt: 'O primeiro dos quatro. Queria ver o clima de onde estou sem digitar nada e, quando precisasse, buscar outra cidade. Os dados vêm de três APIs da OpenWeather.',
      en: 'The first of the four. I wanted to see the weather where I am without typing anything, and search another city when needed. Data comes from three OpenWeather APIs.',
    },
    role: soloRole,
    features: {
      pt: [
        'Detecção da localização atual pelo navegador',
        'Clima atual com temperatura, sensação térmica, umidade e vento',
        'Gráfico de temperatura por hora e previsão de 5 dias',
        'Busca de cidades com histórico das últimas 10 buscas, salvo no navegador',
        'Atualização manual dos dados e tema claro e escuro',
        'Estados de carregamento e mensagens de erro para localização e requisições',
      ],
      en: [
        'Current location detected by the browser',
        'Current weather with temperature, feels-like, humidity and wind',
        'Hourly temperature chart and 5-day forecast',
        'City search with the last 10 searches saved in the browser',
        'Manual refresh plus light and dark themes',
        'Loading states and error messages for location and requests',
      ],
    },
    decisions: {
      pt: [
        'Três endpoints da OpenWeather (Current Weather, Forecast e Geocoding), cada um com sua query no TanStack Query.',
        'Hooks próprios para geolocalização, persistência no localStorage e consultas de clima.',
        'Busca em paleta de comandos com cmdk, que já resolve navegação por teclado.',
        'Gráfico horário com Recharts e datas formatadas com date-fns.',
      ],
      en: [
        'Three OpenWeather endpoints (Current Weather, Forecast and Geocoding), each with its own TanStack Query query.',
        'Custom hooks for geolocation, localStorage persistence and weather queries.',
        'Search in a cmdk command palette, which handles keyboard navigation out of the box.',
        'Hourly chart with Recharts and dates formatted with date-fns.',
      ],
    },
  },
  {
    slug: 'skymap',
    name: 'SkyMap',
    created: '2026-09-02',
    repo: 'https://github.com/enzomedeiros0109/SkyMap',
    live: 'https://sky-map-silk.vercel.app',
    stack: [
      'React',
      'TypeScript',
      'Vite',
      'Leaflet',
      'react-leaflet',
      'MapTiler SDK',
      'TanStack Query',
      'zod',
      'Tailwind CSS',
      'OpenWeather API',
    ],
    media: media.skymap,
    summary: {
      pt: 'Clima em um mapa interativo, com camadas de temperatura, chuva, nuvens, vento e pressão.',
      en: 'Weather on an interactive map, with temperature, rain, cloud, wind and pressure layers.',
    },
    context: {
      pt: 'Fiz este projeto acompanhando um material de apoio em vídeo, para aprender a trabalhar com mapas em React. O mapa base vem do MapTiler e as camadas de clima, da OpenWeather.',
      en: 'I built this one following a video tutorial, to learn how to work with maps in React. The base map comes from MapTiler and the weather layers from OpenWeather.',
    },
    role: soloRole,
    features: {
      pt: [
        'Mapa com marcador e lista de cidades principais',
        'Troca de camada: nuvens, precipitação, pressão, vento e temperatura, com legenda',
        'Clima atual, previsão por hora e previsão diária',
        'Umidade, vento e visibilidade',
        'Tema claro e escuro',
      ],
      en: [
        'Map with a marker and a list of major cities',
        'Layer switcher for clouds, precipitation, pressure, wind and temperature, with a legend',
        'Current weather, hourly forecast and daily forecast',
        'Humidity, wind and visibility',
        'Light and dark themes',
      ],
    },
    decisions: {
      pt: [
        'react-leaflet com o SDK do MapTiler para o mapa base escuro.',
        'O tipo de mapa escolhido vira o nome da camada no endpoint de tiles da OpenWeather.',
        'Respostas da API validadas com zod antes de chegar aos componentes.',
        'Ícones SVG importados como componentes React com vite-plugin-svgr.',
      ],
      en: [
        'react-leaflet with the MapTiler SDK for the dark base map.',
        'The selected map type becomes the layer name in the OpenWeather tile endpoint.',
        'API responses validated with zod before they reach the components.',
        'SVG icons imported as React components with vite-plugin-svgr.',
      ],
    },
  },
  {
    slug: 'bookshelf',
    name: 'Bookshelf',
    created: '2026-10-20',
    repo: 'https://github.com/enzomedeiros0109/Bookshelf',
    live: 'https://trybookshelf.vercel.app',
    stack: [
      'React 19',
      'TypeScript',
      'Vite',
      'Supabase',
      'Google Books API',
      'TanStack Query',
      'React Router',
      'React Hook Form',
      'zod',
      'Recharts',
      'DOMPurify',
      'Tailwind CSS',
      'shadcn/ui',
    ],
    media: media.bookshelf,
    summary: {
      pt: 'Organizador de leituras com conta de usuário, estantes, meta de leitura e gráficos.',
      en: 'Reading tracker with user accounts, shelves, a reading goal and charts.',
    },
    context: {
      pt: 'Um lugar para registrar o que estou lendo, o que já li e o que quero ler. Os livros vêm da Google Books API e os dados de cada pessoa ficam no Supabase.',
      en: "A place to log what I’m reading, what I’ve read and what I want to read. Books come from the Google Books API and each person’s data lives in Supabase.",
    },
    role: soloRole,
    features: {
      pt: [
        'Cadastro, login e recuperação de senha com Supabase Auth',
        'Busca de livros na Google Books API, com página de detalhes',
        'Estantes: lendo, quero ler, lidos e favoritos',
        'Meta de leitura e gráficos de progresso',
        'Ordenação das listas, perfil e configurações',
      ],
      en: [
        'Sign-up, login and password recovery with Supabase Auth',
        'Book search on the Google Books API, with a details page',
        'Shelves: reading, want to read, read and favorites',
        'Reading goal and progress charts',
        'List sorting, profile and settings',
      ],
    },
    decisions: {
      pt: [
        'Rotas protegidas por route guards que leem a sessão do Supabase.',
        'Descrições da Google Books passam pelo DOMPurify antes de virar HTML na página.',
        'axios-rate-limit segura o ritmo das chamadas para respeitar a cota da API.',
        'Formulários de login, cadastro, senha e configurações validados com zod e React Hook Form.',
      ],
      en: [
        'Protected routes with route guards that read the Supabase session.',
        'Google Books descriptions go through DOMPurify before being rendered as HTML.',
        'axios-rate-limit paces requests to stay within the API quota.',
        'Login, sign-up, password and settings forms validated with zod and React Hook Form.',
      ],
    },
    mediaNote: {
      pt: 'As capturas mostram a página inicial. O restante do app exige login.',
      en: 'The screenshots show the landing page. The rest of the app requires an account.',
    },
  },
  {
    slug: 'fakebook',
    name: 'Fakebook',
    created: '2026-11-16',
    repo: 'https://github.com/enzomedeiros0109/fakebook',
    live: 'https://tryfakebook.vercel.app',
    stack: [
      'React 19',
      'TypeScript',
      'Vite',
      'React Router',
      'TanStack Query',
      'axios',
      'zod',
      'React Hook Form',
      'Tailwind CSS',
      'shadcn/ui',
    ],
    media: media.fakebook,
    summary: {
      pt: 'Rede social fictícia inspirada no Facebook, montada com dados de duas APIs públicas.',
      en: 'A mock social network inspired by Facebook, built on data from two public APIs.',
    },
    context: {
      pt: 'Queria praticar um app com muitos dados relacionados entre si. O JSONPlaceholder fornece posts, comentários e fotos, e o RandomUser fornece nomes, fotos e endereços. O Fakebook junta as duas fontes em um feed e em perfis.',
      en: 'I wanted to practice an app with lots of related data. JSONPlaceholder provides posts, comments and photos, and RandomUser provides names, photos and addresses. Fakebook combines both sources into a feed and profiles.',
    },
    role: soloRole,
    features: {
      pt: [
        'Feed de notícias com posts, reações e comentários',
        'Perfil próprio e perfil de outros usuários (/profile/:userId)',
        'Busca de usuários no cabeçalho',
        'Skeletons de carregamento, página de erro e página 404',
        'Layout com barras laterais no desktop e navegação compacta no celular',
      ],
      en: [
        'News feed with posts, reactions and comments',
        'Your own profile and other users’ profiles (/profile/:userId)',
        'User search in the header',
        'Loading skeletons, an error page and a 404 page',
        'Sidebars on desktop and a compact navigation on mobile',
      ],
    },
    decisions: {
      pt: [
        'Toda resposta das APIs passa por um schema zod, então dado fora do formato falha cedo e com mensagem clara.',
        'Um hook do TanStack Query por recurso, com cache compartilhado entre feed e perfis.',
        'Clientes axios separados por API em services/.',
        'Componentes do shadcn/ui sobre Base UI, estilizados com Tailwind.',
      ],
      en: [
        'Every API response goes through a zod schema, so malformed data fails early with a clear message.',
        'One TanStack Query hook per resource, with the cache shared between feed and profiles.',
        'Separate axios clients per API in services/.',
        'shadcn/ui components on top of Base UI, styled with Tailwind.',
      ],
    },
  },
]

/** Do mais recente ao mais antigo. */
export const projects = [...list].sort((a, b) => b.created.localeCompare(a.created))

export function formatMonth(iso: string, locale: string) {
  const [year, month] = iso.split('-').map(Number)
  const text = new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' }).format(
    new Date(year, month - 1, 1),
  )
  return text.charAt(0).toUpperCase() + text.slice(1)
}
