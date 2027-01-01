const root = document.documentElement;
const theme = document.querySelector<HTMLButtonElement>(".theme")!;
theme.setAttribute("aria-pressed", String(root.dataset.theme === "dark"));
theme.addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  theme.setAttribute("aria-pressed", String(next === "dark"));
  try { localStorage.setItem("theme", next); } catch {}
});

const header = document.querySelector("header")!;
const menu = document.querySelector<HTMLButtonElement>(".nav-toggle")!;
const nav = document.querySelector("nav")!;
function showMenu(open: boolean) {
  menu.setAttribute("aria-expanded", String(open));
  nav.classList.toggle("open", open);
  if (open) nav.querySelector("a")?.focus();
}
menu.addEventListener("click", () => showMenu(!nav.classList.contains("open")));
nav.addEventListener("click", () => showMenu(false));
document.addEventListener("click", e => {
  if (!menu.contains(e.target as Node)) showMenu(false);
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && nav.classList.contains("open")) {
    showMenu(false);
    menu.focus();
  }
});

const links = Array.from(nav.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'));
const sections = links.map(link => document.querySelector<HTMLElement>(link.hash)!);
let current = links.findIndex(link => link.hasAttribute("aria-current"));
function highlightSection() {
  const threshold = header.offsetHeight + 65;
  let index = sections.findLastIndex(el => el.getBoundingClientRect().top <= threshold);
  if (window.innerHeight + window.scrollY >= root.scrollHeight - 2) index = links.length - 1;
  if (current === index) return;
  links[current]?.removeAttribute("aria-current");
  links[index]?.setAttribute("aria-current", "location");
  current = index;
}
if (sections.length) {
  window.addEventListener("scroll", highlightSection, { passive: true });
  window.addEventListener("resize", highlightSection);
  highlightSection();
}

for (const button of document.querySelectorAll<HTMLButtonElement>("[data-open]")) {
  const dialog = document.getElementById(button.dataset.open!) as HTMLDialogElement;
  button.addEventListener("click", () => {
    const email = dialog.querySelector<HTMLAnchorElement>("[data-address]");
    if (email) {
      const address = ["uehara", "masatoshi", 136, "@", "gmail.com"].join("");
      email.textContent = address;
      email.href = "mailto:" + address;
    }
    dialog.showModal();
    dialog.scrollTop = 0;
  });
  dialog.querySelector("[data-dismiss]")!.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });
}

for (const gallery of document.querySelectorAll<HTMLElement>(".gallery")) {
  const figures = Array.from(gallery.querySelectorAll("figure"));
  let active = 0;
  const change = (step: number) => {
    figures[active].hidden = true;
    active = (active + step + figures.length) % figures.length;
    figures[active].hidden = false;
    gallery.querySelector(".gallery-nav span")!.textContent = (active + 1) + " / " + figures.length;
  };
  if (figures.length < 2) continue;
  gallery.querySelectorAll<HTMLButtonElement>("[data-step]").forEach(button => {
    button.addEventListener("click", () => change(Number(button.dataset.step)));
  });
  gallery.closest("dialog")!.addEventListener("keydown", event => {
    if (event.key === "ArrowLeft") change(-1);
    if (event.key === "ArrowRight") change(1);
  });
}

for (const copy of document.querySelectorAll<HTMLButtonElement>("[data-copy]")) {
  const label = copy.querySelector("span")!;
  const original = label.textContent;
  const content = copy.closest("dialog")!.querySelector("[data-address]")!;
  let timeout: number;
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(content.textContent ?? "");
      label.textContent = "Copied";
    } catch {
      const selection = window.getSelection();
      selection?.selectAllChildren(content);
      label.textContent = "Text selected · copy manually";
    }
    window.clearTimeout(timeout);
    timeout = window.setTimeout(() => { label.textContent = original; }, 2200);
  });
}
