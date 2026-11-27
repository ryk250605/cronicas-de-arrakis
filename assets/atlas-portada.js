const worlds = {
  arrakis: "El planeta desierto y la fuente de la especia.",
  caladan: "El mundo oceánico vinculado a la Casa Atreides.",
  "giedi-prime": "El mundo industrial de la Casa Harkonnen.",
  kaitain: "La sede de la corte imperial de la Casa Corrino.",
};

const selector = document.querySelector("#atlas-selector");
const image = document.querySelector("#atlas-image");
const title = document.querySelector("#atlas-world");
const description = document.querySelector("#atlas-description");
const link = document.querySelector("#atlas-link");
const status = document.querySelector("#atlas-status");

selector.addEventListener("click", event => {
  const button = event.target.closest("button[data-world]");
  if (!button || button.getAttribute("aria-pressed") === "true") return;

  const world = button.dataset.world;
  const name = button.textContent;
  for (const option of selector.querySelectorAll("button")) {
    option.setAttribute("aria-pressed", String(option === button));
  }
  image.parentElement.dataset.world = world;
  image.src = `planeta_${world}_limpio.webp`;
  title.textContent = name;
  description.textContent = worlds[world];
  link.href = `planeta.html?id=${world}`;
  status.textContent = `${name}. ${worlds[world]}`;
});

selector.hidden = false;
