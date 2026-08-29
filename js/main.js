const equipmentGrid = document.getElementById("equipment-grid");
const emptyState = document.getElementById("empty-state");
const searchInput = document.getElementById("equipment-search");
const filterButtons = document.querySelectorAll(".filter-btn");
const rulesGrid = document.getElementById("rules-grid");
const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");

let activeFilter = "all";

function renderEquipment() {
  const query = (searchInput.value || "").trim().toLowerCase();
  const items = EQUIPMENT.filter((item) => {
    const matchesFilter = activeFilter === "all" || item.category === activeFilter;
    const haystack = [item.name, item.note, item.primary, item.secondary, item.category]
      .join(" ")
      .toLowerCase();
    return matchesFilter && haystack.includes(query);
  });

  equipmentGrid.innerHTML = items
    .map(
      (item) => `
      <article class="card">
        <span class="tag">${item.category}</span>
        <h3>${item.name}</h3>
        ${item.note ? `<p class="note">${item.note}</p>` : ""}
        ${
          item.primary || item.secondary
            ? `<dl class="muscle">
                ${
                  item.primary
                    ? `<div><dt>Primary</dt><dd>${item.primary}</dd></div>`
                    : ""
                }
                ${
                  item.secondary
                    ? `<div><dt>Secondary</dt><dd>${item.secondary}</dd></div>`
                    : ""
                }
              </dl>`
            : ""
        }
      </article>
    `
    )
    .join("");

  emptyState.style.display = items.length ? "none" : "block";
}

function renderRules() {
  rulesGrid.innerHTML = RULES.map((rule) => {
    let body = rule.body;
    if (rule.highlight) {
      body = body.replace(
        rule.highlight,
        `<strong style="color:#e7c56a">${rule.highlight}</strong>`
      );
    }
    return `
      <article class="rule">
        <div class="rule-n">${rule.n}</div>
        <div>
          <h3>${rule.title}</h3>
          <p>${body}</p>
        </div>
      </article>
    `;
  }).join("");
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach((b) => b.classList.toggle("is-active", b === button));
    renderEquipment();
  });
});

searchInput.addEventListener("input", renderEquipment);

window.addEventListener("scroll", () => {
  header.classList.toggle("is-scrolled", window.scrollY > 24);
});

menuToggle.addEventListener("click", () => {
  const open = header.classList.toggle("menu-open");
  menuToggle.setAttribute("aria-expanded", String(open));
});

document.querySelectorAll(".nav a").forEach((link) => {
  link.addEventListener("click", () => header.classList.remove("menu-open"));
});

renderEquipment();
renderRules();
