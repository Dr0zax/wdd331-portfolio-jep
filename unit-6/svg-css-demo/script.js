const scene = document.querySelector("#scene-wrap");
const status = document.querySelector("#palette-status");
const paletteButtons = document.querySelectorAll("[data-set-palette]");

const paletteNames = {
    coast: "Coast",
    alpine: "Alpine",
    dusk: "Dusk",
};

paletteButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const palette = button.dataset.setPalette;
        scene.dataset.palette = palette;

        paletteButtons.forEach((option) => {
            option.setAttribute(
                "aria-pressed",
                String(option === button),
            );
        });

        status.textContent = `${paletteNames[palette]} palette selected. Hover over a mountain or the sun.`;
    });
});
