// detail.js — the hash-route detail view: #/deal/<id>.
// Renders one deal big, with every field the card shows plus the full
// "how it was checked" block. Back returns to the grid.

function findDeal(id) {
  for (const d of DEALS) {
    if (d.id === id) return d;
  }
  return null;
}

function detailHTML(d) {
  const pct = discountPct(d);
  const save = dealSavings(d);
  const faved = isFav(d.id);
  const favLabel = faved ? "&#9733; Saved to favorites" : "&#9734; Save to favorites";
  return '<div class="detail-card">' +
    '<button class="back-btn" type="button" data-back>&larr; Back to all deals</button>' +
    '<div class="card-top" style="margin-top:16px"><span class="cat">' + escapeHtml(d.cat) + '</span>' +
    '<span class="store">' + escapeHtml(d.store) + "</span></div>" +
    "<h2>" + escapeHtml(d.name) + "</h2>" +
    '<span class="signal ' + d.signal + '">' + SIGNAL_LABELS[d.signal] + "</span>" +
    '<p class="evidence">' + escapeHtml(d.evidence) + "</p>" +
    '<div class="detail-grid">' +
    '<div class="detail-price">' +
    '<div><span class="sale">' + money(d.sale) + '</span> <span class="usual">' + money(d.usual) + "</span></div>" +
    '<div class="save">You save ' + money(save) + " — " + pct + "% off</div>" +
    '<p><a class="view-deal" href="' + escapeAttr(d.link) + '" target="_blank" rel="noopener">View deal at ' + escapeHtml(d.store) + " &rarr;</a></p>" +
    '<p><button class="btn fav-btn" type="button" data-fav="' + d.id + '" aria-pressed="' + faved + '">' + favLabel + "</button></p>" +
    (d.note ? '<p class="note">' + escapeHtml(d.note) + "</p>" : "") +
    "</div>" +
    '<dl class="detail-meta">' +
    "<dt>Checked</dt><dd>" + escapeHtml(d.checked) + "</dd>" +
    "<dt>Price read at</dt><dd>" + escapeHtml(d.source) + "</dd>" +
    "<dt>Verdict</dt><dd><b>" + SIGNAL_LABELS[d.signal] + "</b> — " + escapeHtml(d.evidence) + "</dd>" +
    "<dt>How to act</dt><dd>Open the store link and confirm the price before buying — Black Friday prices can change within hours.</dd>" +
    "</dl></div></div>";
}

function showDetail(id) {
  const d = findDeal(id);
  const box = document.getElementById("detail");
  if (!d) {
    hideDetail();
    return;
  }
  box.innerHTML = detailHTML(d);
  box.hidden = false;
  document.getElementById("grid").style.display = "none";
  document.getElementById("result-line").style.display = "none";
  document.getElementById("empty").hidden = true;
  window.scrollTo(0, 0);
}

function hideDetail() {
  const box = document.getElementById("detail");
  box.hidden = true;
  box.innerHTML = "";
  document.getElementById("grid").style.display = "";
  document.getElementById("result-line").style.display = "";
}
