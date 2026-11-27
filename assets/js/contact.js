import { profile } from "../data/profile.js";

const form = document.querySelector("#contactForm");
const status = document.querySelector("#formStatus");
const submit = form.querySelector(".submit-btn");

document.querySelectorAll(".copy-email").forEach((button) => button.addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(profile.email); button.textContent = "copied ✓"; window.showToast("copied to clipboard ✓"); }
  catch { window.showToast(profile.email); }
  setTimeout(() => button.textContent = "Copy", 1800);
}));

function validate() {
  const name = form.elements.name.value.trim();
  const email = form.elements.email.value.trim();
  const message = form.elements.message.value.trim();
  document.querySelector('[data-error="name"]').textContent = name ? "" : "error: name is required";
  document.querySelector('[data-error="email"]').textContent = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "" : "error: email format invalid";
  document.querySelector('[data-error="message"]').textContent = message.length >= 20 ? "" : "error: message must be at least 20 characters";
  return Boolean(name && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && message.length >= 20);
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!validate()) {
    status.style.color = "var(--red)";
    status.textContent = "✖ Please correct the highlighted fields.";
    return;
  }
  if (form.elements.company_site.value.trim()) {
    status.style.color = "var(--green-dim)";
    status.textContent = "✔ Message delivered. I'll reply within 24–48 hours.";
    form.reset();
    return;
  }
  const subject = form.elements.subject.value;
  const body = `${form.elements.message.value.trim()}\n\n— ${form.elements.name.value.trim()} (${form.elements.email.value.trim()})`;
  submit.disabled = true; submit.textContent = "[ ⠋ ] sending...";
  status.style.color = "var(--muted)";
  status.textContent = "Sending your message…";
  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({
        name: form.elements.name.value,
        email: form.elements.email.value,
        subject,
        message: form.elements.message.value,
        company_site: form.elements.company_site.value
      })
    });
    const data = await response.json();
    if (!response.ok || !data.success) throw new Error(data.error || "Mail failed");
    status.style.color = "var(--green-dim)"; status.textContent = "✔ Message delivered. I'll reply within 24–48 hours."; form.reset();
  } catch {
    status.style.color = "var(--red)";
    status.innerHTML = `✖ Couldn't send right now. <a href="mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}">Email me directly at ${profile.email}</a>`;
  } finally { submit.disabled = false; submit.textContent = "Send message ↵"; }
});
