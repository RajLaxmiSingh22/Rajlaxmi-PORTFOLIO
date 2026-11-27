const typingArea = document.querySelector("#typingArea");
const tap = document.querySelector("#tapHack");
const maxPreviewLength = 1100;
const tokenPattern = /\/\/[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|\b(?:import|from|const|let|async|await|function|return|if|for|of|new|true|false)\b/g;
let code = "";
let position = 0;

fetch("assets/data/code.txt")
  .then((response) => {
    if (!response.ok) throw new Error("Unable to load code preview");
    return response.text();
  })
  .then((text) => {
    code = text;
    position = Math.min(340, code.length, maxPreviewLength);
    renderCode();
  })
  .catch((error) => {
    console.error(error);
    code = "// Express + PostgreSQL\nconst api = express();";
    position = code.length;
    renderCode();
  });

function escapeHTML(value) {
  return value.replace(/[&<>"']/g, (char) => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#039;" }[char]));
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
  if (position >= Math.min(code.length, maxPreviewLength)) {
    tap.disabled = true;
    tap.textContent = "Code preview complete";
  }
}

function appendChunk(size = 120) {
  if (position >= Math.min(code.length, maxPreviewLength)) return;
  position = Math.min(position + size, code.length, maxPreviewLength);
  renderCode();
  typingArea.scrollTop = typingArea.scrollHeight;
}

tap.addEventListener("click", () => appendChunk());

let altCount = 0;
let capsCount = 0;
document.addEventListener("keydown", (event) => {
  if (event.altKey) {
    altCount++;
    if (altCount === 3) { window.showToast("ACCESS GRANTED"); altCount = 0; }
  } else altCount = 0;
  if (event.key === "CapsLock") {
    capsCount++;
    if (capsCount === 3) { window.showToast("ACCESS DENIED"); capsCount = 0; }
  } else capsCount = 0;
});
