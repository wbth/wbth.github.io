document.getElementById("year").textContent = new Date().getFullYear();

function setupFilters(toolbar) {
  const buttons = toolbar.querySelectorAll(".filter-btn");
  const search = toolbar.querySelector("input");
  const status = document.getElementById("results");
  const items = document.querySelectorAll("[data-category]");
  const normalize = text => text.trim().replace(/\s+/g, " ").toLowerCase();
  let category = "all";

  function update() {
    const query = normalize(search?.value || "");
    let count = 0;
    for (const item of items) {
      const matches = category === "all" || item.dataset.category === category;
      item.hidden = !matches || (query !== "" && !normalize(item.textContent).includes(query));
      if (!item.hidden) count++;
    }
    status.textContent = count
      ? `Showing ${count} of ${items.length} results`
      : "No matches. Try another search or filter.";
  }

  for (const button of buttons) {
    button.addEventListener("click", () => {
      category = button.dataset.filter;
      for (const option of buttons) {
        option.setAttribute("aria-pressed", String(option === button));
      }
      update();
    });
  }
  search?.addEventListener("input", update);
  update();
  toolbar.hidden = false;
}

const toolbar = document.querySelector(".toolbar");
if (toolbar) setupFilters(toolbar);
