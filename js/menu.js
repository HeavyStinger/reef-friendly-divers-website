const toggle = document.querySelector(".menu-toggle");
const menu = document.querySelector(".site-menu");
const header = document.querySelector(".site-header");

function setOpen(open) {
    menu.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open);
}

toggle.addEventListener("click", () => {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
});

menu.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
        setOpen(false);
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        setOpen(false);
    }
});

function markScrolled() {
    header.classList.toggle("is-scrolled", window.scrollY > 0);
}

window.addEventListener("scroll", markScrolled, { passive: true });
markScrolled();
