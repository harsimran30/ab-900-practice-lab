"use strict";

const examMinutes = 45;
const letter = i => String.fromCharCode(65 + i);
const domainOf = q => skills[q.skill][0];
const full = (q, answer) => q.key.length === answer.length && q.key.every(i => answer.includes(i));
const points = (q, answer) => q.key.filter(i => answer.includes(i)).length;
const blank = () => ({answer: [], flag: false, status: "open"});

function newRun(questions, now) {
  const order = questions.map(q => q.id);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return {form: questions[0].form, order, at: order[0], items: {},
    end: now + examMinutes * 60000, submitted: null};
}

function submit(run, now) {
  if (run.submitted === null) run.submitted = Math.min(now, run.end);
}

function validItem(q, item) {
  const valid = a => Array.isArray(a) && a.length <= q.key.length &&
    new Set(a).size === a.length && a.every(i => Number.isInteger(i) && i >= 0 && i < q.options.length);
  return item && valid(item.answer) && ["checked", "revealed", "open"].includes(item.status) &&
    (item.status !== "checked" || item.answer.length === q.key.length) &&
    (!item.first || (valid(item.first) && item.first.length === q.key.length));
}

function restore(raw, bank) {
  const state = raw ? JSON.parse(raw) : {items: {}, runs: {}, form: 1, domain: "", skill: "", type: ""};
  const lookup = new Map(bank.map(q => [q.id, q]));
  const valid = items => items && Object.entries(items).every(([id, item]) =>
    lookup.has(id) && validItem(lookup.get(id), item));
  if (!valid(state.items) || !state.runs) throw new Error("Invalid practice record");
  for (const run of Object.values(state.runs)) {
    if (!valid(run.items) || !Array.isArray(run.order) || !run.order.includes(run.at) ||
        run.order.length !== new Set(run.order).size ||
        !run.order.every(id => lookup.get(id)?.form === run.form) ||
        !Number.isFinite(run.end) || !(run.submitted === null || Number.isFinite(run.submitted))) {
      throw new Error("Invalid timed record");
    }
  }
  return state;
}

function tutorPrompt(q, item, reviewed) {
  const lines = [
    "Help me study Microsoft AB-900. Solve this independent practice question yourself first.",
    `Domain: ${domains[domainOf(q)]}\nObjective: ${skills[q.skill][1]}`,
    ...q.stem, `${q.ask} Select ${q.key.length}.`,
    q.options.map(([text], i) => `${letter(i)}. ${text}`).join("\n"),
    "Microsoft references:\n" + q.refs.map(id => sources[id].join(": ")).join("\n"),
    "Name the deciding clue. Explain in plain English when each option fits and whether another answer could be defended. Then give me a different example to solve."
  ];
  if (reviewed) lines.push(`Compare your reasoning with my choice: ${item.answer.map(letter).join(", ") || "none"}. Lab key (check it): ${q.key.map(letter).join(", ")}.`);
  return lines.join("\n\n");
}
