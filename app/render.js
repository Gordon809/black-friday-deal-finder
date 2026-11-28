// render.js — turns deals into HTML. Prices are formatted once here so the
// card, the detail view and the stats bar can never disagree.

function money(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function escapeAttr(s) {
  return escapeHtml(s);
}

function cardHTML(d) {
  const pct = discountPct(d);
  const save = dealSavings(d);
  const faved = isFav(d.id);
  const heart = faved ? "&#9733;" : "&#9734;";
  return '<article class="card" data-id="' + d.id + '">' +
    '<button class="heart' + (faved ? " faved" : "") + '" type="button" data-fav="' + d.id + '"' +
    ' aria-label="Save ' + escapeAttr(d.name) + ' to favorites" aria-pressed="' + faved + '">' + heart + "</button>" +
    '<div class="card-top"><span class="cat">' + escapeHtml(d.cat) + '</span>' +
    '<span class="store">' + escapeHtml(d.store) + "</span></div>" +
    '<span class="off-badge">-' + pct + "%</span>" +
    '<h3><a href="#/deal/' + d.id + '">' + escapeHtml(d.name) + "</a></h3>" +
    '<div class="price-row"><span class="sale">' + money(d.sale) + '</span>' +
    '<span class="usual">' + money(d.usual) + "</span></div>" +
    '<div class="save">You save ' + money(save) + "</div>" +
    '<span class="signal ' + d.signal + '">' + SIGNAL_LABELS[d.signal] + "</span>" +
    '<p class="evidence">' + escapeHtml(d.evidence) + "</p>" +
    (d.note ? '<p class="note">' + escapeHtml(d.note) + "</p>" : "") +
    '<div class="card-foot">' +
    '<span class="checked">Checked ' + escapeHtml(d.checked) + "<br>Source: <b>" + escapeHtml(d.source) + "</b></span>" +
    '<a class="view-deal" href="' + escapeAttr(d.link) + '" target="_blank" rel="noopener">View deal &rarr;</a>' +
    "</div></article>";
}

function renderStats() {
  const totalSave = DEALS.reduce((s, d) => s + dealSavings(d), 0);
  const best = Math.max.apply(null, DEALS.map(discountPct));
  const newLows = DEALS.filter((d) => d.signal === "new").length;
  document.getElementById("stats").innerHTML =
    '<span class="stat"><b>' + DEALS.length + "</b> verified deals</span>" +
    '<span class="stat"><b>' + STORES.length + "</b> stores</span>" +
    "<span class=\"stat\">up to <b>" + best + "% off</b></span>" +
    '<span class="stat"><b>' + newLows + "</b> new lows</span>" +
    '<span class="stat"><b>' + money(totalSave) + "</b> total savings if you bought them all</span>";
}

function renderGrid(list) {
  const grid = document.getElementById("grid");
  grid.innerHTML = list.map(cardHTML).join("");
  const line = document.getElementById("result-line");
  if (list.length === DEALS.length) {
    line.innerHTML = "Showing <b>all " + DEALS.length + " deals</b>, sorted by biggest discount.";
  } else {
    line.innerHTML = "Showing <b>" + list.length + "</b> of " + DEALS.length + " deals.";
  }
  document.getElementById("empty").hidden = list.length > 0;
}
