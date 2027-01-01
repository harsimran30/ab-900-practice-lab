"use strict";

const picker = document.getElementById("table");
for (const entry of comparisons) picker.add(new Option(entry.title, entry.id));
function cell(tag, text) {
  const element = document.createElement(tag);
  element.textContent = text;
  return element;
}
function draw() {
  const entry = comparisons.find(x => x.id === location.hash.slice(1)) || comparisons[0];
  picker.value = entry.id;
  const table = document.createElement("table");
  table.append(cell("caption", entry.title));
  const header = table.createTHead().insertRow();
  for (const name of entry.columns) header.append(cell("th", name));
  const body = table.createTBody();
  for (const [name, ref, ...details] of entry.rows) {
    const row = body.insertRow(), label = cell("th", "");
    label.scope = "row";
    const link = cell("a", name);
    link.href = sources[ref][1];
    label.append(link);
    row.append(label);
    details.forEach((text, i) => {
      const td = row.insertCell();
      td.dataset.label = entry.columns[i + 1];
      td.textContent = text;
    });
  }
  const article = document.createElement("article");
  article.append(cell("p", entry.lead), table);
  document.getElementById("comparison").replaceChildren(article);
}
picker.onchange = () => { location.hash = picker.value; };
window.addEventListener("hashchange", draw);
draw();
