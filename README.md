# Portfólio · Enzo Sá

Meu portfólio pessoal: quatro projetos em React e TypeScript com estudos de caso, seção sobre e contato. Em português e inglês.

## Stack

- [React 19](https://react.dev) + [TypeScript](https://www.typescriptlang.org) + [Vite](https://vite.dev)
- CSS Modules com tokens próprios (sem framework de CSS)
- [vite-imagetools](https://github.com/JonasKruckenberg/imagetools) para gerar AVIF/WebP em várias larguras
- [Sofia Sans](https://fonts.google.com/specimen/Sofia+Sans) via Fontsource
- [oxlint](https://oxc.rs)

O visual segue o [DESIGN.md](DESIGN.md).

## Rodando localmente

Requer Node.js 22.12 ou superior.

```bash
npm install
npm run dev
```

| Comando | Descrição |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Checagem de tipos e build de produção em `dist/` |
| `npm run preview` | Serve o build de produção |
| `npm run lint` | Lint com oxlint |

## Estrutura

```
src/
├── assets/media/   # Capturas, vídeos comprimidos e foto
├── components/     # Seções da página e componentes de interface
├── data/           # Projetos, perfil e imports de mídia
├── i18n/           # Textos em PT e EN
└── styles/         # Tokens e estilos base
scripts/
├── compress-video.sh   # Gera os loops em AV1 + H.264 e o poster
└── og/og.html          # Modelo da imagem de pré-visualização (public/og.jpg)
```

## Deploy

Site estático: build com `npm run build`, pasta de saída `dist`. Defina `VITE_SITE_URL` no `.env` com o domínio final para as meta tags de pré-visualização.
