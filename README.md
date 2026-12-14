# Débora Aragão — Portfólio artístico

Site one-page (React + TypeScript + Vite) da cantora, soprano e educadora musical Débora Aragão.
Cinco seções com navegação por âncoras: **Home** (abertura + Quem sou eu), **Experiência**, **Qualificação**, **Projetos** e **Contato**.

---

## Como rodar

Requer [Node.js](https://nodejs.org) 20.19 ou superior (recomendado: versão 22).

```bash
npm install        # instala as dependências (uma vez)
npm run dev        # servidor de desenvolvimento em http://localhost:5173
npm run build      # gera a versão final na pasta dist/
npm run preview    # abre a versão de produção localmente para conferir
npm run typecheck  # verifica erros de TypeScript
npm run images     # reprocessa as fotos (veja "Trocar ou adicionar fotos")
```

---

## Como editar (o essencial)

**Todo o conteúdo mora em `src/data/`.** Para mudar um texto, um contato ou um link, **não é preciso mexer nos componentes**.

| Quero mudar…                                        | Arquivo                      |
| --------------------------------------------------- | ---------------------------- |
| Telefone, Instagram, e-mail, menu, frases de abertura | `src/data/site.ts`          |
| Texto de "Quem sou eu" e a frase-síntese            | `src/data/about.ts`          |
| Experiências da galeria (principal, palcos, coros)  | `src/data/experiences.ts`    |
| Formação e caminhos                                 | `src/data/education.ts`      |
| Projetos (Banda Vermelhos, Coro Infantil…)          | `src/data/projects.ts`       |
| Seção de contato                                    | `src/data/contact.ts`        |
| Título, descrição e imagem de compartilhamento (SEO) | `index.html`                |

### Exemplos

**Adicionar um coro novo à galeria** — em `src/data/experiences.ts`, acrescente um item em `choirExperiences`:

```ts
{
  id: 'novo-coro',
  title: 'Nome do coro',
  description: 'Texto que aparece ao passar o mouse / tocar na foto.',
  photos: [{ image: 'novo-coro', alt: 'Descrição da foto para leitores de tela.', focus: '50% 40%' }],
}
```

**Adicionar um projeto** — em `src/data/projects.ts`, acrescente um item em `projects`. Os blocos alternam imagem/texto automaticamente.

**Trocar o telefone** — altere `phoneDisplay` e `whatsappNumber` em `src/data/site.ts` (o link do WhatsApp é gerado sozinho).

---

## Trocar ou adicionar fotos

As fotos originais ficam em **`photos-originais/`** (fora do site publicado). O comando `npm run images` converte cada uma para WebP em vários tamanhos (`public/images/`) e atualiza o arquivo `src/data/imageManifest.json`.

1. Coloque a foto em `photos-originais/` (ex.: `novo-coro.jpg`).
2. Rode `npm run images`.
3. Use o nome do arquivo **sem extensão** (`novo-coro`) no campo `image` dos dados.

Para **trocar** uma foto, substitua o arquivo mantendo o mesmo nome e rode `npm run images`.

**Recortes:** se uma foto tiver logos, bordas ou setas indesejadas, edite `scripts/crops.json` (valores de 0 a 1, em fração da imagem). As três fotos que vieram do Instagram já usam esse recurso.

**Enquadramento:** o campo `focus` (ex.: `"50% 30%"`) escolhe qual parte da foto fica visível quando ela é cortada para caber no layout. `"50% 0%"` = topo, `"50% 100%"` = base.

---

## Estrutura do projeto

```
├── index.html                 Título, descrição e metadados (SEO)
├── photos-originais/          Fotos de origem (você edita aqui)
├── public/                    Arquivos publicados como estão (imagens otimizadas, favicon)
├── scripts/
│   ├── optimize-images.mjs    Pipeline de imagens
│   └── crops.json             Recortes por foto
└── src/
    ├── main.tsx               Entrada: fontes e estilos globais
    ├── App.tsx                Monta a página (ordem das seções)
    ├── types.ts               Tipos compartilhados
    ├── data/                  ★ CONTEÚDO (textos, contatos, listas)
    ├── sections/              Uma pasta-arquivo por seção: Hero, About, Experience…
    ├── components/
    │   ├── layout/            Header (menu + menu lateral mobile), Footer
    │   ├── gallery/           ExperienceCard (hover no desktop / toque no celular)
    │   └── ui/                Photo, Reveal, ScriptHeading, SectionDivider, CustomCursor
    ├── hooks/                 useActiveSection, useScrolled, useMediaQuery, useFocusTrap
    └── styles/
        ├── tokens.css         ★ CORES, FONTES, ESPAÇOS e TEMPOS (identidade visual)
        └── base.css           Reset e estilos globais
```

**Convenção:** cada componente tem seu `.css` ao lado, importado por ele. Estilos de uma seção ficam no CSS da seção.

---

## Identidade visual

Tudo em `src/styles/tokens.css`:

- **Cores:** verde `#20291F`, amarelo-limão `#D9E52E`, marfim `#F4F1E0`.
- **Fontes** (instaladas via npm, sem depender de servidores externos): *Bodoni Moda* (títulos), *Pinyon Script* (caligrafia, usada com parcimônia) e *Inter* (textos).
- **Breakpoints:** celular < 600px · tablet 600–859px · desktop ≥ 860px · notebook ≥ 1100px.

Mudar uma cor ou fonte em `tokens.css` altera o site inteiro.

---

## Interações

- **Galeria de experiências:** no desktop, o mouse (ou o foco do teclado) escurece a foto e revela a descrição, com zoom discreto; o título nunca desaparece. No celular, **toque** abre a descrição e novo toque (ou o ×) fecha.
- **Cursor personalizado:** ponto lime + anel com atraso; vira "+" sobre as fotos interativas e cresce sobre links. Só existe com mouse; em telas de toque não é carregado.
- **Menu:** cabeçalho fixo que encolhe ao rolar, com a seção atual destacada. No celular vira menu lateral (fecha com Escape, toque fora ou ao escolher um item).
- **Animações de entrada** leves, e **`prefers-reduced-motion` respeitado** (sem animações nem rolagem suave).

## Acessibilidade e desempenho

Navegação completa por teclado, foco visível, link "Pular para o conteúdo", `alt` em todas as fotos, contraste alto (ivory/limão sobre verde), alvos de toque ≥ 44px, texto sempre presente no HTML (leitores de tela leem as descrições da galeria).
Fotos em WebP responsivo (`srcset`), `lazy loading` abaixo da primeira dobra, dimensões reservadas (sem "pulos" de layout) e fontes carregadas só nos caracteres usados. As fotos somam ~2,4 MB (contra ~18 MB do PDF original).

---

## Publicar

`npm run build` gera a pasta **`dist/`**, que é um site estático. Funciona em qualquer hospedagem: Netlify, Vercel, Cloudflare Pages, GitHub Pages, etc. (basta apontar para `dist/` e usar o comando de build `npm run build`).

**Depois de ter o endereço (domínio) do site**, edite em `index.html` as tags `og:image` colocando o endereço completo (ex.: `https://seusite.com.br/og-image.jpg`) e, se quiser, acrescente `<meta property="og:url" ...>`. Redes sociais exigem endereço completo para mostrar a pré-visualização do link.

---

## Ideias para evoluir (a base já está preparada)

A arquitetura separa **conteúdo** (`data/`), **estrutura** (`sections/`), **peças reutilizáveis** (`components/`) e **identidade** (`tokens.css`), então estes upgrades são incrementais:

| Upgrade                                | Como encaixar                                                                                      |
| -------------------------------------- | -------------------------------------------------------------------------------------------------- |
| **Nova seção** (Agenda, Imprensa, Vídeos) | Criar `src/sections/Agenda.tsx` + `src/data/agenda.ts`, incluir em `App.tsx` e em `navItems`.     |
| **Player de vídeo/áudio**              | Novo componente em `components/ui/`; adicionar o campo `video` nos tipos em `types.ts`.            |
| **Inglês / outros idiomas**            | Mover os textos de `data/` para arquivos por idioma (`data/pt.ts`, `data/en.ts`) e escolher por `lang`. |
| **Editar conteúdo sem código (CMS)**   | Trocar os arquivos de `data/` por chamadas a um CMS (Sanity, Contentful, Decap). Os componentes não mudam, pois já recebem dados tipados. |
| **Lightbox / galeria ampliada**        | Estender `ExperienceCard` com um modo "ampliar"; as fotos já têm versão de 1920px.                 |
| **Formulário de contato**              | Novo componente em `sections/Contact.tsx` com serviço como Formspree/Netlify Forms.               |
| **Estatísticas de visita**             | Adicionar o script (Plausible, Umami ou GA) em `index.html`.                                       |
| **Testes automatizados**               | Adicionar Vitest + Testing Library; os componentes são puros e recebem tudo por props.             |

---

## Pontos de atenção (fotografias)

Algumas fotos do PDF têm resolução baixa e ficam menos nítidas em telas grandes. **Se tiver os arquivos originais, vale substituí-los** (mesmo nome em `photos-originais/` + `npm run images`):

| Foto                              | Tamanho atual | Onde aparece             |
| --------------------------------- | ------------- | ------------------------ |
| `sobre-retrato`                   | 259 × 282     | Quem sou eu              |
| `coro-infantil`                   | 405 × 520     | Projeto Coro Infantil    |
| `hero-coral`                      | 619 × 775     | Abertura (Home)          |
| `opera-cantoras`, `fli-coro` etc. | 500–700 px    | Galeria de experiências  |

Também: as imagens `hero-coral`, `opera-cantoras` e `fli-plateia` vieram com logos/setas do Instagram embutidos; elas são recortadas automaticamente, mas as originais sem esses elementos ficariam ainda melhores. A foto do Conservatório (`conservatorio`) aparece uma vez (o PDF repetia a mesma imagem duas vezes).

## Premissas adotadas

- O link do WhatsApp usa o código do Brasil (`55`) + `77 99862-7546`.
- Não foram incluídas informações além das fornecidas. As palavras caligráficas **"Vozes"**, **"Caminhos"** e **"Criação"** (transições entre seções) e os rótulos **"Trocas"** e **"Atualmente"** (em Formação) são apenas elementos gráficos; edite-os em `src/data/site.ts` e `src/data/education.ts` se preferir outros.
#   d e b o r a - a r a g a o - p o r t f o l i o  
 