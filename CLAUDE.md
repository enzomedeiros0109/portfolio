# Portfólio

## Stack
- Vite + React + TypeScript (template `react-ts`). Não trocar de stack.
- Scripts: `npm run dev`, `npm run build` (tsc -b + vite build), `npm run lint` (oxlint), `npm run preview`.
- CSS Modules por componente; tokens globais em `src/styles/tokens.css`. Sem Tailwind.
- i18n próprio (PT/EN) em `src/i18n/`: textos de interface em `pt.ts`/`en.ts`, textos dos projetos em `src/data/projects.ts`. Toda frase nova precisa existir nos dois idiomas.

## Design
- `DESIGN.md` (formato awesome-design-md) é a fonte da verdade visual: cores, tipografia, raios, espaçamento, componentes. Consultar antes de criar ou alterar qualquer UI.
- Quando o DESIGN.md e o plugin taste-skill divergirem, o DESIGN.md vence.
- A fonte `MarkForMC` é proprietária: usar `Sofia Sans` (`@fontsource-variable/sofia-sans`, permite peso 450).
- O DESIGN.md é inspirado na Mastercard: usar o estilo, nunca o logo, o nome ou o vermelho/amarelo da marca.
- Sem vícios de IA: nada de texto em gradiente, glow, glassmorphism, emoji, números ou depoimentos inventados. Texto curto e concreto.

## Mídia
- Fontes em `src/assets/media/`; `src/data/media.ts` importa tudo. Imagens passam pelo `vite-imagetools` (AVIF/WebP/JPEG, várias larguras).
- Gravações brutas ficam em `media-raw/` (fora do git). Para gerar um vídeo: `bash scripts/compress-video.sh <entrada> src/assets/media/<nome> [inicio] [duracao] [velocidade]` (AV1 + H.264 + poster).

## Skills do projeto (`.claude/skills/`)
- `web-design-guidelines` (Vercel): revisar UI contra as Web Interface Guidelines depois de mudanças visuais.
- `playwright-cli`: abrir o app no navegador, tirar screenshots e verificar mudanças (`playwright-cli open http://localhost:5173`). A saída fica em `.playwright-cli/` (já no .gitignore). Clique por locator pode travar no "scroll into view" por causa do `scroll-behavior: smooth`; use `mouse.click`/`touchscreen.tap` por coordenada via `run-code` quando isso acontecer.
