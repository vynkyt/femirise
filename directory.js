(() => {
  const setup = (root) => {
    const grid = root.querySelector("[data-directory-grid]");
    if (!grid) return;
    const search = root.querySelector("[data-directory-search]");
    const sort = root.querySelector("[data-directory-sort]");
    const filters = Array.from(root.querySelectorAll("[data-directory-filter]"));
    const count = root.querySelector("[data-directory-count]");
    const empty = root.querySelector("[data-directory-empty]");
    const clearButtons = Array.from(root.querySelectorAll("[data-directory-clear]"));
    const cards = Array.from(grid.querySelectorAll(".directory-card"));
    const noun = root.dataset.directoryNoun || "result";
    const plural = root.dataset.directoryPlural || noun + "s";
    const sortDefault = sort ? (sort.dataset.default || sort.options[0]?.value || "") : "";

    const apply = () => {
      const query = String(search?.value || "").trim().toLowerCase();
      cards.forEach((card) => {
        const haystack = [card.dataset.title, card.dataset.tags, card.textContent].join(" ").toLowerCase();
        const matchesSearch = !query || haystack.includes(query);
        const matchesFilters = filters.every((select) => {
          const value = select.value;
          return value === "all" || card.dataset[select.dataset.directoryFilter] === value;
        });
        card.hidden = !(matchesSearch && matchesFilters);
      });

      const ordered = cards.slice().sort((a, b) => {
        const aOrder = Number(a.dataset.order || 0);
        const bOrder = Number(b.dataset.order || 0);
        const aTitle = a.dataset.title || "";
        const bTitle = b.dataset.title || "";
        if (!sort || sort.value === "soonest") return aOrder - bOrder || aTitle.localeCompare(bTitle);
        if (sort.value === "latest") return bOrder - aOrder || aTitle.localeCompare(bTitle);
        return aTitle.localeCompare(bTitle);
      });
      ordered.forEach((card) => grid.appendChild(card));

      const visible = cards.filter((card) => !card.hidden).length;
      if (count) count.textContent = visible + " " + (visible === 1 ? noun : plural);
      if (empty) empty.hidden = visible > 0;
      filters.forEach((select) => select.closest(".filter-pill")?.classList.toggle("active", select.value !== "all"));
      const isFiltered = Boolean(query) || filters.some((select) => select.value !== "all") || (sort && sort.value !== sortDefault);
      clearButtons.forEach((button) => {
        button.hidden = !isFiltered;
      });
    };

    const clear = () => {
      if (search) search.value = "";
      filters.forEach((select) => {
        select.value = "all";
      });
      if (sort) sort.value = sortDefault;
      apply();
      if (search) search.focus();
    };

    search?.addEventListener("input", apply);
    sort?.addEventListener("change", apply);
    filters.forEach((select) => select.addEventListener("change", apply));
    clearButtons.forEach((button) => button.addEventListener("click", clear));
    apply();
  };

  document.querySelectorAll("[data-directory]").forEach(setup);
})();
