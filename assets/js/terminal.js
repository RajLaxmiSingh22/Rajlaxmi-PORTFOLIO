const palette = document.querySelector("#palette");
const input = document.querySelector("#paletteInput");
const output = document.querySelector(".palette-output");
const profileEmail = "rajlaxmi.rm2@gmail.com";
let history = []; let historyIndex = 0;
const commands = ["help","whoami","experience","projects","skills","resume","contact","email","github","linkedin","clear","theme","sudo hire-rajlaxmi","rm -rf /"];

function openPalette() { palette.hidden = false; input.focus(); if (!output.textContent) output.textContent = "Type 'help' to see available commands."; }
function closePalette() { palette.hidden = true; document.querySelector("#paletteButton").focus(); }
document.querySelector("#paletteButton").addEventListener("click", openPalette);
palette.addEventListener("click", (event) => { if (event.target === palette) closePalette(); });
document.addEventListener("keydown", (event) => {
  if (event.key === "/" && !event.target.matches("input,textarea,select")) { event.preventDefault(); openPalette(); }
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") { event.preventDefault(); openPalette(); }
  if (event.key === "Escape" && !palette.hidden) closePalette();
});
async function copyEmail() {
  try { await navigator.clipboard.writeText(profileEmail); return `copied ${profileEmail} ✓`; } catch { return `copy unavailable: ${profileEmail}`; }
}
function scrollTo(id) { closePalette(); document.querySelector(id)?.scrollIntoView({ behavior: "smooth" }); }
async function run(command) {
  const cmd = command.trim();
  if (!cmd) return;
  history.push(cmd); historyIndex = history.length;
  let response = "";
  if (cmd === "help") response = "Available commands:\nhelp · whoami · experience · projects · skills · resume · contact\nemail · github · linkedin · clear · theme · sudo hire-rajlaxmi";
  else if (cmd === "whoami") response = "Rajlaxmi Singh — Backend Software Engineer, Chandigarh";
  else if (cmd === "experience") { scrollTo("#experience"); response = "→ jumping to git log..."; }
  else if (cmd === "projects") { scrollTo("#projects"); response = "→ jumping to projects..."; }
  else if (cmd === "skills") response = "rajlaxmi@1.0.0\n├── backend: node.js, express.js, socket.io\n├── databases: postgresql, mongodb, redis\n└── tools: git, postman, vercel";
  else if (cmd === "resume") window.open("resume.html", "_blank", "noopener");
  else if (cmd === "contact") scrollTo("#contact");
  else if (cmd === "email") response = await copyEmail();
  else if (cmd === "github") window.open(document.querySelector("[data-github]").href, "_blank", "noopener");
  else if (cmd === "linkedin") window.open(document.querySelector("[data-linkedin]").href, "_blank", "noopener");
  else if (cmd === "clear") { output.textContent = ""; input.value = ""; return; }
  else if (cmd === "theme") { document.querySelector(".theme-toggle").click(); response = `theme set to ${document.body.classList.contains("light") ? "light" : "dark"}`; }
  else if (cmd === "sudo hire-rajlaxmi") { output.textContent += "\n[sudo] password for recruiter: ******\nPermission granted ✅ Opening contact form…"; scrollTo("#contact"); input.value = ""; return; }
  else if (cmd === "rm -rf /") response = "Nice try. 😄 This portfolio has backups.";
  else response = `command not found: ${cmd}. Type 'help'.`;
  output.textContent += `\nrajlaxmi@portfolio:~$ ${cmd}\n${response}`;
  input.value = "";
  output.scrollTop = output.scrollHeight;
}
input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") run(input.value);
  if (event.key === "ArrowUp") { historyIndex = Math.max(0, historyIndex - 1); input.value = history[historyIndex] || ""; }
  if (event.key === "ArrowDown") { historyIndex = Math.min(history.length, historyIndex + 1); input.value = history[historyIndex] || ""; }
  if (event.key === "Tab") {
    event.preventDefault();
    const matches = commands.filter((cmd) => cmd.startsWith(input.value.trim()));
    if (matches.length === 1) input.value = matches[0];
  }
});
