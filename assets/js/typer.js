const typingArea = document.querySelector("#typingArea");
const tap = document.querySelector("#tapHack");
const heroReveal = document.querySelector("#heroReveal");
const asciiName = document.querySelector("#asciiName");
const tagline = document.querySelector("#revealTagline");
const palette = document.querySelector("#palette");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const taglineText = "> Backend Software Engineer — I build APIs that don't break at 2 AM.";
const tokenPattern = /\/\/[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|\b(?:import|from|const|let|async|await|function|return|if|for|of|new|true|false)\b/g;
const modifierKeys = new Set(["Alt", "Control", "Meta", "Shift", "CapsLock"]);
let code = "";
let position = 0;
let idleTimer;
let autoTypeTimer;
let taglineTimer;
let revealed = false;
let altCount = 0;
let capsCount = 0;

function escapeHTML(value) {
  return value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[char]));
}

function highlight(value) {
  let html = "";
  let lastIndex = 0;
  for (const match of value.matchAll(tokenPattern)) {
    const token = match[0];
    const index = match.index;
    const className = token.startsWith("//") ? "code-comment" : /^["'`]/.test(token) ? "code-string" : "code-keyword";
    html += escapeHTML(value.slice(lastIndex, index));
    html += `<span class="${className}">${escapeHTML(token)}</span>`;
    lastIndex = index + token.length;
  }
  return html + escapeHTML(value.slice(lastIndex));
}

function renderCode() {
  typingArea.innerHTML = highlight(code.slice(0, position));
  typingArea.scrollTop = typingArea.scrollHeight;
}

function stopAutoTyping() {
  clearTimeout(idleTimer);
  clearInterval(autoTypeTimer);
  autoTypeTimer = undefined;
}

function scheduleAutoTyping() {
  clearTimeout(idleTimer);
  idleTimer = setTimeout(() => {
    if (!revealed) autoTypeTimer = setInterval(() => appendChunk(4), 100);
  }, 2000);
}

function typeTagline() {
  if (reducedMotion) {
    tagline.textContent = taglineText;
    return;
  }
  let index = 0;
  tagline.textContent = "";
  taglineTimer = setInterval(() => {
    tagline.textContent = taglineText.slice(0, ++index);
    if (index >= taglineText.length) clearInterval(taglineTimer);
  }, 25);
}

function revealFinalState() {
  if (revealed) return;
  revealed = true;
  stopAutoTyping();
  tap.disabled = true;
  typingArea.classList.toggle("glitch", !reducedMotion);

  const reveal = () => {
    typingArea.hidden = true;
    tap.hidden = true;
    heroReveal.hidden = false;
    heroReveal.classList.add("visible");
    typeTagline();

    const mobile = matchMedia("(max-width: 639px)").matches;
    const artPath = mobile ? "assets/data/ascii-name-mobile.txt" : "assets/data/ascii-name.txt";
    fetch(artPath)
      .then((response) => {
        if (!response.ok) throw new Error(`Unable to load ${artPath}`);
        return response.text();
      })
      .then((art) => { asciiName.textContent = art; })
      .catch((error) => {
        console.error(error);
        asciiName.textContent = "RAJLAXMI SINGH";
      });
  };

  if (reducedMotion) reveal();
  else setTimeout(reveal, 350);
}

function appendChunk(size) {
  if (revealed || !code) return;
  position = Math.min(position + size, code.length);
  renderCode();
  if (position >= 600 || position >= code.length) revealFinalState();
}

tap.addEventListener("click", () => {
  stopAutoTyping();
  appendChunk(30 + Math.floor(Math.random() * 11));
  if (!revealed) scheduleAutoTyping();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Alt") {
    altCount = (altCount + 1) % 3;
    if (altCount === 0) window.showToast?.("ACCESS GRANTED");
  } else if (!event.altKey) altCount = 0;

  if (event.key === "CapsLock") {
    capsCount = (capsCount + 1) % 3;
    if (capsCount === 0) window.showToast?.("ACCESS DENIED");
  }

  const target = event.target;
  const inFormControl = target instanceof Element && target.closest("input, textarea, select, [contenteditable='true']");
  const paletteOpen = palette && !palette.hidden;
  if (
    event.isComposing ||
    event.ctrlKey ||
    event.metaKey ||
    event.altKey ||
    modifierKeys.has(event.key) ||
    event.key === "Tab" ||
    event.key === "Escape" ||
    event.key === "/" ||
    inFormControl ||
    paletteOpen
  ) return;

  stopAutoTyping();
  appendChunk(3 + Math.floor(Math.random() * 3));
  if (!revealed) scheduleAutoTyping();
});

if (reducedMotion) revealFinalState();

fetch("assets/data/code.txt")
  .then((response) => {
    if (!response.ok) throw new Error("Unable to load code preview");
    return response.text();
  })
  .then((text) => {
    code = text;
    if (!revealed) {
      position = 0;
      renderCode();
      scheduleAutoTyping();
    }
  })
  .catch((error) => {
    console.error(error);
    code = "// Express + PostgreSQL\nconst api = express();";
    if (!revealed) {
      position = 0;
      renderCode();
      scheduleAutoTyping();
    }
  });
