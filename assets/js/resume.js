import { profile } from "../data/profile.js";
import { initNavigation } from "./navigation.js";
initNavigation();

const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (char) => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#039;" }[char]));
document.querySelector("#resumeDocument").innerHTML = `
  <h2>${profile.name}</h2><p class="role-line">${profile.role} | ${escapeHTML(profile.stackLine)}</p>
  <div class="resume-contact"><a href="tel:${profile.phone.replace(/[^+\d]/g,"")}">${profile.phone}</a><a href="mailto:${profile.email}">${profile.email}</a><a href="${profile.links.linkedin}" target="_blank" rel="noopener noreferrer">LinkedIn</a><a href="${profile.links.github}" target="_blank" rel="noopener noreferrer">GitHub</a></div>
  <section><h3>Summary</h3><p>${escapeHTML(profile.summary)}</p></section>
  <section><h3>Experience</h3>${profile.experience.map((role) => `<h4>${escapeHTML(role.title)} — ${escapeHTML(role.company)}</h4><p>${escapeHTML(role.place)} | ${escapeHTML(role.period)}</p><ul>${role.points.map((point) => `<li>${escapeHTML(point)}</li>`).join("")}</ul>`).join("")}</section>
  <section><h3>Technical Skills</h3>${Object.entries(profile.skills).map(([group, skills]) => `<p><strong>${escapeHTML(group)}:</strong> ${skills.map(escapeHTML).join(", ")}</p>`).join("")}</section>
  <section><h3>Projects</h3>${profile.projects.map((project) => `<h4>${escapeHTML(project.name)} — ${escapeHTML(project.tagline)}</h4><p>${project.stack.map(escapeHTML).join(", ")}</p><ul>${(project.highlights || []).map((point) => `<li>${escapeHTML(point)}</li>`).join("")}</ul>`).join("")}</section>
  <section><h3>Education</h3><p><strong>${escapeHTML(profile.education.degree)}</strong> — ${escapeHTML(profile.education.school)} (${escapeHTML(profile.education.period)}, CGPA ${escapeHTML(profile.education.cgpa)})</p><ul>${profile.education.achievements.map((item) => `<li>🏆 ${escapeHTML(item)}</li>`).join("")}</ul></section>`;
document.querySelector("#printResume").addEventListener("click", () => window.print());
document.querySelector("#copyEmail").addEventListener("click", async (event) => {
  await navigator.clipboard.writeText(profile.email).catch(() => {});
  event.currentTarget.textContent = "copied ✓";
  setTimeout(() => event.currentTarget.textContent = "Copy email", 1800);
});
