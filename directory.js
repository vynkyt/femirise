(() => {
  const setup = (root) => {
    const grid = root.querySelector("[data-directory-grid]");
    if (!grid) return;
    const search = root.querySelector("[data-directory-search]");
    const count = root.querySelector("[data-directory-count]");
    const empty = root.querySelector("[data-directory-empty]");
    const clearButtons = Array.from(root.querySelectorAll("[data-directory-clear]"));
    const cards = Array.from(grid.querySelectorAll(".directory-card"));
    const noun = root.dataset.directoryNoun || "result";
    const plural = root.dataset.directoryPlural || noun + "s";
    const pills = Array.from(root.querySelectorAll("[data-filter]"));
    const sortPill = pills.find((pill) => pill.dataset.filterKey === "sort") || null;
    const filterPills = pills.filter((pill) => pill !== sortPill);
    const sortDefault = sortPill
      ? sortPill.dataset.filterDefault || sortPill.querySelector("input:checked")?.value || ""
      : "";
    let openPill = null;

    const isMultiple = (pill) => pill.hasAttribute("data-filter-multiple");
    const inputsIn = (pill) => Array.from(pill.querySelectorAll("input"));
    const selectedInputs = (pill) => inputsIn(pill).filter((input) => input.checked);
    const valuesOf = (pill) => selectedInputs(pill).map((input) => input.value);
    const valueOf = (pill) => {
      if (!pill) return "";
      return isMultiple(pill) ? valuesOf(pill) : selectedInputs(pill)[0]?.value || "";
    };
    const labelOf = (input) => input.dataset.label || input.closest(".filter-option")?.textContent.trim() || input.value;

    const syncPill = (pill) => {
      if (!pill) return;
      const multiple = isMultiple(pill);
      const selected = selectedInputs(pill);
      const valueEl = pill.querySelector(".filter-value");
      const reset = pill.querySelector(".filter-reset");
      const defaultValue = pill.dataset.filterDefault || "";
      const isDefault = multiple ? selected.length === 0 : (selected[0]?.value || "") === defaultValue;

      if (valueEl) {
        valueEl.textContent = multiple
          ? selected.length
            ? selected.map(labelOf).join(", ")
            : pill.dataset.filterEmpty || "All"
          : selected.length
            ? labelOf(selected[0])
            : "";
      }

      pill.classList.toggle("active", !isDefault && !pill.classList.contains("sort"));
      if (reset) reset.hidden = multiple ? selected.length === 0 : true;
    };

    const closePill = (pill) => {
      if (!pill) return;
      pill.classList.remove("open");
      pill.querySelector(".filter-trigger")?.setAttribute("aria-expanded", "false");
      const menu = pill.querySelector(".filter-menu");
      if (menu) menu.hidden = true;
      if (openPill === pill) openPill = null;
    };

    const closeAll = () => pills.forEach(closePill);

    const openMenu = (pill) => {
      closeAll();
      pill.classList.add("open");
      pill.querySelector(".filter-trigger")?.setAttribute("aria-expanded", "true");
      const menu = pill.querySelector(".filter-menu");
      if (menu) menu.hidden = false;
      openPill = pill;
      const focusTarget = pill.querySelector("input:checked") || pill.querySelector("input");
      if (focusTarget) window.setTimeout(() => focusTarget.focus({ preventScroll: true }), 0);
    };

    const apply = () => {
      const query = String(search?.value || "").trim().toLowerCase();
      cards.forEach((card) => {
        const haystack = [card.dataset.title, card.dataset.tags, card.textContent].join(" ").toLowerCase();
        const matchesSearch = !query || haystack.includes(query);
        const matchesFilters = filterPills.every((pill) => {
          const values = valuesOf(pill);
          if (!values.length) return true;
          const cardValues = String(card.dataset[pill.dataset.filterKey] || "").split(/\s+/);
          return values.some((value) => cardValues.includes(value));
        });
        card.hidden = !(matchesSearch && matchesFilters);
      });

      const sortValue = valueOf(sortPill) || sortDefault || "soonest";
      const ordered = cards.slice().sort((a, b) => {
        const aOrder = Number(a.dataset.order || 0);
        const bOrder = Number(b.dataset.order || 0);
        const aTitle = a.dataset.title || "";
        const bTitle = b.dataset.title || "";
        if (sortValue === "latest") return bOrder - aOrder || aTitle.localeCompare(bTitle);
        if (sortValue === "az") return aTitle.localeCompare(bTitle);
        return aOrder - bOrder || aTitle.localeCompare(bTitle);
      });
      ordered.forEach((card) => grid.appendChild(card));

      const visible = cards.filter((card) => !card.hidden).length;
      if (count) count.textContent = visible + " " + (visible === 1 ? noun : plural);
      if (empty) empty.hidden = visible > 0;

      pills.forEach(syncPill);
      const isFiltered =
        Boolean(query) ||
        filterPills.some((pill) => valuesOf(pill).length > 0) ||
        (sortPill && sortValue !== sortDefault);
      clearButtons.forEach((button) => {
        button.hidden = !isFiltered;
      });
    };

    const resetPill = (pill) => {
      const inputs = inputsIn(pill);
      if (isMultiple(pill)) {
        inputs.forEach((input) => {
          input.checked = false;
        });
      } else {
        const defaultValue = pill.dataset.filterDefault;
        inputs.forEach((input) => {
          input.checked = input.value === defaultValue;
        });
      }
      syncPill(pill);
    };

    const clear = () => {
      if (search) search.value = "";
      filterPills.forEach(resetPill);
      if (sortPill) resetPill(sortPill);
      apply();
      if (search) search.focus();
    };

    pills.forEach((pill) => {
      const trigger = pill.querySelector(".filter-trigger");
      const reset = pill.querySelector(".filter-reset");
      const menu = pill.querySelector(".filter-menu");
      if (!trigger || !menu) return;

      trigger.addEventListener("click", (event) => {
        event.stopPropagation();
        if (pill.classList.contains("open")) closePill(pill);
        else openMenu(pill);
      });

      reset?.addEventListener("click", (event) => {
        event.stopPropagation();
        resetPill(pill);
        apply();
        trigger.focus();
      });

      inputsIn(pill).forEach((input) => {
        input.addEventListener("change", () => {
          if (!isMultiple(pill)) {
            closePill(pill);
            trigger.focus();
          }
          apply();
        });
      });
    });

    document.addEventListener("click", (event) => {
      if (!pills.some((pill) => pill.contains(event.target))) closeAll();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape" || !openPill) return;
      const pill = openPill;
      closePill(pill);
      pill.querySelector(".filter-trigger")?.focus();
    });

    search?.addEventListener("input", apply);
    clearButtons.forEach((button) => button.addEventListener("click", clear));
    pills.forEach(syncPill);
    apply();
  };

  document.querySelectorAll("[data-directory]").forEach(setup);
})();
