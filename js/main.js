(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const projects = window.PORTFOLIO_PROJECTS || [];
  const stack = window.PORTFOLIO_STACK || [];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function h(tag, attrs = {}, ...kids) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k === "class") el.className = v; else el.setAttribute(k, v);
    }
    kids.flat().forEach(c => el.append(c));
    return el;
  }
  const tags = list => h("div", { class: "tags" }, list.map(t => h("span", {}, t)));
  const ext = (href, label, cls) => h("a", { href, target: "_blank", rel: "noopener noreferrer", class: cls }, label);

  /* Tema */
  const root = document.documentElement;
  const themeBtn = $("#themeToggle");
  const setTheme = t => { root.dataset.theme = t; themeBtn.setAttribute("aria-pressed", t === "light"); themeBtn.setAttribute("aria-label", t === "light" ? "Ativar tema escuro" : "Ativar tema claro"); };
  let saved = null; try { saved = localStorage.getItem("theme"); } catch (e) {}
  setTheme(saved || (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark"));
  themeBtn.addEventListener("click", () => {
    const next = root.dataset.theme === "light" ? "dark" : "light";
    setTheme(next); try { localStorage.setItem("theme", next); } catch (e) {}
  });

  /* Preview: imagem real do projeto ou mockup em CSS */
  function preview(p) {
    if (p.image) {
      const box = h("div", { class: "project-image" + (p.fit === "contain" ? " contain" : "") });
      const img = h("img", { src: p.image, alt: p.alt || `Prévia do projeto ${p.title}`, width: "1000", height: "625", loading: "lazy", decoding: "async" });
      if (p.position) img.style.objectPosition = p.position;
      box.append(img); return box;
    }
    const box = h("div", { class: "project-image pv-" + p.preview, role: "img", "aria-label": `Ilustração do projeto ${p.title}` });
    box.append(h("code", { class: "pv-card" }, "> compiling project...", h("br"), h("b", {}, "✓ build successful"), h("br"), "> running solution..."));
    return box;
  }

  /* Projetos + filtros */
  const grid = $("#projectsGrid"), filters = $("#filters");
  function renderProjects(cat) {
    grid.replaceChildren();
    projects.filter(p => cat === "Todos" || p.category === cat).forEach(p => {
      const i = projects.indexOf(p);
      const open = h("button", { class: "project-button", type: "button", "aria-haspopup": "dialog" }, "Ver detalhes ↗");
      open.addEventListener("click", () => openModal(p, open));
      grid.append(h("article", { class: "project-card reveal" + (p.featured && cat === "Todos" ? " large" : "") },
        h("div", { class: "project-top" }, h("span", {}, String(i + 1).padStart(2, "0")), h("span", {}, p.category.toUpperCase())),
        preview(p),
        h("div", { class: "project-info" }, h("div", {}, h("h3", {}, p.title), h("p", {}, p.summary)), tags(p.tech)),
        open));
    });
    observeReveal();
  }
  const cats = ["Todos", ...new Set(projects.map(p => p.category))];
  cats.forEach((c, i) => {
    const b = h("button", { type: "button", "aria-pressed": String(i === 0) }, c);
    b.addEventListener("click", () => { $$("button", filters).forEach(x => x.setAttribute("aria-pressed", "false")); b.setAttribute("aria-pressed", "true"); renderProjects(c); });
    filters.append(b);
  });

  /* Modal (<dialog>: foco preso e Esc nativos) */
  const dlg = $("#projectModal"), body = $("#modalBody");
  let opener = null;
  const section = (title, content) => h("section", {}, h("h3", {}, title), content);
  function openModal(p, btn) {
    opener = btn;
    const parts = [h("span", { class: "eyebrow" }, `${p.category} · ${p.status}`), h("h2", { id: "modalTitle" }, p.title), preview(p), h("p", { class: "lead" }, p.description)];
    if (p.objective) parts.push(section("Objetivo", h("p", {}, p.objective)));
    if (p.problem) parts.push(section("Problema", h("p", {}, p.problem)));
    if (p.features?.length) parts.push(section("Funcionalidades", h("ul", {}, p.features.map(f => h("li", {}, f)))));
    parts.push(section("Tecnologias", tags(p.tech)));
    if (p.technical?.length) parts.push(section("Características técnicas", h("ul", {}, p.technical.map(f => h("li", {}, f)))));
    if (p.role) parts.push(section("Meu papel", h("p", {}, p.role)));
    const actions = h("div", { class: "modal-actions" });
    if (p.repo) actions.append(ext(p.repo, "VISUALIZAR REPOSITÓRIO NO GITHUB ↗", "button primary"));
    else actions.append(h("p", { class: "note" }, "Repositório ainda não publicado ou cadastrado."));
    if (p.demo) actions.append(ext(p.demo, p.demoLabel || "Ver demonstração ↗", "button secondary"));
    parts.push(actions);
    body.replaceChildren(...parts);
    dlg.showModal(); document.body.style.overflow = "hidden";
  }
  $("#closeModal").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener("close", () => { document.body.style.overflow = ""; opener?.focus(); });

  /* Tecnologias */
  const stackEl = $("#stackGroups");
  stack.forEach(g => stackEl.append(h("div", { class: "stack-group reveal" }, h("h3", {}, g.group),
    h("div", { class: "stack" }, g.items.map(([n, d]) => h("div", {}, h("strong", {}, n), h("span", {}, d)))))));

  /* Menu mobile */
  const burger = $("#menuToggle"), nav = $("#nav");
  const setMenu = o => { nav.classList.toggle("open", o); burger.setAttribute("aria-expanded", o); };
  burger.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  $$("a", nav).forEach(a => a.addEventListener("click", () => setMenu(false)));
  addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

  /* Copiar e-mail */
  const copyBtn = $("#copyEmail"), toast = $("#toast");
  copyBtn.addEventListener("click", async () => {
    const mail = copyBtn.dataset.email; let ok = true;
    try { await navigator.clipboard.writeText(mail); }
    catch (e) { const t = h("textarea", { readonly: "" }); t.value = mail; document.body.append(t); t.select(); try { ok = document.execCommand("copy"); } catch (_) { ok = false; } t.remove(); }
    toast.textContent = ok ? "E-mail copiado!" : "Não foi possível copiar. Selecione o e-mail manualmente.";
    toast.classList.add("show"); clearTimeout(toast._t); toast._t = setTimeout(() => toast.classList.remove("show"), 2200);
  });

  /* Progresso, voltar ao topo, glow */
  const bar = $("#progress"), topBtn = $("#toTop"), header = $(".navbar");
  let tick = false;
  addEventListener("scroll", () => {
    if (tick) return; tick = true;
    requestAnimationFrame(() => {
      const max = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
      topBtn.classList.toggle("show", scrollY > 600);
      header.classList.toggle("scrolled", scrollY > 10); tick = false;
    });
  }, { passive: true });
  topBtn.addEventListener("click", () => scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" }));
  const glow = $(".cursor-glow");
  if (!reduced && matchMedia("(pointer: fine)").matches)
    addEventListener("pointermove", e => { glow.style.transform = `translate(${e.clientX - 150}px,${e.clientY - 150}px)`; }, { passive: true });
  else glow.remove();

  /* Scrollspy e animações de entrada */
  const links = $$("nav a[href^='#']");
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  $$("main section[id]").forEach(s => spy.observe(s));
  const rev = "IntersectionObserver" in window && !reduced
    ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); rev.unobserve(e.target); } }), { threshold: .12 }) : null;
  function observeReveal() { $$(".reveal:not(.in)").forEach(el => rev ? rev.observe(el) : el.classList.add("in")); }

  $("#year").textContent = new Date().getFullYear();
  renderProjects("Todos");
  observeReveal();
})();
