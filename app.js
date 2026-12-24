// Restaurant margin check. Runs only in the browser; nothing is sent anywhere.

const RANGES = {
  full:  { food: [28, 35], labour: [28, 35], rent: [5, 10], prime: [60, 65] },
  quick: { food: [28, 35], labour: [20, 25], rent: [5, 10], prime: [55, 60] }
};
const AVG_PROFIT = 2.5;   // ISED Canadian Industry Statistics, NAICS 72251, 2024
const TOP_PROFIT = 16.3;  // same source, top quarter by profit

const LINES = [
  { key: "food",   name: "Food and drink",  max: 60 },
  { key: "labour", name: "Labour",          max: 60 },
  { key: "rent",   name: "Rent and occupancy", max: 30 },
  { key: "other",  name: "Everything else", max: 40 },
  { key: "prime",  name: "Prime cost",      max: 100 }
];

const $ = id => document.getElementById(id);
const ids = ["sales", "food", "labour", "rent", "other"];

function read(id) {
  const v = parseFloat(String($(id).value).replace(/[^0-9.]/g, ""));
  return isFinite(v) ? v : 0;
}
const money = n => "$" + Math.round(Math.abs(n)).toLocaleString("en-CA");
const round100 = n => Math.round(n / 100) * 100;
const pct = n => (Math.round(n * 10) / 10).toLocaleString("en-CA", { maximumFractionDigits: 1 }) + "%";

function render() {
  const type = document.querySelector("input[name=type]:checked").value;
  const r = RANGES[type];
  const v = Object.fromEntries(ids.map(id => [id, read(id)]));
  const sales = v.sales;
  const rows = $("rows");
  rows.innerHTML = "";

  if (sales <= 0) {
    $("profitBig").textContent = "$0";
    $("profitBig").classList.remove("neg");
    $("profitSub").textContent = "Enter your sales for the month to see the check.";
    $("leak").textContent = "";
    return;
  }

  v.prime = v.food + v.labour;
  const costs = v.food + v.labour + v.rent + v.other;
  const profit = sales - costs;
  const margin = profit / sales * 100;

  const big = $("profitBig");
  big.textContent = (profit < 0 ? "minus " : "") + money(profit);
  big.classList.toggle("neg", profit < 0);
  $("profitSub").textContent = profit >= 0
    ? `That is ${pct(margin)} of sales, before income tax. The average Canadian restaurant keeps ${AVG_PROFIT}%, and the top quarter keeps ${TOP_PROFIT}% or more.`
    : `Costs are ${pct(-margin)} of sales more than you brought in this month. The average Canadian restaurant keeps ${AVG_PROFIT}% of sales.`;

  const gaps = [];
  for (const line of LINES) {
    const share = v[line.key] / sales * 100;
    const range = r[line.key];
    const gap = range && share > range[1] ? (share - range[1]) / 100 * sales : 0;
    if (gap > 0 && line.key !== "prime") gaps.push({ ...line, share, range, gap });

    const tr = document.createElement("tr");
    if (line.key === "prime") tr.className = "prime";
    const scale = x => Math.min(100, x / line.max * 100);
    const band = range
      ? `<span class="band" style="left:${scale(range[0])}%;width:${scale(range[1]) - scale(range[0])}%"></span>`
      : "";
    const rangeText = range ? `Typical ${range[0]} to ${range[1]}%` : "No single typical range";
    let gapText;
    if (!range) gapText = `<span class="muted">Not compared</span>`;
    else if (gap > 0) gapText = `<span class="over">${money(round100(gap))} a month</span>`;
    else if (share < range[0]) gapText = `<span class="muted">Below range</span>`;
    else gapText = `<span class="muted">In range</span>`;

    tr.innerHTML = `
      <td><span class="cost">${line.name}</span><span class="range">${rangeText}</span></td>
      <td class="num ${gap > 0 ? "over" : ""}">${pct(share)}</td>
      <td class="bar-col"><div class="bar"><span class="track"></span>${band}<span class="mark ${gap > 0 ? "over" : ""}" style="left:${scale(share)}%"></span></div></td>
      <td class="num gap">${gapText}</td>`;
    rows.appendChild(tr);
  }

  gaps.sort((a, b) => b.gap - a.gap);
  const leak = $("leak");
  if (!gaps.length) {
    const otherShare = v.other / sales * 100;
    leak.textContent = `Food, labour and rent are all inside their typical ranges. The next place to look is everything else, which takes ${pct(otherShare)} of sales.`;
  } else {
    const g = gaps[0];
    const monthly = round100(g.gap);
    let text = `${g.name} is where most margin leaks: ${pct(g.share)} of sales against a typical top of ${g.range[1]}%. Bringing it to ${g.range[1]}% would add about ${money(monthly)} a month, or ${money(monthly * 12)} a year.`;
    if (gaps[1]) text += ` ${gaps[1].name} is also above its range, by about ${money(round100(gaps[1].gap))} a month.`;
    leak.textContent = text;
  }
}

ids.forEach(id => {
  const el = $(id);
  el.addEventListener("input", render);
  el.addEventListener("blur", () => {
    const n = read(id);
    el.value = n ? Math.round(n).toLocaleString("en-CA") : "";
  });
});
document.querySelectorAll("input[name=type]").forEach(el => el.addEventListener("change", render));
render();
