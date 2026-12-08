# Portfólio — Rian

HTML, CSS e JavaScript puros (compatível com GitHub Pages, sem build).

## Estrutura
- `index.html` — estrutura e SEO
- `css/style.css` — estilos, temas claro/escuro e responsividade
- `js/projects-data.js` — **cadastre projetos e tecnologias aqui**
- `js/main.js` — comportamento (modal, filtros, menu, tema, scrollspy)

## Rodar localmente
Abra `index.html` no navegador, ou use `python3 -m http.server` e acesse http://localhost:8000.

## Publicar no GitHub Pages
1. Substitua os arquivos do repositório `rianmasc.github.io` por estes.
2. Commit e push na branch `main`.
3. Em Settings > Pages, confirme "Deploy from a branch" > `main` / root.

## Novo projeto
Adicione um objeto em `window.PORTFOLIO_PROJECTS`. Campos opcionais (`objective`, `problem`, `features`, `technical`, `role`, `demo`) aparecem no modal quando preenchidos. Use `repo: "https://github.com/..."` para ativar o botão do GitHub.
