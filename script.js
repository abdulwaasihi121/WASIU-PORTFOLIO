// Contact details shown on the Contacts page.
const CONTACT = {
  email: "abdulwaasihi121@gmail.com",
  linkedin: "",
  phone: ["+234 817 141 4363", "+234 805 094 8621", "+234 708 620 0621"]
};

// Fade in on load
requestAnimationFrame(() => document.body.classList.add("ready"));
window.addEventListener("pageshow", (e) => { if (e.persisted) { document.body.classList.remove("leaving"); document.body.classList.add("ready"); } });

// Fade out before moving to another page of this site
document.addEventListener("click", (e) => {
  const a = e.target.closest("a[href]");
  if (!a || e.metaKey || e.ctrlKey || e.shiftKey || a.target === "_blank") return;
  const href = a.getAttribute("href");
  if (!/^[\w-]+\.html$/.test(href)) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  e.preventDefault();
  document.body.classList.add("leaving");
  setTimeout(() => { window.location.href = href; }, 260);
});

// Contact details
document.querySelectorAll("[data-contact]").forEach((el) => {
  const key = el.dataset.contact;
  const raw = CONTACT[key] || "";
  if (Array.isArray(raw)) {
    el.querySelector(".v").innerHTML = raw.map((n) => '<a class="tel" href="tel:' + n.replace(/\s+/g, "") + '">' + n + "</a>").join("");
    return;
  }
  const value = raw.trim();
  const v = el.querySelector(".v");
  if (!value) { v.innerHTML = '<span class="pending">To be added</span>'; if (el.tagName === "A") { el.removeAttribute("href"); } return; }
  v.textContent = value;
  if (el.tagName === "A") {
    if (key === "email") el.href = "mailto:" + value;
    else if (key === "phone") el.href = "tel:" + value.replace(/\s+/g, "");
    else el.href = value;
  }
});

// Message form: builds a copyable message (the page cannot send email itself)
const form = document.getElementById("msg-form");
if (form) {
  const result = document.getElementById("result");
  const out = document.getElementById("result-text");
  const copy = document.getElementById("copy-btn");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("f-name").value.trim();
    const email = document.getElementById("f-email").value.trim();
    const text = document.getElementById("f-message").value.trim();
    out.textContent = "From: " + name + " <" + email + ">\n\n" + text;
    result.classList.add("show");
    copy.textContent = "Copy message";
  });
  copy.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(out.textContent); copy.textContent = "Copied"; }
    catch (err) { copy.textContent = "Select the text above and copy it"; }
  });
}
