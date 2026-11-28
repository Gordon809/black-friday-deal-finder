// main.js — wires the page: state, controls, hash routing, favorites.

const state = {
  q: "",
  cat: "All",
  store: "All",
  minOff: 0,
  favOnly: false,
  sort: "discount",
};

function refresh() {
  renderGrid(filterDeals(DEALS, state));
  updateFavUI();
}

function updateFavUI() {
  document.getElementById("fav-count").textContent = "(" + loadFavs().length + ")";
  document.getElementById("fav-toggle").setAttribute("aria-pressed", String(state.favOnly));
}

function buildChips() {
  const box = document.getElementById("cat-chips");
  const names = ["All"].concat(CATEGORIES);
  box.innerHTML = names
    .map((c) => '<button type="button" class="chip' + (c === state.cat ? " active" : "") +
      '" data-cat="' + c + '">' + c + "</button>")
    .join("");
}

function buildStoreOptions() {
  const sel = document.getElementById("store-filter");
  sel.innerHTML = ["All"].concat(STORES)
    .map((s) => '<option value="' + s + '">' + (s === "All" ? "All stores" : s) + "</option>")
    .join("");
}

function route() {
  const m = location.hash.match(/^#\/deal\/(\d+)$/);
  if (m) {
    showDetail(parseInt(m[1], 10));
  } else {
    hideDetail();
  }
}

// One delegated handler for every favorite toggle (grid cards and detail).
function onFavClick(e) {
  const btn = e.target.closest("[data-fav]");
  if (!btn) return;
  e.preventDefault();
  const id = parseInt(btn.getAttribute("data-fav"), 10);
  toggleFav(id);
  if (document.getElementById("detail").hidden) {
    refresh();
  } else {
    showDetail(id);
    updateFavUI();
  }
}

function onBackClick(e) {
  if (e.target.closest("[data-back]")) {
    location.hash = "";
  }
}

function resetAll() {
  state.q = "";
  state.cat = "All";
  state.store = "All";
  state.minOff = 0;
  state.favOnly = false;
  state.sort = "discount";
  document.getElementById("search").value = "";
  document.getElementById("store-filter").value = "All";
  document.getElementById("discount-filter").value = "0";
  document.getElementById("sort").value = "discount";
  buildChips();
  location.hash = "";
  refresh();
}

window.addEventListener("hashchange", route);

document.addEventListener("DOMContentLoaded", () => {
  renderStats();
  buildChips();
  buildStoreOptions();

  document.getElementById("search").addEventListener("input", (e) => {
    state.q = e.target.value;
    refresh();
  });

  document.getElementById("cat-chips").addEventListener("click", (e) => {
    const chip = e.target.closest("[data-cat]");
    if (!chip) return;
    state.cat = chip.getAttribute("data-cat");
    buildChips();
    refresh();
  });

  document.getElementById("store-filter").addEventListener("change", (e) => {
    state.store = e.target.value;
    refresh();
  });

  document.getElementById("discount-filter").addEventListener("change", (e) => {
    state.minOff = parseInt(e.target.value, 10);
    refresh();
  });

  document.getElementById("sort").addEventListener("change", (e) => {
    state.sort = e.target.value;
    refresh();
  });

  document.getElementById("fav-toggle").addEventListener("click", () => {
    state.favOnly = !state.favOnly;
    refresh();
  });

  document.getElementById("reset").addEventListener("click", resetAll);

  document.getElementById("grid").addEventListener("click", onFavClick);
  document.getElementById("detail").addEventListener("click", (e) => {
    onFavClick(e);
    onBackClick(e);
  });

  route();
  refresh();
});
