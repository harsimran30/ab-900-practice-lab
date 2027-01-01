"use strict";

let schedule;
function loadSchedule() {
  return load(reviewKey, raw => {
    if (!raw) return emptyReview();
    const data = JSON.parse(raw);
    if (!validReview(data)) throw new Error("Invalid schedule");
    return data;
  }, emptyReview);
}
function enqueue(id, rating) {
  addReview(schedule, id, rating, dayKey());
  save(reviewKey, schedule);
}
function reviewLink(q, item) {
  const note = p("", "quiet");
  note.setAttribute("role", "status");
  function add(rating) {
    enqueue(q.card, rating);
    note.textContent = "Saved to Review today. If all five slots are full, the card stays due.";
  }
  const correct = item.status === "checked" && full(q, item.answer);
  return el("div", {}, el("h4", {}, `Review today · ${cardById.get(q.card).title}`),
    correct ? p("Add this concept based on how you answered:") :
      p(item.status === "checked" ? "This miss is in your queue." : "Want to try this concept later?"),
    correct ? actions(btn("I guessed", "question", () => add("guessed")), btn("I knew why", "bulb", () => add("knew"))) :
      item.status === "revealed" ? actions(btn("Add to review", "plus", () => add(""))) : null, note);
}
function renderReview() {
  const day = dayKey();
  const id = nextReview(schedule, day);
  save(reviewKey, schedule);
  const article = el("article", {}, p("Review today", "domain"));
  const records = Object.values(schedule.cards);
  const aside = el("aside", {}, el("h3", {}, "Your record"),
    p(`${records.filter(r => r.done === day).length} of ${dailyLimit} completed today`),
    p(`${records.filter(r => r.firstSeen).length} of ${reviewCards.length} explanations read`),
    el("h4", {}, "First delayed checks"),
    ...ratings.map((v, i) => p(`${records.filter(r => r.transferRating === v).length} ${["missed", "guessed", "knew why"][i]}`)),
    p("Self-rated on a different day. Rereading never improves that first result.", "quiet"));
  $("view").replaceChildren(el("div", {class: "desk"}, article, aside));
  if (!id) {
    article.append(heading("You're caught up for today"), p("Come back tomorrow. Any unfinished reviews stay in your queue."));
    return;
  }
  const card = cardById.get(id), record = cardRecord(schedule, id);
  const phase = reviewPhase(record, day), initial = phase === "prediction";
  const scratch = el("textarea", {class: "tutor-text", rows: 3, "aria-label": "Your prediction (not saved)"});
  const reveal = btn("Show answer", "eye", () => {
    if (dayKey() !== day) return renderReview();
    exposeReview(schedule, id, day);
    save(reviewKey, schedule);
    renderReview();
    $("reason").focus();
  }, {class: "primary"});
  article.append(heading(initial ? "Predict the answer" : phase === "transfer" ? "Apply it to a new situation" : "Revisit the decision"),
    p(skills[card.skill][1], "quiet"), p(initial ? card.prediction : card.transfer, "scenario"));
  if (record.firstSeen !== day && record.transferSeen !== day && record.lastShown !== day) {
    article.append(p("Say your answer aloud or jot it down. Your note isn't saved.", "quiet"), scratch, actions(reveal));
    return;
  }
  const rate = rating => {
    if (dayKey() === day && rateReview(schedule, id, rating, day)) save(reviewKey, schedule);
    renderReview();
    $("view").querySelector("h2").focus();
  };
  article.append(el("section", {class: "review"},
    el("h3", {id: "reason", tabIndex: -1}, card.title), p(initial ? card.why : card.check),
    el("h4", {}, "What would change the answer?"), p(initial ? card.instead : card.changed),
    ...[card.source, ...(card.also || [])].map(ref => el("p", {}, source(ref))),
    actions(btn("Missed", "close", () => rate("missed")), btn("I guessed", "question", () => rate("guessed")),
      btn("I knew why", "bulb", () => rate("knew"))),
    p("Misses and guesses return tomorrow. Confident answers return after 3, 7, 14, then 30 days.", "quiet")));
}
function initReview() {
  schedule = loadSchedule();
  window.addEventListener("hashchange", () => show("questions"));
  window.addEventListener("storage", event => {
    if (event.key !== reviewKey) return;
    schedule = loadSchedule();
    if (daily()) renderReview();
  });
  const rollover = () => {
    if (daily() && schedule.day !== dayKey()) renderReview();
  };
  document.addEventListener("visibilitychange", rollover);
  setInterval(rollover, 10000);
}
