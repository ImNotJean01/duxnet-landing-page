# Duxnet — Landing Page

Landing page da **Duxnet**, provedor de internet fibra para zona urbana e rural, com planos
empresariais, telefonia, ponto eletrônico integrado com o Secullum RH e o chip Duxmóvel.

## Autoria

Desenvolvido por **Pedro** — [pedropereiran.github.io/portfolio](https://pedropereiran.github.io/portfolio/).

Todo o código deste repositório foi escrito por Pedro, que detém os direitos autorais sobre ele.

## Licença

O código está licenciado sob a [Licença MIT](./LICENSE).

A licença permite usar, copiar e modificar o código, **desde que o aviso de direitos autorais e
o texto da licença sejam mantidos** em todas as cópias ou partes substanciais do código. Ou seja,
a autoria de Pedro deve ser sempre preservada.

> **Marca e conteúdo da Duxnet:** a Licença MIT cobre apenas o código. O nome, a logo, os textos
> institucionais e demais elementos de marca da Duxnet pertencem à Duxnet e **não** estão
> incluídos nessa licença.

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
│   ├── HeroSection.vue         # Hero com os cards empilhados
│   ├── WhatWeOfferSection.vue  # Planos (urbano, rural, empresas, Duxmóvel)
│   ├── OurInternetSection.vue  # Rede mesh, ponto secundário, RB/MikroTik, AP, eventos
│   ├── AboutSection.vue        # Missão, visão, valores e atendimento
│   ├── SiteFooter.vue          # Footer com direitos e créditos
│   ├── PlanCard.vue            # Card de plano
│   ├── StreamingBanner.vue     # ITTV e Watch + HBO Max
│   ├── WaveBackground.vue      # Fundo com as fitas cinza
│   ├── Tabs.vue                # Abas (Reka UI)
│   └── Button.vue              # Botão / link com aparência de botão
└── utils/
    ├── whatsapp.ts             # Número e links do WhatsApp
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
