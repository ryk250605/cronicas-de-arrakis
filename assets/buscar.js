const tools = document.querySelector("#archive-tools");
const query = document.querySelector("#archive-query");
const count = document.querySelector("#archive-count");

function normalize(text) {
  return text.normalize("NFD").replace(/\p{M}/gu, "").toLocaleLowerCase("es");
}

const groups = [...document.querySelectorAll(".directory-group")].map(section => {
  const heading = section.querySelector("h2").textContent;
  const entries = [...section.querySelectorAll("li")].map(item => ({
    item,
    text: normalize(`${item.textContent} ${heading}`),
  }));
  return { section, entries };
});

function filterArchive() {
  const terms = normalize(query.value.trim()).split(/\s+/u);
  let total = 0;
  for (const { section, entries } of groups) {
    let visible = 0;
    for (const { item, text } of entries) {
      const matches = terms.every(term => text.includes(term));
      item.hidden = !matches;
      visible += Number(matches);
    }
    section.hidden = visible === 0;
    total += visible;
  }
  count.textContent = total === 0 ? "No hay coincidencias." : `${total} ${total === 1 ? "resultado" : "resultados"}`;
}

query.value = new URLSearchParams(location.search).get("q") ?? "";
tools.hidden = false;
query.addEventListener("input", filterArchive);
filterArchive();
