# Duxnet — Landing Page

Landing page da **Duxnet**, provedor de internet fibra para zona urbana e rural, com planos
empresariais, telefonia, ponto eletrônico integrado com o Secullum RH e o chip Duxmóvel.

## Autoria

Desenvolvido por **Pedro Pereira** — [pedropereiran.github.io/portfolio](https://pedropereiran.github.io/portfolio/).

O código, o design e o layout deste projeto foram criados por Pedro Pereira.

## Licença

Você pode usar, alterar e reaproveitar este projeto, inclusive para fins comerciais, **desde que
os créditos ao autor sejam mantidos**. O projeto tem duas licenças:

| Parte | Licença | Como dar o crédito |
|---|---|---|
| **Código-fonte** | [MIT](./LICENSE) | Mantenha o aviso de copyright e o texto da licença MIT em qualquer cópia ou trabalho que use este código como base. |
| **Design** (layout, cards empilhados, fundo de fitas, ilustrações e demais elementos visuais) | [CC BY 4.0](./LICENSE-DESIGN) | Dê crédito visível ao autor ao publicar algo que use ou adapte este design, mesmo que o código seja reescrito do zero. |

Exemplo de crédito para o design:

> Design por Pedro Pereira ([pedropereiran.github.io/portfolio](https://pedropereiran.github.io/portfolio/)), licenciado sob [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.pt-br).

> **Marca da Duxnet:** o nome, a logo e os demais elementos de marca da Duxnet pertencem à Duxnet
> e **não** estão incluídos em nenhuma das duas licenças.

## Tecnologias

- [Vue 3](https://vuejs.org/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Reka UI](https://reka-ui.com/) (abas)
- [Iconify](https://iconify.design/) (ícones)

## Estrutura

```
src/
├── views/HomeView.vue          # Página: header, seções e footer
├── components/
│   ├── HeroSection.vue         # Hero com o mapa do Brasil
│   ├── HeroSectionBackup.vue   # Backup da hero com os cards e o fundo parado (fora de uso)
│   ├── WhatWeOfferSection.vue  # Planos (urbano, rural, empresas, Duxmóvel)
│   ├── BusinessSolutions.vue   # Aba Empresas: ponto eletrônico, telefonia e planos, em faixas
│   ├── AppBanner.vue           # Seção do aplicativo Duxnet
│   ├── HeaderDropdown.vue      # Link do header com opções (desktop)
│   ├── RedBackdrop.vue         # Fundo dos painéis em vermelho vivo (degradê, fitas e quadradinhos)
│   ├── OurInternetSection.vue  # Rede mesh, ponto secundário, RB/MikroTik, AP, eventos
│   ├── AboutSection.vue        # Missão, visão, valores e atendimento
│   ├── SiteFooter.vue          # Footer com direitos e créditos
│   ├── PlanCard.vue            # Card de plano
│   ├── PlanBackdrop.vue        # Fundo dos cards de plano não recomendados
│   ├── StreamingBanner.vue     # ITTV e Watch + HBO Max
│   ├── SkeeloBanner.vue        # Skeelo, o aplicativo de livros
│   ├── DuxnetAtom.vue          # Logo da Duxnet como núcleo de um átomo
│   ├── SiteLogo.vue            # Logo do header e do rodapé (vira texto se a imagem falhar)
│   ├── ThemeToggle.vue         # Botão de modo claro/escuro
│   ├── WaveBackground.vue      # Fundo com as fitas cinza
│   ├── AnimatedWaveBackground.vue # Fundo da hero: as fitas cinza ondulando
│   ├── BrazilNetworkMap.vue    # Mapa do Brasil em quadradinhos que se comunicam
│   ├── Tabs.vue                # Abas (Reka UI)
│   └── Button.vue              # Botão / link com aparência de botão
└── utils/
    ├── whatsapp.ts             # Número e links do WhatsApp
    ├── reveal.ts               # Diretiva v-reveal: elementos aparecem ao rolar a página
    └── waves.ts                # Geração das fitas do fundo
```

## Como rodar

```sh
pnpm install   # instala as dependências
pnpm dev       # servidor de desenvolvimento
pnpm build     # checagem de tipos + build de produção (pasta dist/)
pnpm preview   # serve o build de produção localmente
pnpm lint      # oxlint + ESLint
```

Requer Node.js `^22.18.0` ou `>=24.12.0`.

### Com Docker

Só precisa do [Docker](https://docs.docker.com/get-docker/) com o Compose; não é preciso instalar Node.js nem pnpm.

```sh
docker compose up --build       # site de produção em http://localhost:8080
docker compose up --build dev   # desenvolvimento em http://localhost:5173, com recarga automática
docker compose down             # para o site de produção
```

Para usar outra porta: `PORT=3000 docker compose up --build` (ou `DEV_PORT`, no desenvolvimento).

