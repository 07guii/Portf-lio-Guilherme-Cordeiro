/* =========================================================
   CONTEÚDO E COMPORTAMENTO DO PORTFÓLIO

   COMO EDITAR: tudo que muda com o tempo está no objeto CONFIG
   logo abaixo. Para adicionar algo, copie um item da lista
   e altere os textos. Ícones: https://devicon.dev (classe "devicon-...")
   e https://fontawesome.com/icons (classe "fa-solid fa-..." ou "fa-brands fa-...").
   ========================================================= */
const CONFIG = {

  // Frases que aparecem digitando no topo
  roles: ["Desenvolvimento de software", "Python, Java e Web", "Banco de dados", "Resolução de problemas"],

  // Pontos fortes (seção Sobre)
  traits: [
    { icon: "fa-solid fa-fire",        text: "Dedicação" },
    { icon: "fa-solid fa-bolt",        text: "Facilidade de aprendizado" },
    { icon: "fa-solid fa-comments",    text: "Comunicação" },
    { icon: "fa-solid fa-arrows-spin", text: "Capacidade de adaptação" }
  ],

  // Interesses (cartão de formação)
  interesses: ["Desenvolvimento de software", "Banco de dados", "Tecnologia"],

  // Tecnologias por categoria. Para adicionar: novo item em "items" ou nova categoria.
  skills: [
    { title: "Linguagens", icon: "fa-solid fa-terminal", items: [
      { name: "Python", icon: "devicon-python-plain colored" },
      { name: "Java",   icon: "devicon-java-plain colored" },
      { name: "C++",    icon: "devicon-cplusplus-plain colored" }
    ]},
    { title: "Desenvolvimento web", icon: "fa-solid fa-globe", items: [
      { name: "HTML",       icon: "devicon-html5-plain colored" },
      { name: "CSS",        icon: "devicon-css3-plain colored" },
      { name: "JavaScript", icon: "devicon-javascript-plain colored" }
    ]},
    { title: "Banco de dados", icon: "fa-solid fa-database", items: [
      { name: "MySQL",   icon: "devicon-mysql-plain colored" },
      { name: "MongoDB", icon: "devicon-mongodb-plain colored" }
    ]}
  ],

  // Cursos. Para adicionar um novo, copie um bloco { ... }
  cursos: [
    { title: "Introdução à Programação com Python", org: "SENAI", icon: "devicon-python-plain" },
    { title: "Ciência de Dados", org: "Cisco Networking Academy (NetAcad)", icon: "fa-solid fa-chart-line" }
  ],

  // Experiências profissionais (a mais recente primeiro)
  experiencias: [
    {
      cargo: "Assistente Administrativo",
      meta: "Jovem Aprendiz",   // Ex.: "Empresa X · 2024 - 2025"
      descricao: "Atuei em rotinas administrativas, apoiando a equipe com organização de documentos, atendimento e controle de informações.",
      habilidades: [
        { icon: "fa-solid fa-folder-tree",   text: "Organização" },
        { icon: "fa-solid fa-comments",      text: "Comunicação" },
        { icon: "fa-solid fa-shield-halved", text: "Responsabilidade" },
        { icon: "fa-solid fa-people-group",  text: "Trabalho em equipe" }
      ],
      impacto: "Organização, prazos e colaboração são a base de qualquer projeto de software. Essa experiência me ensinou a manter processos em ordem e a trabalhar bem com outras pessoas."
    }
  ],

  // Projetos: a seção aparece sozinha quando houver itens. Exemplo para copiar:
  // { title: "Nome do projeto", desc: "O que ele faz.", tags: ["Python", "MySQL"], link: "https://github.com/..." }
  projetos: [],

  // Objetivos profissionais
  objetivos: [
    { icon: "fa-solid fa-seedling",     title: "Crescer em TI",             text: "Evoluir profissionalmente na área de Tecnologia da Informação, com aprendizado contínuo." },
    { icon: "fa-solid fa-code",         title: "Aprimorar a programação",   text: "Aprofundar meus conhecimentos em programação e boas práticas de desenvolvimento." },
    { icon: "fa-solid fa-puzzle-piece", title: "Participar de projetos",    text: "Atuar em projetos de desenvolvimento de sistemas e resolução de problemas, em equipe." }
  ],

  // Contatos: TROQUE os valores "link" e "label" pelos seus dados reais
  contatos: [
    { name: "LinkedIn", icon: "fa-brands fa-linkedin-in", label: "Conectar no LinkedIn", link: "https://www.linkedin.com/in/SEU-USUARIO" },
    { name: "GitHub",   icon: "fa-brands fa-github",      label: "Ver meus códigos",     link: "https://github.com/SEU-USUARIO" },
    { name: "E-mail",   icon: "fa-solid fa-envelope",     label: "seuemail@exemplo.com", link: "mailto:seuemail@exemplo.com" },
    { name: "WhatsApp", icon: "fa-brands fa-whatsapp",    label: "Enviar mensagem",      link: "https://wa.me/5581900000000" } // formato: 55 + DDD + número
  ]
};

/* ---------------- Renderização do conteúdo ---------------- */
const $ = (id) => document.getElementById(id);
const render = (id, items, fn) => { $(id).innerHTML = items.map(fn).join(""); };

render("traits", CONFIG.traits, t => `<li class="reveal"><i class="${t.icon}"></i>${t.text}</li>`);
$("edu-chips").innerHTML = CONFIG.interesses.map(i => `<span>${i}</span>`).join("");

render("skills", CONFIG.skills, g => `
  <article class="skill-group reveal">
    <h3><i class="${g.icon}"></i>${g.title}</h3>
    <div class="tiles">${g.items.map(s => `<div class="tile"><i class="${s.icon}"></i>${s.name}</div>`).join("")}</div>
  </article>`);

render("courses", CONFIG.cursos, c => `
  <article class="course reveal">
    <div class="course-icon"><i class="${c.icon}"></i></div>
    <div><h3>${c.title}</h3><p>${c.org}</p></div>
  </article>`);

render("timeline", CONFIG.experiencias, e => `
  <article class="job reveal">
    <h3>${e.cargo}</h3>
    <p class="job-meta">${e.meta}</p>
    <p class="job-desc">${e.descricao}</p>
    <ul class="job-skills">${e.habilidades.map(h => `<li><i class="${h.icon}"></i>${h.text}</li>`).join("")}</ul>
    <div class="job-impact"><strong>Como isso me ajuda na tecnologia</strong>${e.impacto}</div>
  </article>`);

render("goals", CONFIG.objetivos, o => `
  <article class="goal reveal"><i class="${o.icon}"></i><div><h3>${o.title}</h3><p>${o.text}</p></div></article>`);

const socialLinks = CONFIG.contatos.map(c => `<a href="${c.link}" target="_blank" rel="noopener" aria-label="${c.name}"><i class="${c.icon}"></i></a>`).join("");
$("hero-socials").innerHTML = socialLinks;

render("contact", CONFIG.contatos, c => `
  <a class="contact-card reveal" href="${c.link}" target="_blank" rel="noopener">
    <i class="${c.icon}"></i><strong>${c.name}</strong><span>${c.label}</span>
  </a>`);

// Projetos: só aparecem se a lista não estiver vazia
if (CONFIG.projetos.length) {
  document.querySelectorAll('#projetos, a[href="#projetos"]').forEach(el => el.hidden = false);
  render("projects", CONFIG.projetos, p => `
    <article class="project reveal">
      <h3>${p.title}</h3><p>${p.desc}</p>
      <div class="chips">${p.tags.map(t => `<span>${t}</span>`).join("")}</div>
      ${p.link ? `<a href="${p.link}" target="_blank" rel="noopener">Ver projeto <i class="fa-solid fa-arrow-up-right-from-square"></i></a>` : ""}
    </article>`);
}

$("year").textContent = new Date().getFullYear();

/* ---------------- Efeito de digitação ---------------- */
(function typewriter() {
  const el = $("typed");
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) { el.textContent = CONFIG.roles[0]; return; }
  let r = 0, i = 0, deleting = false;
  (function tick() {
    const word = CONFIG.roles[r];
    el.textContent = word.slice(0, i);
    if (!deleting && i === word.length) { deleting = true; return setTimeout(tick, 1600); }
    if (deleting && i === 0) { deleting = false; r = (r + 1) % CONFIG.roles.length; }
    i += deleting ? -1 : 1;
    setTimeout(tick, deleting ? 35 : 75);
  })();
})();

/* ---------------- Animação ao rolar a página ---------------- */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visible"); revealObserver.unobserve(e.target); } });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

/* ---------------- Menu: destaque da seção atual e versão mobile ---------------- */
const menu = $("menu"), burger = $("burger");
burger.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  burger.setAttribute("aria-expanded", open);
});
menu.addEventListener("click", (e) => { if (e.target.tagName === "A") { menu.classList.remove("open"); burger.setAttribute("aria-expanded", false); } });

const links = [...menu.querySelectorAll("a")];
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("main section[id]").forEach(s => sectionObserver.observe(s));
