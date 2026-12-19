# Duxnet — Landing Page

Landing page institucional da **Duxnet** (fibra óptica urbana e rural, telefonia, apps integrados e canal corporativo B2B em `/empresas`).

## 🔗 Links Publicados (GitHub Pages)

- **Publicação original (por Pedro Pereira):** https://pedropereiran.github.io/duxnet-landing-page/
- **Este fork — Página principal:** https://imnotjean01.github.io/duxnet-landing-page/
- **Este fork — Duxnet Corporate (`/empresas`):** https://imnotjean01.github.io/duxnet-landing-page/empresas

## 👥 Autoria e Créditos

<table>
  <tr>
    <td align="center" width="140">
      <a href="https://github.com/PedroPereiraN">
        <img src="https://github.com/PedroPereiraN.png?size=120" width="72" height="72" alt="Pedro Pereira" /><br />
        <sub><b>Pedro Pereira</b></sub><br />
        <sub>@PedroPereiraN</sub>
      </a>
    </td>
    <td>
      <b>1ª Parte — Landing Page Original e Base do Projeto</b><br />
      Autor do design original, arquitetura base e desenvolvimento completo da página principal (<code>/</code>) e das páginas institucionais (<code>/perguntas-frequentes</code> e <code>/documentos</code>).<br />
      🔗 <a href="https://github.com/PedroPereiraN">Perfil no GitHub</a> · <a href="https://pedropereiran.github.io/portfolio/">Portfólio</a> · <a href="https://pedropereiran.github.io/duxnet-landing-page/">Página Original Publicada</a> · <a href="https://github.com/PedroPereiraN/duxnet-landing-page">Repositório Original</a>
    </td>
  </tr>
  <tr>
    <td align="center" width="140">
      <a href="https://github.com/ImNotJean01">
        <img src="https://github.com/ImNotJean01.png?size=120" width="72" height="72" alt="Jean" /><br />
        <sub><b>Jean</b></sub><br />
        <sub>@ImNotJean01</sub>
      </a>
    </td>
    <td>
      <b>Página Seguinte — Expansão Corporativa (<code>/empresas</code>)</b><br />
      Desenvolvimento da página <b>Duxnet Corporate B2B</b> (<code>/empresas</code>), com atendimento executivo, topologia dedicada e configurador empresarial construído sobre a base do Pedro.<br />
      🔗 <a href="https://github.com/ImNotJean01">Perfil no GitHub</a> · <a href="https://imnotjean01.github.io/duxnet-landing-page/empresas">Página /empresas Publicada</a>
    </td>
  </tr>
</table>

## 🛠️ O que foi usado

- **Vue 3** + **TypeScript**
- **Vue Router** (navegação entre Home, `/empresas`, `/documentos` e `/perguntas-frequentes`)
- **Vite** (bundler e servidor de desenvolvimento)
- **Tailwind CSS v4** (estilização e modo claro/escuro)
- **Reka UI** (componentes acessíveis de abas/UI)
- **Iconify** (`@iconify/vue` para ícones)
- **pnpm** + **GitHub Actions** (build e deploy automático no GitHub Pages)

## ▶️ Como rodar localmente

```sh
pnpm install   # instala as dependências
pnpm dev       # inicia o servidor local
pnpm build     # gera o build de produção em dist/
```

## 📄 Licença

Código-fonte sob licença [MIT](./LICENSE) e design original sob [CC BY 4.0](./LICENSE-DESIGN) — autoria original de **Pedro Pereira** ([pedropereiran.github.io/portfolio](https://pedropereiran.github.io/portfolio/)). A marca e os elementos visuais da Duxnet pertencem à Duxnet.
