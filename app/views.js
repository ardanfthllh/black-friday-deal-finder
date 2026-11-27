// HTML for the deal board, built from the deal data. Every value is
// escaped before it goes into the page.

import { discountOf } from "./filters.js";

const escape = (s) =>
  String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const usd = (n) =>
  `$${Number(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const checkedDay = (iso) =>
  new Date(iso).toLocaleString("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "UTC",
  }) + " UTC";

export function perLabel(d) {
  if (d.per === "once") return "one-time";
  if (d.per === "first-year") return "first year";
  return d.per;
}

function verdictChip(d) {
  const cls = d.verdict === "SOLID" ? "verdict solid" : "verdict";
  return `<span class="${cls}">${escape(d.verdict)} DEAL</span>`;
}

export function card(d) {
  return `<li class="deal">
  <h2><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h2>
  <p class="meta">${escape(d.store)} &middot; ${escape(d.category)}</p>
  <p class="blurb">${escape(d.blurb)}</p>
  <p class="prices"><span class="now">${usd(d.price)} <small>${escape(perLabel(d))}</small></span>
  <span class="was"><s>${usd(d.was)}</s> usually</span>
  <span class="off">${discountOf(d)}% off</span></p>
  ${verdictChip(d)}
  <p class="note">${escape(d.note)}</p>
  <p class="fine">Code: ${escape(d.code)} &middot; Ends ${escape(d.ends)}<br>
  Checked ${checkedDay(d.checked)} &middot; read in ${escape(d.source)}</p>
  <p class="actions">
    <a class="btn" href="${escape(d.url)}" target="_blank" rel="noopener">Get this deal</a>
    <a class="btn ghost" href="#/deal/${encodeURIComponent(d.id)}">Details</a>
  </p>
</li>`;
}

export function listPage(deals, controls, count) {
  return `<h1>Black Friday &amp; Cyber Monday deals</h1>
<p class="sub">${deals.length} real deals, checked 27 Nov 2026. Search, filter and sort — every card shows the sale price, the usual price and when it was checked.</p>
${controls}
<p class="count">${count}</p>
<ul class="deals">${deals.map(card).join("")}</ul>`;
}

export function emptyPage(controls) {
  return `<h1>Black Friday &amp; Cyber Monday deals</h1>
<p class="sub">No deal matches those filters. Loosen one and try again.</p>
${controls}
<p class="empty">Nothing on the board matches. Try a wider search or a lower discount.</p>`;
}

export function dealPage(d) {
  return `<p><a class="back" href="#/">&larr; All deals</a></p>
<article class="detail">
  <h1>${escape(d.title)}</h1>
  <p class="meta">${escape(d.store)} &middot; ${escape(d.category)}</p>
  <p>${escape(d.blurb)}</p>
  <p class="prices"><span class="now">${usd(d.price)} <small>${escape(perLabel(d))}</small></span>
  <span class="was"><s>${usd(d.was)}</s> usually</span>
  <span class="off">${discountOf(d)}% off</span></p>
  ${verdictChip(d)}
  <p class="note">${escape(d.note)}</p>
  <dl>
    <dt>Store</dt><dd>${escape(d.store)}</dd>
    <dt>Category</dt><dd>${escape(d.category)}</dd>
    <dt>Sale price</dt><dd>${usd(d.price)} ${escape(perLabel(d))}</dd>
    <dt>Usual price</dt><dd>${usd(d.was)}</dd>
    <dt>Discount</dt><dd>${discountOf(d)}% off</dd>
    <dt>Code</dt><dd>${escape(d.code)}</dd>
    <dt>Ends</dt><dd>${escape(d.ends)}</dd>
    <dt>Price checked</dt><dd>${checkedDay(d.checked)}</dd>
    <dt>Read in</dt><dd>${escape(d.source)}</dd>
  </dl>
  <p class="actions">
    <a class="btn" href="${escape(d.url)}" target="_blank" rel="noopener">Get this deal at ${escape(d.store)}</a>
    <a class="btn ghost" href="#/">All deals</a>
  </p>
</article>`;
}

export function missingPage() {
  return `<h1>Not found</h1>
<p>There is no deal at this address.</p>
<p><a class="back" href="#/">See all deals</a></p>`;
}
