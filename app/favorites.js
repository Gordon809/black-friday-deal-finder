// favorites.js — saved deals live in localStorage, keyed by deal id.
// Nothing leaves the browser; clearing site data clears the list.

const FAV_KEY = "dealdrop-favorites-v1";

function loadFavs() {
  try {
    const raw = localStorage.getItem(FAV_KEY);
    const list = raw ? JSON.parse(raw) : [];
    return Array.isArray(list) ? list.filter((n) => Number.isInteger(n)) : [];
  } catch (e) {
    return [];
  }
}

function isFav(id) {
  return loadFavs().indexOf(id) !== -1;
}

// Toggles one deal and returns its new saved state.
function toggleFav(id) {
  const favs = loadFavs();
  const i = favs.indexOf(id);
  if (i >= 0) {
    favs.splice(i, 1);
  } else {
    favs.push(id);
  }
  try {
    localStorage.setItem(FAV_KEY, JSON.stringify(favs));
  } catch (e) {
    // Private mode or full storage: the toggle still works for this visit.
  }
  return favs.indexOf(id) !== -1;
}
