"use strict";

const studying = document.body.dataset.mode === "study";
const bank = studying ? studyQuestions : [...form1, ...form2];
const byId = new Map(bank.map(q => [q.id, q]));
const forms = [...new Set(bank.map(q => q.form))];
const key = studying ? "ab900-study.v1" : "ab900-exam.v1";
const $ = id => document.getElementById(id);
function el(tag, props, ...children) {
  const node = document.createElement(tag);
  for (const [name, value] of Object.entries(props)) {
    if (name === "class") node.className = value;
    else if (name in node && !name.includes("-")) node[name] = value;
    else node.setAttribute(name, value);
  }
  node.append(...children.flat().filter(x => x != null));
  return node;
}
const p = (text, cls = "") => el("p", {class: cls}, text);
const actions = (...nodes) => el("div", {class: "actions"}, ...nodes);
const btn = (text, icon, onclick, props = {}) => el("button", {type: "button", "data-icon": icon, onclick, ...props}, text);
const heading = text => el("h2", {tabIndex: -1}, text);
function source(id) {
  const [name, href] = sources[id];
  return el("a", {href, target: "_blank", rel: "noopener noreferrer", "aria-describedby": "newTab"}, name);
}
function warn(message) {
  $("notice").hidden = false;
  $("notice").textContent = message;
}
const unavailable = new Set();
function load(id, parse, fresh) {
  try { return parse(localStorage.getItem(id)); }
  catch {
    unavailable.add(id);
    warn("Saved work could not be read. It won't be overwritten. New work stays in this tab only.");
    return fresh();
  }
}
function save(id, record) {
  if (unavailable.has(id)) return;
  try { localStorage.setItem(id, JSON.stringify(record)); }
  catch { warn("This browser can't save progress. Keep this tab open until you finish."); }
}
const readState = () => load(key, raw => restore(raw, bank), () => restore(null, bank));
let state = readState();
let run, screen;
const live = () => run?.submitted === null;
const daily = () => studying && location.hash === "#review";
const record = () => run || state;
const itemFor = q => record().items[q.id] || (record().items[q.id] = blank());
const inForm = form => bank.filter(q => q.form === form);
const selected = () => run ? run.order.map(id => byId.get(id)) : bank.filter(q =>
  (studying || state.form === q.form) && (!state.domain || state.domain === String(domainOf(q))) &&
  (!state.skill || q.skill === state.skill) && (!state.type || q.type === state.type));

function show(next, focus = true) {
  screen = next;
  render();
  save(key, state);
  if (focus) {
    $("view").querySelector("h2")?.focus({preventScroll: true});
    scrollTo(0, 0);
  }
}
function start() {
  run = Object.values(state.runs).find(r => r.submitted === null);
  screen = studying || run ? "questions" : "forms";
  if (!expire()) render();
}
function expire() {
  if (!live() || Date.now() < run.end) return false;
  submit(run, Date.now());
  show("results");
  return true;
}
function tick() {
  if (!live() || expire()) return;
  const s = Math.ceil((run.end - Date.now()) / 1000);
  $("clock").textContent = `Form ${run.form} · ${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")} left`;
}
function openQuestion(q) {
  if (expire()) return;
  record().at = q.id;
  show("questions");
}
function formPicker() {
  return el("article", {class: "start"}, heading("Choose a form"),
    p("Practice Form 1 with feedback. Keep Form 2 unseen for your first timed check. The forms share no questions."),
    el("div", {class: "forms"}, forms.map(n => {
      const qs = inForm(n), old = state.runs[n];
      const seen = qs.filter(q => state.items[q.id]?.seen).length;
      return el("section", {class: "form-card"}, el("h3", {}, `Form ${n}`),
        p(`${qs.length} questions · ${examMinutes} minutes`),
        p(seen ? `${seen} seen in practice. Familiar questions can inflate your result.` : "Not viewed in practice.", "quiet"),
        actions(btn("Practice", "target", () => {
          if (n === 2 && !old && !seen && !confirm("This exposes Form 2 before your timed run. Practice anyway?")) return;
          state.form = n;
          state.domain = state.skill = state.type = "";
          state.at = state.positions?.[n];
          show("questions");
        }), btn(old ? "New timed run" : "Timed run", "timer", () => {
          if (old && !confirm(`Replace your last Form ${n} result? Your practice answers stay.`)) return;
          run = state.runs[n] = newRun(qs, Date.now());
          show("questions");
        }, {class: "primary"}), old ? btn("Results", "chart", () => { run = old; show("results"); }) : null));
    })),
    el("h3", {}, "Before you start"),
    p("The timer keeps running if you close the page. Return in this browser to resume. You can flag or change any answer until Submit or time runs out. Practice without Microsoft Learn, as on a Fundamentals exam."),
    p("Each correct selection earns one practice point. Wrong or blank choices earn zero; one correct choice out of two earns one. This lab counts every question. Your percentage is not Microsoft's scaled passing score of 700."),
    p("Microsoft confirms 45 minutes, but not an exact question count, difficulty or format mix for AB-900. These multiple-choice forms follow the published domain weights."),
    ...domains.map((d, i) => p(`${d} (${weights[i]}) · ${forms.map(n => `Form ${n}: ${inForm(n).filter(q => domainOf(q) === i).length}`).join(" / ")}`, "quiet")),
    el("p", {}, el("a", {href: "https://learn.microsoft.com/en-us/credentials/support/exam-duration-exam-experience"}, "Exam experience"), " · ",
      el("a", {href: "https://learn.microsoft.com/en-us/credentials/certifications/exam-scoring-reports"}, "Microsoft scoring")));
}
function filters() {
  function filter(label, field, entries) {
    const select = el("select", {id: field}, new Option("All", ""), entries.map(([v, name]) => new Option(name, v)));
    select.value = state[field];
    select.onchange = () => {
      state[field] = select.value;
      if (field === "domain") state.skill = "";
      show("questions", false);
      $(field).focus();
    };
    return el("label", {}, label, select);
  }
  return el("div", {class: "filters"},
    filter("Domain", "domain", ["Microsoft 365 core", "Protection and governance", "Copilot and agents"].map((d, i) => [i, `${d} · ${weights[i]}`])),
    filter("Objective", "skill", Object.entries(skills).filter(([, [i]]) =>
      !state.domain || String(i) === state.domain).map(([k, [, name]]) => [k, name])),
    filter("Format", "type", [["single", "Single answer"], ["multi", "Choose two"]]));
}
function tutor(q, item, reviewed) {
  const output = p("", "quiet"), text = el("textarea", {class: "tutor-text", hidden: true, readOnly: true, rows: 7, "aria-label": "Tutor prompt"});
  output.setAttribute("role", "status");
  return el("div", {}, actions(btn("Tutor prompt", "copy", async () => {
    const prompt = tutorPrompt(q, item, reviewed);
    try {
      await navigator.clipboard.writeText(prompt);
      output.textContent = "Copied. Paste into ChatGPT or Claude. Nothing was sent.";
    } catch {
      text.value = prompt;
      text.hidden = false;
      text.focus();
      text.select();
      output.textContent = "Automatic copy is unavailable. Copy the selected text manually.";
    }
  })), output, text);
}
function explanation(q, item) {
  const shown = !run && item.status === "revealed";
  const result = shown ? "Answer shown · not scored" : full(q, item.answer) ? "Correct" :
    !item.answer.length ? "Unanswered" : points(q, item.answer) ? "Partly correct" : "Not correct";
  return el("section", {class: "review", "aria-label": "Explanation"},
    el("h3", {id: "verdict", tabIndex: -1}, `${result} · Answer: ${q.key.map(letter).join(" + ")}`),
    el("h4", {}, "The clue"),
    q.read.clues.map(([quote, why]) => el("p", {}, el("strong", {}, `“${quote}” `), why)),
    el("h4", {}, "Rule out the alternatives"), p(q.read.rule),
    el("h4", {}, "Compare each choice"),
    el("ul", {}, q.options.map(([text, why], i) => el("li", {},
      el("strong", {class: q.key.includes(i) ? "right" : ""}, `${letter(i)}. ${text}${q.key.includes(i) ? " · Correct" : ""}${item.answer.includes(i) ? " · Your choice" : ""}`),
      p(why)))),
    el("h4", {}, "Microsoft references"), q.refs.map(id => el("p", {}, source(id))),
    studying ? reviewLink(q, item) : null);
}
function status(q) {
  const item = itemFor(q);
  if (live()) return item.answer.length === q.key.length ? "answered" : "open";
  if (!run && item.status !== "checked") return item.status;
  return full(q, item.answer) ? "correct" : points(q, item.answer) ? "partial" : "missed";
}
function navigatorPanel(qs) {
  const nav = el("nav", {class: "map", "aria-label": "Jump to question"});
  const count = p("", "quiet");
  function refresh() {
    nav.replaceChildren(...qs.map((q, i) => {
      const flag = itemFor(q).flag, st = status(q);
      const label = `Question ${i + 1}, ${st}${flag ? ", flagged" : ""}`;
      return el("button", {onclick: () => openQuestion(q), class: flag ? "flagged" : "", "data-state": st,
        "aria-label": label, title: label, "aria-current": q.id === record().at ? "step" : "false"}, i + 1);
    }));
    count.textContent = `${qs.filter(q => status(q) !== "open").length} of ${qs.length} ${live() ? "complete" : "reviewed"}. A dot marks a flag.`;
  }
  refresh();
  return {panel: el("aside", {}, p("Questions", "domain"), nav, count), refresh};
}
function question(qs) {
  const s = record(), q = qs.find(x => x.id === s.at) || qs[0];
  s.at = q.id;
  const n = qs.indexOf(q), item = itemFor(q), done = run ? !live() : item.status !== "open";
  if (!run) {
    item.seen = true;
    if (!studying) (state.positions ||= {})[state.form] = q.id;
  }
  const {panel, refresh} = navigatorPanel(qs);
  const flag = btn(item.flag ? "Flagged" : "Flag", "flag", () => {
    if (expire()) return;
    item.flag = !item.flag;
    flag.textContent = item.flag ? "Flagged" : "Flag";
    flag.setAttribute("aria-pressed", item.flag);
    save(key, state);
    refresh();
  }, {"aria-pressed": item.flag});
  function finish(reveal) {
    item.status = reveal ? "revealed" : "checked";
    if (!reveal) item.first ||= item.answer.slice();
    if (studying && !reveal && !full(q, item.answer)) enqueue(q.card, "missed");
    show("questions", false);
    $("verdict").focus();
  }
  const check = btn("Check", "check", () => finish(false), {id: "check", class: "primary", disabled: item.answer.length !== q.key.length});
  const multi = q.type === "multi";
  const options = el("fieldset", {disabled: done}, el("legend", {}, multi ? "Select two. Clear a choice to change it." : "Select one best answer."));
  const inputs = q.options.map(([text], i) => {
    const input = el("input", {name: "answer", type: multi ? "checkbox" : "radio", checked: item.answer.includes(i)});
    input.onchange = () => {
      if (expire()) return;
      item.answer = inputs.flatMap((x, k) => x.checked ? [k] : []);
      check.disabled = item.answer.length !== q.key.length;
      limit();
      refresh();
      save(key, state);
    };
    options.append(el("label", {class: "option"}, input, el("strong", {}, letter(i)), el("span", {}, text)));
    return input;
  });
  function limit() {
    if (multi) for (const input of inputs) input.disabled = !input.checked && item.answer.length === q.key.length;
  }
  limit();
  const article = el("article", {},
    el("div", {class: "row"}, p(`Question ${n + 1} of ${qs.length}`, "domain"), flag),
    p(`${multi ? "Choose two" : "Single answer"} · ${q.key.length === 1 ? "1 point" : "2 points"}${live() ? "" : " · " + skills[q.skill][1]}`, "quiet"),
    live() ? null : el("details", {class: "approach"}, el("summary", {}, "How to approach this format"),
      p(multi ? "Check each choice independently. Find two that meet the stated conditions; a useful feature may still solve a different problem." :
        "Name the action the user needs. Test your preferred option against every constraint, especially who, when and where.")),
    el("div", {class: "stem"}, q.stem.map(t => p(t))), el("h2", {class: "ask", tabIndex: -1}, q.ask), options,
    !run && !done ? actions(check, btn("Show answer", "eye", () => finish(true), {title: "Not scored"})) : null,
    done ? explanation(q, item) : null, live() ? null : tutor(q, item, done),
    actions(btn("Previous", "left", () => openQuestion(qs[n - 1]), {disabled: !n}),
      n < qs.length - 1 ? btn("Next", "right", () => openQuestion(qs[n + 1]), {class: done || live() ? "primary" : ""}) : null,
      btn(live() ? "Review answers" : "Results", live() ? "list" : "chart", () => { if (!expire()) show("results"); }),
      !run && done ? btn("Try again", "reset", () => {
        item.answer = []; item.status = "open"; show("questions");
      }) : null));
  return el("div", {class: "desk"}, article, panel);
}
function results(qs) {
  const article = el("article", {}, heading(live() ? "Review before submitting" : run ? `Form ${run.form} result` : "First scored attempts"));
  const answer = q => run ? itemFor(q).answer : itemFor(q).first;
  const marked = qs.filter(q => answer(q));
  const incomplete = qs.filter(q => itemFor(q).answer.length !== q.key.length);
  function list(title, entries) {
    article.append(el("h3", {}, `${title} (${entries.length})`), el("div", {class: "jump"}, entries.map(q =>
      el("button", {onclick: () => openQuestion(q)}, `Q${qs.indexOf(q) + 1}`))));
  }
  if (live()) {
    article.append(p("You can still change your choices. Each correct selection earns one point; unanswered parts earn zero."));
    list("Incomplete", incomplete);
  } else {
    if (run && run.submitted === run.end) article.append(p("Time expired. Your saved answers were submitted."));
    const totals = group => {
      const earned = group.reduce((n, q) => n + points(q, answer(q)), 0);
      const max = group.reduce((n, q) => n + q.key.length, 0);
      return max ? `${earned}/${max} points (${Math.round(100 * earned / max)}%)` : "Not scored yet";
    };
    article.append(p(totals(marked), "big"), p("Practice points only, not a scaled Microsoft score. Each correct selection earns one point.", "quiet"));
    if (!run) article.append(p("Only your first Check counts. Show answer is unscored. Retries don't change this record."));
    for (const [i, domain] of domains.entries()) {
      const subset = qs.filter(q => domainOf(q) === i);
      if (subset.length) article.append(el("p", {}, el("strong", {}, domain), " · ", totals(subset.filter(q => answer(q)))));
    }
    list("Missed or partial", marked.filter(q => !full(q, answer(q))));
    if (!run) list("No scored attempt", qs.filter(q => !answer(q)));
  }
  list("Flagged", qs.filter(q => itemFor(q).flag));
  article.append(actions(btn("Questions", "left", () => show("questions")), live() ? btn("Submit", "send", () => {
    if (expire() || !confirm(`Submit now? ${incomplete.length} incomplete. You cannot change your answers afterward.`)) return;
    submit(run, Date.now());
    show("results");
  }, {class: "primary"}) : null));
  return article;
}
function render() {
  if (studying) {
    document.querySelectorAll(".modes a").forEach(a => {
      if (a.hash === (daily() ? "#review" : "#study")) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    if (daily()) return renderReview();
  }
  if (screen === "forms") return $("view").replaceChildren(formPicker());
  const qs = selected(), nodes = [];
  if (live()) nodes.push(el("div", {class: "clock-bar"}, el("strong", {id: "clock", role: "timer"}), p("Answers hidden until submission", "quiet")));
  else if (!studying) nodes.push(el("div", {class: "row toolbar"}, p(`Form ${run?.form || state.form} · ${run ? "Submitted" : "Practice"}`, "domain"),
    btn("All forms", "timer", () => { run = null; show("forms"); })));
  else nodes.push(p(`${bank.length} original study questions. Check saves your first attempt. Show answer reveals the reasoning without a score.`, "label-note"));
  if (!run) nodes.push(filters());
  nodes.push(!qs.length ? p("No questions match. Change a filter.", "notice") : screen === "results" ? results(qs) : question(qs));
  $("view").replaceChildren(...nodes);
  tick();
}

window.addEventListener("storage", event => {
  if (event.key === key) { state = readState(); start(); }
});
window.addEventListener("pageshow", event => {
  if (event.persisted && !unavailable.has(key)) { state = readState(); start(); }
});
if (studying) initReview();
else setInterval(tick, 500);
start();
