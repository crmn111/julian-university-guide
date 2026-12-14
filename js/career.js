/* Julian's University Guide — career-direction questionnaire, results and shortlist matching.
   Everything runs in the browser. Answers are stored only in this browser's localStorage
   and are never sent anywhere automatically. */
(function () {
  "use strict";

  var KEY = "julianDirectionResults.v1";
  var DRAFT = "julianDirectionDraft.v1";
  var DIRS = ["business", "entrepreneurship", "design", "hospitality"];
  var DIR_LABEL = {
    business: "Business & Management",
    entrepreneurship: "Entrepreneurship",
    design: "Design, Media & Communication",
    hospitality: "Hospitality"
  };
  var DIR_SHORT = { business: "Business", entrepreneurship: "Entrepreneurship", design: "Design & media", hospitality: "Hospitality" };
  var ADJACENT = {
    business: ["Marketing", "International business", "Luxury brand management", "Events management"],
    entrepreneurship: ["Business & innovation", "Creative business", "Social entrepreneurship", "Small-business ventures"],
    design: ["Advertising & PR", "Film & animation", "UX and interaction design", "Interior & spatial design", "Brand and visual identity"],
    hospitality: ["Tourism & destination management", "Events management", "Culinary & food business", "Hotel and resort operations"]
  };
  var COUNTRIES = { italy: "Italy", netherlands: "the Netherlands", uk: "the UK", poland: "Warsaw (Poland)" };

  /* ---------- Questionnaire definition ---------- */
  var STEPS = [
    {
      id: "scenarios", title: "Imagine this…", intro: "No right answers here. Pick the option that sounds most like you, even if none is perfect.",
      questions: [
        { id: "s1", type: "choice", text: "Free Saturday and €500. What do you do?", options: [
          { v: "a", t: "Buy supplies and shoot a short film or photo series", d: { design: 3 } },
          { v: "b", t: "Host a dinner or a small pop-up event for friends", d: { hospitality: 3 } },
          { v: "c", t: "Test a small business idea and see if people buy", d: { entrepreneurship: 3 } },
          { v: "d", t: "Invest it, or plan how a club or team could use it well", d: { business: 3 } } ] },
        { id: "s2", type: "choice", text: "Pick a project to lead at school.", options: [
          { v: "a", t: "Organise the school ball or a welcome week for new students", d: { hospitality: 2, business: 1 } },
          { v: "b", t: "Redesign the school magazine, website or social media", d: { design: 3 } },
          { v: "c", t: "Start a student-run venture, like a shop or an app", d: { entrepreneurship: 3 } },
          { v: "d", t: "Run the budget and planning for a big school event", d: { business: 3 } } ] },
        { id: "s3", type: "choice", text: "Which day would you happily repeat?", options: [
          { v: "a", t: "A day in a studio, editing, drawing or making something look great", d: { design: 3 } },
          { v: "b", t: "A day making guests feel welcome and everything run smoothly", d: { hospitality: 3 } },
          { v: "c", t: "A day pitching an idea and getting people excited about it", d: { entrepreneurship: 2, design: 1 } },
          { v: "d", t: "A day getting a team organised and seeing a plan come together", d: { business: 3 } } ] },
        { id: "s4", type: "choice", text: "A new café opens in your city. What grabs your attention first?", options: [
          { v: "a", t: "The logo, the interior and the photos on Instagram", d: { design: 3 } },
          { v: "b", t: "The atmosphere, the service and how guests are treated", d: { hospitality: 3 } },
          { v: "c", t: "How they came up with the idea and made it happen", d: { entrepreneurship: 3 } },
          { v: "d", t: "How it is run, priced and staffed", d: { business: 3 } } ] }
      ]
    },
    {
      id: "interests", title: "What pulls you in?", intro: "Rate how much each statement is like you: 1 = not like me, 5 = very much like me.",
      questions: [
        { id: "i1", type: "likert", text: "I enjoy understanding how organisations work and how to make them better.", d: { business: 1 } },
        { id: "i2", type: "likert", text: "I like coming up with ideas and turning them into something real.", d: { entrepreneurship: 1 } },
        { id: "i3", type: "likert", text: "I notice design, visuals, stories or media wherever I go.", d: { design: 1 } },
        { id: "i4", type: "likert", text: "I enjoy looking after people and making an experience feel special.", d: { hospitality: 1 } },
        { id: "i5", type: "likert", text: "Planning, budgets and strategy sound interesting to me.", d: { business: 1 } },
        { id: "i6", type: "likert", text: "I'd rather build my own project than follow someone else's plan.", d: { entrepreneurship: 1 } },
        { id: "i7", type: "likert", text: "I like expressing ideas through images, video, writing or sound.", d: { design: 1 } },
        { id: "i8", type: "likert", text: "Travel, hotels, food, events or tourism fascinate me.", d: { hospitality: 1 } }
      ]
    },
    {
      id: "energy", title: "Energy and strengths", intro: "Think about moments when time flew by, or when people came to you for help.",
      questions: [
        { id: "e1", type: "likert", text: "Leading a team towards a shared goal gives me energy.", d: { business: 1 } },
        { id: "e2", type: "likert", text: "Taking a risk on a new idea excites me more than it scares me.", d: { entrepreneurship: 1 } },
        { id: "e3", type: "likert", text: "Making something beautiful or telling a story well recharges me.", d: { design: 1 } },
        { id: "e4", type: "likert", text: "Being around people and creating a good atmosphere gives me energy.", d: { hospitality: 1 } },
        { id: "e5", type: "likert", text: "People say I'm good at organising and keeping things on track.", d: { business: 1 } },
        { id: "e6", type: "likert", text: "People say I see opportunities others miss.", d: { entrepreneurship: 1 } },
        { id: "e7", type: "likert", text: "People say I have a good eye for style, visuals or communication.", d: { design: 1 } },
        { id: "e8", type: "likert", text: "People say I'm welcoming and good at making others comfortable.", d: { hospitality: 1 } }
      ]
    },
    {
      id: "values", title: "Values and work style", intro: "Choose the side that fits you better, or the middle if it's a tie.",
      questions: [
        { id: "v1", type: "tradeoff", text: "Which matters more to you?", left: { t: "A stable role in a well-run organisation", d: { business: 2 } }, right: { t: "Freedom to build something of my own", d: { entrepreneurship: 2 } } },
        { id: "v2", type: "tradeoff", text: "Which would you rather be known for?", left: { t: "Creating experiences people enjoy", d: { hospitality: 2 } }, right: { t: "Creating messages and images people remember", d: { design: 2 } } },
        { id: "v3", type: "tradeoff", text: "On a group project, where would you rather be?", left: { t: "Up front with people: presenting, hosting, meeting clients", pref: { people: 1 } }, right: { t: "Behind the scenes: designing, planning, analysing", pref: { people: 0 } } },
        { id: "v4", type: "tradeoff", text: "How do you like to learn?", left: { t: "Hands-on: real projects, placements, studios", pref: { applied: 1 } }, right: { t: "Academic: theory, reading, essays", pref: { applied: 0 } } }
      ]
    },
    {
      id: "places", title: "Places and preferences", intro: "Where could you picture yourself studying?",
      questions: [
        { id: "p1", type: "multi", text: "Which countries or places would you consider?", options: [
          { v: "italy", t: "Italy" }, { v: "netherlands", t: "The Netherlands" }, { v: "uk", t: "United Kingdom" },
          { v: "poland", t: "Warsaw (Poland)" }, { v: "any", t: "Open to anywhere" } ] },
        { id: "p2", type: "choice", text: "What size of city suits you?", pref: "citySize", options: [
          { v: "large", t: "A big city, like London, Rome or Warsaw" },
          { v: "medium", t: "A medium-sized city" },
          { v: "small", t: "A small town or campus" },
          { v: "any", t: "No preference" } ] }
      ]
    },
    {
      id: "reflect", title: "A few reflections (optional)", optional: true, intro: "Write as much or as little as you like. These aren't scored; they help you, and anyone you talk with, understand your answers.",
      questions: [
        { id: "r1", type: "text", text: "What could you lose sleep over, in a good way? Something you'd keep thinking about." },
        { id: "r2", type: "text", text: "What would you happily do unpaid?" },
        { id: "r3", type: "text", text: "When did you last feel proud of something you made, organised or did for someone?" },
        { id: "r4", type: "text", text: "What would you definitely not want your studies or future work to be like?" }
      ]
    }
  ];

  /* ---------- Helpers ---------- */
  function $(s, r) { return (r || document).querySelector(s); }
  function $all(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function store(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function load(k) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : null; } catch (e) { return null; } }
  function drop(k) { try { localStorage.removeItem(k); } catch (e) {} }
  function root() { return document.body.getAttribute("data-root") || ""; }
  function allQuestions() { var out = []; STEPS.forEach(function (s) { s.questions.forEach(function (q) { out.push(q); }); }); return out; }

  /* ---------- Scoring ---------- */
  function maxPerDirection() {
    var max = { business: 0, entrepreneurship: 0, design: 0, hospitality: 0 };
    allQuestions().forEach(function (q) {
      if (q.type === "choice" && q.options[0].d) {
        DIRS.forEach(function (d) { max[d] += Math.max.apply(null, q.options.map(function (o) { return o.d[d] || 0; })); });
      } else if (q.type === "likert") {
        DIRS.forEach(function (d) { max[d] += 4 * (q.d[d] || 0); });
      } else if (q.type === "tradeoff") {
        DIRS.forEach(function (d) { max[d] += Math.max(q.left.d ? q.left.d[d] || 0 : 0, q.right.d ? q.right.d[d] || 0 : 0); });
      }
    });
    return max;
  }

  function score(answers) {
    var raw = { business: 0, entrepreneurship: 0, design: 0, hospitality: 0 };
    var prefs = { people: null, applied: null, citySize: null, countries: [] };
    var prefAcc = { people: [], applied: [] };
    allQuestions().forEach(function (q) {
      var a = answers[q.id];
      if (a == null || a === "") return;
      if (q.type === "choice") {
        var o = q.options.filter(function (x) { return x.v === a; })[0];
        if (!o) return;
        if (o.d) DIRS.forEach(function (d) { raw[d] += o.d[d] || 0; });
        if (q.pref === "citySize") prefs.citySize = a;
      } else if (q.type === "likert") {
        var val = Number(a);
        if (!(val >= 1 && val <= 5)) return;
        DIRS.forEach(function (d) { raw[d] += (val - 1) * (q.d[d] || 0); });
      } else if (q.type === "tradeoff") {
        var w = Number(a); // -1 left, 0 middle, 1 right
        var lw = (1 - w) / 2, rw = (1 + w) / 2;
        [q.left, q.right].forEach(function (side, idx) {
          var f = idx === 0 ? lw : rw;
          if (side.d) DIRS.forEach(function (d) { raw[d] += f * (side.d[d] || 0); });
        });
        if (q.left.pref) {
          Object.keys(q.left.pref).forEach(function (k) { prefAcc[k].push(q.left.pref[k] * lw + q.right.pref[k] * rw); });
        }
      } else if (q.type === "multi" && Array.isArray(a)) {
        prefs.countries = a.slice();
      }
    });
    ["people", "applied"].forEach(function (k) { if (prefAcc[k].length) prefs[k] = prefAcc[k][0]; });
    var max = maxPerDirection();
    var pct = {};
    DIRS.forEach(function (d) { pct[d] = max[d] ? Math.round(100 * raw[d] / max[d]) : 0; });
    var ranked = DIRS.slice().sort(function (x, y) { return pct[y] - pct[x] || DIRS.indexOf(x) - DIRS.indexOf(y); });
    return { raw: raw, pct: pct, ranked: ranked, prefs: prefs };
  }

  /* ---------- School ranking ---------- */
  var TIER_PRIOR = { top: 0.06, solid: 0.04, new: 0.03, conditional: 0, reach: -0.04 };

  function rankSchools(res) {
    var schools = (window.JULIAN_SCHOOLS || []).slice();
    var sum = DIRS.reduce(function (s, d) { return s + res.pct[d]; }, 0) || 1;
    var share = {};
    DIRS.forEach(function (d) { share[d] = res.pct[d] / sum; });
    var countries = (res.prefs.countries || []).filter(function (c) { return c !== "any"; });
    var anyCountry = !countries.length || (res.prefs.countries || []).indexOf("any") >= 0;

    return schools.map(function (s) {
      var wsum = DIRS.reduce(function (a, d) { return a + s.directions[d]; }, 0) || 1;
      var dir = DIRS.reduce(function (a, d) { return a + share[d] * (s.directions[d] / wsum); }, 0);
      var dirMax = 0.25; dir = Math.min(1, dir / 0.6); // spread scores; 0.6 ~= fully aligned
      var country = anyCountry ? 0.6 : (countries.indexOf(s.countryKey) >= 0 ? 1 : 0.15);
      var cs = res.prefs.citySize, city = 0.6;
      if (cs && cs !== "any") {
        if (cs === s.citySize) city = 1;
        else if (cs === "small" && s.citySize === "medium") city = 0.6;
        else if (cs === "medium" && s.citySize !== "medium") city = 0.5;
        else city = 0.3;
      }
      var people = res.prefs.people == null ? 0.6 : 1 - Math.abs(res.prefs.people - s.peopleFacing);
      var applied = res.prefs.applied == null ? 0.6 : 1 - Math.abs(res.prefs.applied - s.applied);
      var total = 0.58 * dir + 0.16 * country + 0.10 * city + 0.08 * people + 0.08 * applied + (TIER_PRIOR[s.tier] || 0);
      if (s.tier === "reach") total -= 0.05; // keep the reach option from jumping ahead of realistic fits

      // why this matches
      var contrib = DIRS.map(function (d) { return { d: d, v: share[d] * s.directions[d] }; }).sort(function (a, b) { return b.v - a.v; });
      var best = contrib[0];
      var why = [];
      if (best.v > 0 && s.directions[best.d] >= 1.5) why.push("strong in " + DIR_SHORT[best.d] + ", one of your top directions");
      else if (best.v > 0) why.push("some " + DIR_SHORT[best.d] + " content");
      else why.push("limited overlap with your top directions");
      if (!anyCountry) why.push(countries.indexOf(s.countryKey) >= 0 ? "in " + COUNTRIES[s.countryKey] : "outside your chosen places");
      if (cs && cs !== "any" && cs === s.citySize) why.push((cs === "medium" ? "medium-sized" : cs) + " city");
      if (res.prefs.people != null && res.prefs.people >= 0.75 && s.peopleFacing >= 0.8) why.push("people-facing work");
      if (res.prefs.people != null && res.prefs.people <= 0.25 && s.peopleFacing <= 0.3) why.push("more behind-the-scenes creative work");
      if (res.prefs.applied != null && res.prefs.applied >= 0.75 && s.applied >= 0.8) why.push("hands-on, applied learning");
      return { school: s, score: total, dirMatch: dir, why: why.join(" · ") };
    }).sort(function (a, b) { return b.score - a.score || a.school.defaultOrder - b.school.defaultOrder; });
  }

  function tierClass(t) { return t === "top" ? " ok" : (t === "conditional" || t === "reach" ? " warn" : ""); }
  function cardClass(t) { return t === "reach" || t === "conditional" || t === "new" ? " amber" : " teal"; }

  function renderCard(item, rank, matched) {
    var s = item.school;
    var flags = (s.entryFlags || []).map(function (f) {
      var warn = /blocker|Reach|portfolio/i.test(f);
      return '<span class="pill' + (warn ? " warn" : "") + '">' + esc(f) + "</span>";
    }).join(" ");
    return '<article class="card' + cardClass(s.tier) + ' match-card" data-school="' + s.id + '">' +
      '<div class="pill-row"><span class="pill' + tierClass(s.tier) + '">' + esc(s.tierLabel) + "</span>" +
      (matched ? '<span class="pill match-badge">Matched to your answers · #' + rank + "</span>" : "") + "</div>" +
      '<h3><a href="' + root() + "universities/" + s.page + '">' + esc(s.name) + "</a></h3>" +
      '<p class="card-meta">' + s.meta.map(function (m) { return "<span>" + esc(m) + "</span>"; }).join("") + "</p>" +
      "<p><strong>" + esc(s.programmes) + ".</strong> " + esc(s.blurb) + "</p>" +
      (matched ? '<p class="why"><strong>Why this matches:</strong> ' + esc(item.why) + ".</p>" : "") +
      (flags ? '<p class="flag-row">' + flags + "</p>" : "") +
      "</article>";
  }

  function resultsBar(res, ranked) {
    var top = res.ranked.slice(0, 2).map(function (d) { return DIR_LABEL[d]; }).join(" and ");
    return '<div class="match-banner card teal" role="status">' +
      '<div><strong>Matched to your answers.</strong> Your strongest directions: ' + esc(top) + '. ' +
      'Schools are re-ordered by fit with your answers and preferences. Nothing is removed: reach options and possible entry blockers stay visible and flagged.</div>' +
      '<div class="btn-row"><a class="btn btn-indigo btn-sm" href="' + root() + 'questionnaire.html">See my results</a>' +
      '<a class="btn btn-outline btn-sm" href="' + root() + 'questionnaire.html?retake=1">Retake</a>' +
      '<button class="btn btn-outline btn-sm" type="button" data-clear-results>Clear my results</button></div></div>';
  }

  function applyShortlist() {
    var target = $("[data-shortlist]");
    if (!target) return;
    var res = load(KEY);
    var isHome = target.getAttribute("data-shortlist") === "home";
    if (!res || !res.pct) return; // default curated order stays
    var ranked = rankSchools(res);
    var limit = isHome ? 6 : ranked.length;
    var html = resultsBar(res, ranked) + '<div class="grid-3 matched-grid">' +
      ranked.slice(0, limit).map(function (it, i) { return renderCard(it, i + 1, true); }).join("") + "</div>";
    if (isHome) html += '<p class="note">Showing your top ' + limit + ' matches. <a href="' + root() + 'universities/index.html">See the full matched shortlist</a>.</p>';
    target.innerHTML = html;
    $all("[data-default-shortlist]").forEach(function (el) { el.hidden = true; });
    var c = $("[data-clear-results]", target);
    if (c) c.addEventListener("click", function () { drop(KEY); drop(DRAFT); location.reload(); });
  }

  /* ---------- Questionnaire UI ---------- */
  var state = { step: 0, answers: {}, started: false };

  function answered(q) {
    var a = state.answers[q.id];
    if (q.type === "text") return true;
    if (q.type === "multi") return Array.isArray(a) && a.length > 0;
    return a != null && a !== "";
  }
  function stepComplete(i) { return STEPS[i].questions.every(answered); }
  function countDone() { var n = 0; for (var i = 0; i < STEPS.length; i++) if (stepComplete(i)) n++; return n; }

  function renderProgress() {
    var n = STEPS.length;
    var done = countDone();
    var pct = Math.round(100 * state.step / n);
    return '<div class="q-progress"><div class="q-progress-meta"><span>Step ' + (state.step + 1) + " of " + n + '</span><span>' + done + " of " + n + ' sections done</span></div>' +
      '<div class="q-progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="' + n + '" aria-valuenow="' + state.step + '" aria-label="Questionnaire progress"><div class="q-progress-fill" style="width:' + pct + '%"></div></div>' +
      '<ol class="q-steps">' + STEPS.map(function (s, i) { return '<li class="' + (i === state.step ? "current" : stepComplete(i) ? "done" : "") + '"><button type="button" data-goto="' + i + '">' + esc(s.title.replace(" (optional)", "")) + "</button></li>"; }).join("") + "</ol></div>";
  }

  function renderQuestion(q) {
    var a = state.answers[q.id];
    var h = '<fieldset class="q-item" data-q="' + q.id + '"><legend>' + esc(q.text) + "</legend>";
    if (q.type === "choice") {
      h += '<div class="q-options">' + q.options.map(function (o) {
        return '<label class="q-option' + (a === o.v ? " selected" : "") + '"><input type="radio" name="' + q.id + '" value="' + o.v + '"' + (a === o.v ? " checked" : "") + "><span>" + esc(o.t) + "</span></label>";
      }).join("") + "</div>";
    } else if (q.type === "multi") {
      var arr = Array.isArray(a) ? a : [];
      h += '<div class="q-options q-chips">' + q.options.map(function (o) {
        return '<label class="q-option' + (arr.indexOf(o.v) >= 0 ? " selected" : "") + '"><input type="checkbox" name="' + q.id + '" value="' + o.v + '"' + (arr.indexOf(o.v) >= 0 ? " checked" : "") + "><span>" + esc(o.t) + "</span></label>";
      }).join("") + "</div>";
    } else if (q.type === "likert") {
      h += '<div class="q-likert" role="radiogroup">';
      for (var v = 1; v <= 5; v++) {
        h += '<label class="q-dot' + (Number(a) === v ? " selected" : "") + '"><input type="radio" name="' + q.id + '" value="' + v + '"' + (Number(a) === v ? " checked" : "") + '><span>' + v + "</span></label>";
      }
      h += '</div><div class="q-likert-labels"><span>Not like me</span><span>Very much like me</span></div>';
    } else if (q.type === "tradeoff") {
      var opts = [{ v: -1, t: q.left.t }, { v: -0.5, t: "Mostly left" }, { v: 0, t: "Both / tie" }, { v: 0.5, t: "Mostly right" }, { v: 1, t: q.right.t }];
      h += '<div class="q-trade">' + opts.map(function (o, i) {
        var sel = a != null && Number(a) === o.v;
        var label = i === 1 ? "Leaning left" : i === 3 ? "Leaning right" : o.t;
        return '<label class="q-trade-opt' + (sel ? " selected" : "") + (i === 0 || i === 4 ? " side" : "") + '"><input type="radio" name="' + q.id + '" value="' + o.v + '"' + (sel ? " checked" : "") + '><span>' + esc(label) + "</span></label>";
      }).join("") + "</div>";
    } else if (q.type === "text") {
      h += '<textarea name="' + q.id + '" rows="3" maxlength="600" placeholder="Optional">' + esc(a || "") + "</textarea>";
    }
    return h + "</fieldset>";
  }

  function renderStep() {
    var app = $("#career-app");
    var s = STEPS[state.step];
    var last = state.step === STEPS.length - 1;
    app.innerHTML = renderProgress() +
      '<section class="card q-step" aria-labelledby="step-title"><h2 id="step-title" tabindex="-1">' + esc(s.title) + '</h2><p class="sub">' + esc(s.intro) + "</p>" +
      s.questions.map(renderQuestion).join("") +
      '<p class="q-error" id="q-error" hidden>Please answer each question in this step before continuing. The reflection step can be skipped.</p>' +
      '<div class="q-nav">' +
      (state.step > 0 ? '<button class="btn btn-outline" type="button" data-prev>Back</button>' : "<span></span>") +
      '<button class="btn btn-indigo" type="button" data-next>' + (last ? "See my results" : "Next") + "</button></div></section>";
    store(DRAFT, { step: state.step, answers: state.answers });
  }

  function renderIntro() {
    var app = $("#career-app");
    var saved = load(KEY);
    var draft = load(DRAFT);
    app.innerHTML = '<section class="card teal q-intro"><h2>Discover your direction</h2>' +
      "<p>Not sure yet what you want to study? This short questionnaire helps you explore what you enjoy and what gives you energy. It takes about 7–10 minutes, and your answers stay in this browser.</p>" +
      '<ul class="plain"><li>Six short steps: scenarios, interests, energy and strengths, values and work style, places, and optional reflections.</li>' +
      "<li>At the end you get a direction profile across business &amp; management, entrepreneurship, design, media &amp; communication, and hospitality.</li>" +
      "<li>The university shortlist on this site is then re-ordered to match your answers.</li></ul>" +
      '<p class="note">This is a reflective tool to help you think, not a validated psychometric test and not a verdict on your future.</p>' +
      '<div class="btn-row">' +
      (saved ? '<a class="btn btn-indigo" href="#results" data-show-results>See my saved results</a><button class="btn btn-outline" type="button" data-retake>Retake</button><button class="btn btn-outline" type="button" data-clear-results>Clear my results</button>'
             : '<button class="btn btn-indigo" type="button" data-start>' + (draft && draft.answers && Object.keys(draft.answers).length ? "Continue where I left off" : "Start the questionnaire") + "</button>" +
               (draft && draft.answers && Object.keys(draft.answers).length ? '<button class="btn btn-outline" type="button" data-restart>Start over</button>' : "")) +
      "</div></section>";
  }

  function summaryText(res) {
    var lines = ["Julian's direction questionnaire — results summary", ""];
    lines.push("Direction profile:");
    res.ranked.forEach(function (d) { lines.push("- " + DIR_LABEL[d] + ": " + res.pct[d] + "%"); });
    var p = res.prefs, pl = [];
    var cs = (res.answers && res.answers.countries) || p.countries || [];
    if (cs.length) pl.push("places: " + cs.map(function (c) { return c === "any" ? "open to anywhere" : COUNTRIES[c] || c; }).join(", "));
    if (p.citySize) pl.push("city size: " + ({ large: "big city", medium: "medium-sized city", small: "small town", any: "no preference" }[p.citySize]));
    if (p.people != null) pl.push("people-facing vs behind the scenes: " + (p.people > 0.5 ? "people-facing" : p.people < 0.5 ? "behind the scenes" : "balanced"));
    if (p.applied != null) pl.push("learning style: " + (p.applied > 0.5 ? "hands-on / applied" : p.applied < 0.5 ? "academic" : "balanced"));
    if (pl.length) lines.push("", "Preferences: " + pl.join("; "));
    var ranked = rankSchools(res).slice(0, 5);
    lines.push("", "Top matched schools on the site:");
    ranked.forEach(function (it, i) { lines.push((i + 1) + ". " + it.school.name + " (" + it.school.tierLabel + ")"); });
    var refl = [];
    STEPS[STEPS.length - 1].questions.forEach(function (q) { var a = res.answers && res.answers[q.id]; if (a) refl.push("- " + q.text + "\n  " + a); });
    if (refl.length) lines.push("", "Reflections:", refl.join("\n"));
    lines.push("", "Reflective tool, not a validated psychometric test.");
    return lines.join("\n");
  }

  function bars(res) {
    return '<div class="bars">' + res.ranked.map(function (d, i) {
      return '<div class="bar-row"><span class="bar-label">' + esc(DIR_LABEL[d]) + '</span><span class="bar-track"><span class="bar-fill d-' + d + (i === 0 ? " top" : "") + '" style="width:' + res.pct[d] + '%"></span></span><span class="bar-val">' + res.pct[d] + "%</span></div>";
    }).join("") + "</div>";
  }

  function prefSummary(res) {
    var p = res.prefs, out = [];
    var cs = p.countries || [];
    out.push(["Places", cs.length ? cs.map(function (c) { return c === "any" ? "Open to anywhere" : COUNTRIES[c] || c; }).join(", ") : "Not answered"]);
    out.push(["City size", p.citySize ? { large: "Big city", medium: "Medium-sized city", small: "Small town or campus", any: "No preference" }[p.citySize] : "Not answered"]);
    out.push(["People", p.people == null ? "Not answered" : p.people > 0.5 ? "More people-facing" : p.people < 0.5 ? "More behind the scenes" : "Balanced"]);
    out.push(["Learning style", p.applied == null ? "Not answered" : p.applied > 0.5 ? "Hands-on, applied" : p.applied < 0.5 ? "More academic" : "Balanced"]);
    return '<dl class="fact-grid pref-grid">' + out.map(function (x) { return '<div class="fact"><dt>' + esc(x[0]) + "</dt><dd>" + esc(x[1]) + "</dd></div>"; }).join("") + "</dl>";
  }

  function renderResults() {
    var res = load(KEY);
    var app = $("#career-app");
    if (!res) { renderIntro(); return; }
    var ranked = rankSchools(res);
    var top = res.ranked[0], second = res.ranked[1];
    var close = res.pct[top] - res.pct[second] <= 8;
    var adjacent = [];
    [top, second].forEach(function (d) { ADJACENT[d].forEach(function (f) { if (adjacent.indexOf(f) < 0) adjacent.push(f); }); });
    var refl = STEPS[STEPS.length - 1].questions.filter(function (q) { return res.answers && res.answers[q.id]; });
    var summary = summaryText(res);
    var mailto = "mailto:julianthegroot@gmail.com?cc=deejay1111%40gmail.com&subject=" + encodeURIComponent("My direction questionnaire results") + "&body=" + encodeURIComponent(summary + "\n");

    app.innerHTML = '<div id="results" class="results">' +
      '<section class="card teal"><p class="kicker-dark">Your direction profile</p><h2>Your results</h2>' + bars(res) +
      "<p>Your strongest direction right now is <strong>" + esc(DIR_LABEL[top]) + "</strong>" + (close ? ", close to <strong>" + esc(DIR_LABEL[second]) + "</strong>" : ", followed by <strong>" + esc(DIR_LABEL[second]) + "</strong>") + ". Mixing directions is completely normal.</p>" +
      '<div class="card amber note-card"><strong>This is a starting point, not a verdict.</strong> Your interests can change, and one result doesn\'t decide anything. Use it to start conversations and to explore programmes with an open mind.</div></section>' +
      '<section class="section"><div class="section-head"><h2 class="teal">Your preferences</h2></div>' + prefSummary(res) + "</section>" +
      '<section class="section"><div class="section-head"><h2>Adjacent fields to explore</h2></div><div class="card"><p>If you like ' + esc(DIR_SHORT[top]) + " or " + esc(DIR_SHORT[second]) + ', these related fields may be worth a look:</p><p class="flag-row">' + adjacent.map(function (f) { return '<span class="pill">' + esc(f) + "</span>"; }).join(" ") + "</p></div></section>" +
      (refl.length ? '<section class="section"><div class="section-head"><h2 class="amber">Your reflections</h2></div><div class="card amber">' + refl.map(function (q) { return "<p><strong>" + esc(q.text) + "</strong><br>" + esc(res.answers[q.id]).replace(/\n/g, "<br>") + "</p>"; }).join("") + "</div></section>" : "") +
      '<section class="section"><div class="section-head"><h2 class="teal">Schools matched to your answers</h2><a href="universities/index.html">Full shortlist</a></div>' +
      '<div class="grid-3 matched-grid">' + ranked.slice(0, 6).map(function (it, i) { return renderCard(it, i + 1, true); }).join("") + "</div>" +
      '<p class="note">Reach options and possible entry blockers stay visible and flagged. “May qualify to apply” does not imply admission.</p></section>' +
      '<section class="section"><div class="section-head"><h2>Talk it through</h2></div><div class="card"><ul class="plain">' +
      "<li>Which result surprised you, and which felt obviously right?</li>" +
      "<li>Look at two programme pages from your top matches. What excites you, and what doesn't?</li>" +
      "<li>Discuss your answers with your school counselor or someone who knows you well. They may spot strengths you underrate.</li>" +
      "<li>Try a taster: an open day, a short project, or talking to a student in that field.</li></ul></div></section>" +
      '<section class="cta-band" aria-labelledby="send-title"><p class="cta-title" id="send-title">Share your results</p>' +
      "<p>This website can't store or send answers by itself. “Send my results” opens an email in your own mail app with a short summary. Nothing is sent unless you press send yourself.</p>" +
      '<div class="btn-row center"><a class="btn btn-indigo" id="send-results" href="' + esc(mailto) + '">Send my results</a><button class="btn btn-outline" type="button" id="copy-results">Copy summary</button></div>' +
      '<details class="summary-details"><summary>Show the summary</summary><pre id="summary-text">' + esc(summary) + "</pre></details>" +
      '<p class="note" id="copy-status" aria-live="polite"></p></section>' +
      '<section class="card gray disclaimer"><strong>Disclaimer:</strong> This questionnaire is a reflective tool to support exploration and discussion. It is not a validated psychometric test, and it does not measure ability or predict success. Results describe your answers today.</section>' +
      '<div class="btn-row"><button class="btn btn-outline" type="button" data-retake>Retake</button><button class="btn btn-outline" type="button" data-clear-results>Clear my results</button><a class="btn btn-indigo" href="universities/index.html">See the matched shortlist</a></div></div>';

    var copy = $("#copy-results");
    if (copy) copy.addEventListener("click", function () {
      var st = $("#copy-status");
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(summary).then(function () { st.textContent = "Summary copied."; }, function () { st.textContent = "Couldn't copy. Open “Show the summary” and copy it manually."; });
      } else { st.textContent = "Open “Show the summary” and copy it manually."; }
    });
  }

  function bindApp() {
    var app = $("#career-app");
    if (!app) return;
    app.addEventListener("change", function (e) {
      var t = e.target;
      if (!t.name) return;
      var q = allQuestions().filter(function (x) { return x.id === t.name; })[0];
      if (!q) return;
      if (q.type === "multi") {
        var vals = $all('input[name="' + q.id + '"]:checked', app).map(function (i) { return i.value; });
        if (t.value === "any" && t.checked) { vals = ["any"]; }
        else { vals = vals.filter(function (v) { return v !== "any"; }); }
        state.answers[q.id] = vals;
        $all('input[name="' + q.id + '"]', app).forEach(function (i) { i.checked = vals.indexOf(i.value) >= 0; i.parentNode.classList.toggle("selected", i.checked); });
      } else if (q.type === "text") {
        state.answers[q.id] = t.value;
      } else {
        state.answers[q.id] = q.type === "tradeoff" || q.type === "likert" ? Number(t.value) : t.value;
        $all('input[name="' + q.id + '"]', app).forEach(function (i) { i.parentNode.classList.toggle("selected", i.checked); });
      }
      store(DRAFT, { step: state.step, answers: state.answers });
    });
    app.addEventListener("input", function (e) {
      if (e.target.tagName === "TEXTAREA") { state.answers[e.target.name] = e.target.value; store(DRAFT, { step: state.step, answers: state.answers }); }
    });
    app.addEventListener("click", function (e) {
      var b = e.target.closest("button, a");
      if (!b) return;
      if (b.hasAttribute("data-start")) {
        var d = load(DRAFT);
        if (d && d.answers) { state.answers = d.answers; state.step = Math.min(d.step || 0, STEPS.length - 1); }
        renderStep(); focusStep();
      } else if (b.hasAttribute("data-restart")) {
        drop(DRAFT); state = { step: 0, answers: {} }; renderStep(); focusStep();
      } else if (b.hasAttribute("data-next")) {
        if (!stepComplete(state.step)) { $("#q-error").hidden = false; return; }
        if (state.step < STEPS.length - 1) { state.step++; renderStep(); focusStep(); }
        else { finish(); }
      } else if (b.hasAttribute("data-prev")) {
        state.step = Math.max(0, state.step - 1); renderStep(); focusStep();
      } else if (b.hasAttribute("data-goto")) {
        var g = Number(b.getAttribute("data-goto"));
        if (g > state.step && !stepComplete(state.step)) { $("#q-error").hidden = false; return; }
        state.step = g; renderStep(); focusStep();
      } else if (b.hasAttribute("data-retake")) {
        drop(DRAFT); var prev = load(KEY); state = { step: 0, answers: prev && prev.answers ? prev.answers : {} }; renderStep(); focusStep();
      } else if (b.hasAttribute("data-clear-results")) {
        drop(KEY); drop(DRAFT); state = { step: 0, answers: {} }; renderIntro();
      } else if (b.hasAttribute("data-show-results")) {
        e.preventDefault(); renderResults();
      }
    });
  }
  function focusStep() { var h = $("#step-title"); if (h) { h.focus({ preventScroll: true }); $("#career-app").scrollIntoView({ block: "start" }); } }

  function finish() {
    var res = score(state.answers);
    res.answers = state.answers;
    res.completedAt = new Date().toISOString();
    store(KEY, res);
    drop(DRAFT);
    renderResults();
    var r = $("#results"); if (r) r.scrollIntoView({ block: "start" });
  }

  function initQuestionnaire() {
    if (!$("#career-app")) return;
    bindApp();
    var params = new URLSearchParams(location.search);
    if (params.get("retake") === "1") { var prev = load(KEY); state = { step: 0, answers: prev && prev.answers ? prev.answers : {} }; renderStep(); return; }
    if (location.hash === "#results" && load(KEY)) { renderResults(); return; }
    var draft = load(DRAFT);
    if (!load(KEY) && draft && draft.answers && Object.keys(draft.answers).length) { state.answers = draft.answers; state.step = Math.min(draft.step || 0, STEPS.length - 1); renderStep(); return; }
    if (load(KEY)) { renderResults(); return; }
    renderIntro();
  }

  window.JulianCareer = { score: score, rankSchools: rankSchools, summaryText: summaryText, KEY: KEY };
  document.addEventListener("DOMContentLoaded", function () { initQuestionnaire(); applyShortlist(); });
})();
