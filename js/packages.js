const packages = document.querySelector(".packages");
const movers = [...packages.querySelectorAll(".step-group h3, .step")];
const targets = packages.querySelectorAll("[data-package]");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const slideDuration = 300;

function setActive(id) {
    for (const target of targets) {
        const active = target.dataset.package === id;
        target.classList.toggle("is-active", active);
        if (target.matches("button")) {
            target.setAttribute("aria-pressed", active);
        }
    }
}

// On narrow screens the chosen tour and its group move to the top, so headings and cards slide together.
function select(id) {
    const tops = movers.map((element) => element.getBoundingClientRect().top);
    setActive(id);

    if (reducedMotion.matches) {
        return;
    }

    const shifts = movers.map((element, index) => tops[index] - element.getBoundingClientRect().top);
    movers.forEach((element, index) => {
        if (shifts[index]) {
            element.animate(
                { transform: [`translateY(${shifts[index]}px)`, "none"] },
                { duration: slideDuration, easing: "ease" }
            );
        }
    });
}

packages.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-package]");
    if (button) {
        select(button.dataset.package);
    }
});
