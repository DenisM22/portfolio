const header = document.querySelector(".site-header");

function syncHeaderHeight() {
  document.documentElement.style.setProperty("--header", `${header.offsetHeight}px`);
}

syncHeaderHeight();
window.addEventListener("resize", syncHeaderHeight);

const menuToggle = document.querySelector(".menu-toggle");

function setMenuOpen(open) {
  header.classList.toggle("menu-open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.querySelector(".menu-label").textContent = open ? "Close menu" : "Menu";
}

menuToggle.addEventListener("click", () => {
  setMenuOpen(!header.classList.contains("menu-open"));
});

document.querySelectorAll("[data-open]").forEach((button) => {
  button.addEventListener("click", () => {
    const target = document.getElementById(button.dataset.open);
    if (!target) return;
    setMenuOpen(false);
    target.open = true;
    const top = target.getBoundingClientRect().top + window.scrollY - header.offsetHeight - 8;
    window.scrollTo({ top, behavior: "smooth" });
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenuOpen(false);
});

const dialog = document.querySelector("#lightbox");
const preview = dialog.querySelector("img");
const caption = dialog.querySelector("p");

document.querySelectorAll(".frame").forEach((frame) => {
  const image = frame.querySelector("img");
  frame.setAttribute("aria-label", frame.dataset.caption || image.alt);
  frame.addEventListener("click", () => {
    const image = frame.querySelector("img");
    preview.src = image.currentSrc || image.src;
    preview.alt = image.alt;
    caption.textContent = frame.dataset.caption || image.alt;
    dialog.showModal();
  });
});

dialog.querySelector(".close-lightbox").addEventListener("click", () => dialog.close());

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

dialog.addEventListener("close", () => {
  preview.removeAttribute("src");
});
