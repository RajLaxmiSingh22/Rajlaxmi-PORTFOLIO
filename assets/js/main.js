import { profile } from "../data/profile.js";

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (char) => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#039;" }[char]));

$$("[data-github]").forEach((link) => link.href = profile.links.github);
$$("[data-linkedin]").forEach((link) => link.href = profile.links.linkedin);

const about = $("#aboutContent");
about.innerHTML = `
  <div class="about-grid reveal">
    <div class="about-copy">
      <h3>Hi, I'm Rajlaxmi 👋</h3>
      <p>I'm a backend engineer who likes the parts of a system nobody sees until they break: authentication, payments, caching and background jobs.</p>
      <p>During my internship at Shivaay (7xGrowth) I built production Node.js modules, added a Redis cache that cut database load by 25%, and replaced polling with WebSockets for real-time updates under 100 ms. My capstone, <strong>FitConsole</strong>, is a full gym-management platform with idempotent Cashfree payments, signed webhooks and AI-drafted diet plans.</p>
      <p>Before that I trained 50+ students in the MERN stack. Teaching made me care about clean, readable code that the next developer can understand.</p>
    </div>
    <aside class="quick-facts">
      <div><span>location</span><strong>Chandigarh, India</strong></div>
      <div><span>focus</span><strong>Backend · APIs · System Design</strong></div>
      <div><span>education</span><strong>BCA, 8.5 CGPA</strong></div>
      <div><span>status</span><strong>● open to work</strong></div>
    </aside>
    <div class="metrics">${profile.stats.map((stat) => `<div class="metric"><strong data-count="${escapeHTML(stat.value)}">${escapeHTML(stat.value)}</strong><span>${escapeHTML(stat.label)}</span></div>`).join("")}</div>
  </div>`;

$("#experienceTimeline").innerHTML = `<div class="timeline reveal">${profile.experience.map((role, index) => `
  <article class="timeline-item">
    <div class="commit-line">${index === 0 ? "a3f9c1e" : "7be20d4"} · ${escapeHTML(role.period)}</div>
    <h3>${escapeHTML(role.title)}</h3>
    <p class="role-meta">${escapeHTML(role.company)} · ${escapeHTML(role.place)}</p>
    <ul>${role.points.map((point) => `<li>${escapeHTML(point)}</li>`).join("")}</ul>
    <div class="tags">${role.tags.map((tag) => `<span class="tag">${escapeHTML(tag)}</span>`).join("")}</div>
  </article>`).join("")}</div>`;

const featured = profile.projects.find((project) => project.featured);
$("#projectsGrid").innerHTML = `<article class="projects-featured reveal">
  <div class="feature-body">
    <p class="commit-line">${escapeHTML(featured.year)} · featured</p><h3>${escapeHTML(featured.name)}</h3><p><strong>Problem:</strong> ${escapeHTML(featured.problem)}</p>
    <ul>${featured.highlights.slice(0, 4).map((item) => `<li>${escapeHTML(item)}</li>`).join("")}</ul>
    <div class="tags">${featured.stack.map((tag) => `<span class="tag">${escapeHTML(tag)}</span>`).join("")}</div>
    <div class="project-actions"><a class="btn btn-primary" href="${featured.live}" target="_blank" rel="noopener noreferrer">Live Demo ↗</a>${featured.repo.startsWith("http") ? `<a class="btn btn-secondary" href="${featured.repo}" target="_blank" rel="noopener noreferrer">Source &lt;/&gt;</a>` : ""}</div>
  </div>
  <div class="architecture" aria-label="FitConsole architecture">
<pre>┌──────────┐   HTTPS    ┌──────────────┐
│ React 19 │ ─────────▶ │  Express API │
└──────────┘            │ RBAC · CSRF  │
                        └──────┬───────┘
                               │ Sequelize
                               ▼
                        ┌────────────┐
                        │ PostgreSQL │
                        └────────────┘
Cashfree ── signed webhook ──▶ reconcile job
Gemini ── draft ──▶ trainer ──▶ client</pre>
  </div>
</article>
<div class="projects-grid">${profile.projects.filter((project) => !project.featured).map((project) => `<article class="project-card reveal">
  <p class="commit-line">project</p><h3>${escapeHTML(project.name)}</h3><p>${escapeHTML(project.tagline)}</p>
  ${project.highlights ? `<ul>${project.highlights.map((item) => `<li>${escapeHTML(item)}</li>`).join("")}</ul>` : ""}
  <div class="tags">${project.stack.map((tag) => `<span class="tag">${escapeHTML(tag)}</span>`).join("")}</div>
  ${project.repo.startsWith("http") ? `<p><a href="${project.repo}" target="_blank" rel="noopener noreferrer">Source &lt;/&gt; ↗</a></p>` : ""}
</article>`).join("")}</div>`;

const revealObserver = new IntersectionObserver((entries) => entries.forEach((entry) => {
  if (entry.isIntersecting) { entry.target.classList.add("visible"); revealObserver.unobserve(entry.target); }
}), { threshold: 0.12 });

function renderSkills() {
  const target = $("#skillsContent");
  const entries = Object.entries(profile.skills);
  target.innerHTML = `<div class="skills-grid reveal" aria-label="Technical skills">${entries.map(([group, skills]) => `<section class="skill-group"><h3>${escapeHTML(group)}<span>${skills.length} skills</span></h3><div class="skill-items">${skills.map((skill) => `<span class="skill-chip">${escapeHTML(skill)}</span>`).join("")}</div></section>`).join("")}</div>`;
  const rendered = $(".reveal", target);
  if (rendered) revealObserver.observe(rendered);
}
renderSkills();

$("#educationContent").innerHTML = `<div class="education-card reveal"><p class="commit-line">${escapeHTML(profile.education.period)}</p><h3>${escapeHTML(profile.education.degree)}</h3><p>${escapeHTML(profile.education.school)} · CGPA ${escapeHTML(profile.education.cgpa)}</p><div class="achievements">${profile.education.achievements.map((item) => `<div>🏆 ${escapeHTML(item)}</div>`).join("")}</div></div>`;

$$(".reveal").forEach((element) => revealObserver.observe(element));

const sections = $$("main section[id]");
const navLinks = $$(".nav-links a[href^='#']");
const activeObserver = new IntersectionObserver((entries) => entries.forEach((entry) => {
  if (entry.isIntersecting) navLinks.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
}), { rootMargin: "-30% 0px -60%", threshold: 0 });
sections.forEach((section) => activeObserver.observe(section));

const menuToggle = $(".menu-toggle");
const navMenu = $(".nav-links");
function closeMenu() { navMenu.classList.remove("open"); menuToggle.setAttribute("aria-expanded", "false"); }
menuToggle.addEventListener("click", () => {
  const open = navMenu.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  if (open) $("a", navMenu)?.focus();
});
navMenu.addEventListener("keydown", (event) => {
  if (event.key === "Escape") { closeMenu(); menuToggle.focus(); }
  if (event.key === "Tab") {
    const items = $$("a,button", navMenu);
    if (event.shiftKey && document.activeElement === items[0]) { event.preventDefault(); items.at(-1).focus(); }
    else if (!event.shiftKey && document.activeElement === items.at(-1)) { event.preventEvent?.(); event.preventDefault(); items[0].focus(); }
  }
});
$$(".nav-links a").forEach((link) => link.addEventListener("click", closeMenu));

function applyTheme(theme) {
  document.body.classList.toggle("light", theme === "light");
  try { localStorage.setItem("theme", theme); } catch {}
  const toggle = $(".theme-toggle");
  if (toggle) {
    const targetTheme = theme === "light" ? "dark" : "light";
    toggle.textContent = theme === "light" ? "☾" : "☀";
    toggle.setAttribute("aria-label", `Switch to ${targetTheme} theme`);
    toggle.title = `Switch to ${targetTheme} theme`;
  }
}
let savedTheme = "dark";
try { savedTheme = localStorage.getItem("theme") || (matchMedia("(prefers-color-scheme:light)").matches ? "light" : "dark"); } catch {}
applyTheme(savedTheme);
$(".theme-toggle").addEventListener("click", () => {
  const next = document.body.classList.contains("light") ? "dark" : "light";
  applyTheme(next); showToast(`theme set to ${next}`);
});

window.showToast = function showToast(message) {
  const toast = $("#toast"); toast.textContent = message; toast.classList.add("visible");
  clearTimeout(window.toastTimer); window.toastTimer = setTimeout(() => toast.classList.remove("visible"), 2200);
};

const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!reducedMotion) {
  const boot = $("#boot");
  let bootTimer;
  try {
    if (!sessionStorage.getItem("bootPlayed")) {
      boot.classList.add("active");
      const lines = ["rajlaxmi.dev v1.0.0 — booting…","[ OK ] Mounting /home/rajlaxmi","[ OK ] Loading modules: node, express, postgres, redis, socket.io","[ OK ] Warming cache ........................ 25% less DB load","[ OK ] Verifying webhook signatures ........ valid","[ OK ] Establishing secure connection ....... TLS 1.3","[ OK ] Access granted."];
      let index = 0;
      const output = $(".boot-output");
      bootTimer = setInterval(() => { output.textContent += (index ? "\n" : "") + lines[index++]; if (index === lines.length) { clearInterval(bootTimer); setTimeout(skipBoot, 700); } }, 180);
      try { sessionStorage.setItem("bootPlayed", "true"); } catch {}
    }
  } catch {}
  function skipBoot() { boot.classList.remove("active"); clearInterval(bootTimer); }
  $("#skipBoot").addEventListener("click", skipBoot);
  document.addEventListener("keydown", (event) => { if (boot.classList.contains("active") && (event.key === "Enter" || event.key === "Escape")) skipBoot(); }, { once:true });
}

if (!reducedMotion) {
  const canvas = $("#matrix");
  if (canvas) {
    const context = canvas.getContext("2d");
    let columns = [];
    let animationFrame;
    let visible = true;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
      columns = Array(Math.ceil(canvas.width / 18)).fill(1);
    };
    const draw = () => {
      if (visible && !document.hidden) {
        context.fillStyle = "rgba(10,14,10,.12)";
        context.fillRect(0, 0, canvas.width, canvas.height);
        context.fillStyle = "#00ff66";
        context.font = "14px JetBrains Mono, monospace";
        columns.forEach((value, index) => {
          const char = String.fromCharCode(0x30 + Math.random() * 80);
          context.fillText(char, index * 18, value * 18);
          columns[index] = value * 18 > canvas.height && Math.random() > .975 ? 0 : value + 1;
        });
      }
      animationFrame = requestAnimationFrame(draw);
    };
    resize();
    draw();
    new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }).observe(canvas);
    addEventListener("resize", resize);
  }
}
