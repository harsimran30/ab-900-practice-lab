const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const files = ["objectives", "sources", "study-questions", "exam-style/form-1", "exam-style/form-2",
  "engine", "flashcards/cards", "review-cards", "review-schedule", "compare/tables"];
const api = vm.runInNewContext(files.map(name =>
  fs.readFileSync(path.join(__dirname, "..", name + ".js"), "utf8")).join("\n") +
  `\n;({skills,sources,studyQuestions,form1,form2,flashcards,reviewCards,cardById,comparisons,
  blank,full,points,domainOf,newRun,submit,restore,tutorPrompt,dayKey,daysAfter,emptyReview,
  nextReview,addReview,exposeReview,rateReview,validReview,reviewPhase})`);
const {studyQuestions: study, form1, form2, skills, sources} = api;
const banks = [study, form1, form2];
const all = banks.flat();

test("separate banks cover every objective and follow domain weights", () => {
  assert.equal(new Set(all.map(q => q.id)).size, all.length);
  assert.equal(new Set(all.map(q => q.stem.join(" "))).size, all.length);
  for (const bank of banks) {
    assert.deepEqual([...new Set(bank.map(q => q.skill))].sort(), Object.keys(skills).sort());
    for (const [i, [low, high]] of [[30,35],[35,40],[25,30]].entries()) {
      const pct = bank.filter(q => api.domainOf(q) === i).length * 100 / bank.length;
      assert.ok(pct >= low && pct <= high, `${i}: ${pct}%`);
    }
    const singles = bank.filter(q => q.type === "single");
    const counts = singles[0].options.map((_, i) => singles.filter(q => q.key[0] === i).length);
    assert.ok(Math.max(...counts) - Math.min(...counts) <= 1);
  }
});

test("every item has a real key, exact clues, rationales and Microsoft sources", () => {
  for (const q of all) {
    assert.equal(q.key.length, q.type === "multi" ? 2 : 1);
    assert.equal(new Set(q.key).size, q.key.length);
    assert.ok(q.key.every(k => q.options[k]), q.id);
    assert.ok(q.options.every(([text, why]) => text && why) && q.read.rule, q.id);
    for (const [quote, why] of q.read.clues) assert.ok(why && [...q.stem, q.ask].join(" ").includes(quote), q.id);
    assert.ok(q.refs.length && q.refs.every(k => sources[k]), q.id);
    if (!q.form) assert.ok(api.cardById.has(q.card), q.id);
  }
  for (const [name, url] of Object.values(sources)) {
    assert.ok(name);
    assert.match(url, /^https:\/\/(learn|support)\.microsoft\.com\//);
  }
  const cards = [...Object.values(api.flashcards).flat(), ...api.reviewCards];
  assert.equal(new Set(cards.map(c => c.id)).size, cards.length);
  for (const c of cards) {
    assert.ok([c.source, ...(c.also || [])].every(k => sources[k]), c.id);
    assert.ok(c.title && (c.example && c.explanation ||
      c.prediction && c.transfer && c.transfer !== c.prediction && c.why && c.check && c.changed && c.instead), c.id);
  }
  for (const table of api.comparisons) {
    for (const row of table.rows) assert.ok(sources[row[1]] && row.length === table.columns.length + 1);
  }
});

test("wrong, empty, partial and complete selections; no unseen keys in tutor text", () => {
  for (const q of all) {
    const wrong = q.options.findIndex((_, i) => !q.key.includes(i));
    assert.equal(api.points(q, []), 0);
    assert.equal(api.points(q, [wrong]), 0);
    assert.ok(api.full(q, q.key));
    assert.equal(api.points(q, q.key), q.key.length);
    if (q.type === "multi") {
      assert.equal(api.points(q, [q.key[0]]), 1);
      assert.equal(api.points(q, [wrong, q.key[1]]), 1);
      assert.ok(!api.full(q, [q.key[0]]));
    }
    const prompt = api.tutorPrompt(q, api.blank(), false);
    assert.doesNotMatch(prompt, /Lab key|my choice/);
    assert.ok(q.options.every(([text]) => prompt.includes(text)));
    assert.match(api.tutorPrompt(q, api.blank(), true), /Lab key/);
  }
});

test("saved answers survive new items; closing the tab cannot restart a run", () => {
  const bank = [...form1, ...form2], q = form1.find(q => q.type === "multi");
  const state = api.restore(null, bank);
  state.items[q.id] = {...api.blank(), first: [0, 1], flag: true};
  const run = state.runs[1] = api.newRun(form1, 1000);
  run.at = q.id;
  run.items[q.id] = {...api.blank(), answer: [q.key[0]]};
  const saved = JSON.stringify(state);
  const loaded = api.restore(saved, [...bank, {...q, id: "new"}]);
  assert.equal(JSON.stringify(loaded), saved);
  assert.equal(run.end, 1000 + 45 * 60000);
  api.submit(loaded.runs[1], run.end + 10000);
  assert.equal(loaded.runs[1].submitted, run.end);
  api.submit(run, 2000);
  api.submit(run, 5000);
  assert.equal(run.submitted, 2000);
});

test("five local slots, delayed application separate from exposure and spaced returns", () => {
  const s = api.emptyReview(), date = api.dayKey(new Date(2026, 11, 31, 23, 59));
  assert.equal(date, "2026-12-31");
  const id = api.reviewCards.at(-1).id;
  api.addReview(s, id, "missed", date);
  assert.equal(api.nextReview(s, date), id);
  for (let i = 0; i < 5; i++) {
    const next = api.nextReview(s, date);
    api.exposeReview(s, next, date);
    assert.ok(api.rateReview(s, next, i ? "knew" : "guessed", date));
  }
  assert.ok(api.validReview(JSON.parse(JSON.stringify(s))));
  assert.equal(api.nextReview(s, date), null);
  const tomorrow = "2027-01-01";
  assert.equal(api.nextReview(s, tomorrow), id);
  const r = s.cards[id];
  assert.equal(api.reviewPhase(r, tomorrow), "transfer");
  api.exposeReview(s, id, tomorrow);
  assert.equal(r.transferRating, "");
  api.rateReview(s, id, "missed", tomorrow);
  assert.equal(r.due, "2027-01-02");
  for (const gap of [3, 7, 14, 30]) {
    const day = r.due;
    let next = api.nextReview(s, day);
    while (next && next !== id) {
      assert.ok(s.cards[next].due <= day);
      api.exposeReview(s, next, day);
      api.rateReview(s, next, "knew", day);
      next = api.nextReview(s, day);
    }
    assert.equal(next, id);
    api.exposeReview(s, id, day);
    api.rateReview(s, id, "knew", day);
    assert.equal(r.transferRating, "missed");
    assert.equal(r.due, api.daysAfter(day, gap));
  }
});
