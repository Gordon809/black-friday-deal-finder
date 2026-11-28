// filters.js — pure filtering and sorting of the DEALS list.
// No DOM here: given the deals and a state object it returns the list to
// show. Keeping this separate makes the rules easy to check by hand.

// The discount % is always computed from the two prices, so the badge
// can never disagree with the prices on the card.
function discountPct(deal) {
  return Math.round((1 - deal.sale / deal.usual) * 100);
}

function dealSavings(deal) {
  return Math.round((deal.usual - deal.sale) * 100) / 100;
}

function filterDeals(deals, state) {
  const q = (state.q || "").trim().toLowerCase();
  const out = deals.filter((d) => {
    if (state.cat && state.cat !== "All" && d.cat !== state.cat) return false;
    if (state.store && state.store !== "All" && d.store !== state.store) return false;
    if (discountPct(d) < (state.minOff || 0)) return false;
    if (state.favOnly && !isFav(d.id)) return false;
    if (q) {
      const hay = (d.name + " " + d.store + " " + d.cat).toLowerCase();
      if (hay.indexOf(q) === -1) return false;
    }
    return true;
  });
  switch (state.sort) {
    case "savings":
      out.sort((a, b) => dealSavings(b) - dealSavings(a));
      break;
    case "price-asc":
      out.sort((a, b) => a.sale - b.sale);
      break;
    case "price-desc":
      out.sort((a, b) => b.sale - a.sale);
      break;
    case "name":
      out.sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
      break;
    default: // "discount": biggest discount first, ties broken by dollars saved
      out.sort((a, b) => discountPct(b) - discountPct(a) || dealSavings(b) - dealSavings(a));
  }
  return out;
}
