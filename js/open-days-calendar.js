/* Open days: month-grid calendar view + List/Calendar toggle.
   Reads window.JULIAN_OPEN_DAYS (js/open-days-data.js), the same data the list and .ics are built from.
   No external libraries. */
(function () {
  "use strict";
  var DATA = window.JULIAN_OPEN_DAYS;
  var root = document.getElementById("od-calendar");
  if (!DATA || !root) return;
  var EVENTS = (DATA.events || []).slice().sort(function (a, b) {
    return (a.date + (a.start || "00:00")).localeCompare(b.date + (b.start || "00:00"));
  });
  var MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var DOW = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  var SHORT = {
    "hotelschool-the-hague": "Hotelschool The Hague",
    "hmsm-maastricht": "Maastricht",
    "buas": "BUas",
    "john-cabot": "John Cabot",
    "richmond": "Richmond",
    "nhl-stenden": "NHL Stenden",
    "pjatk": "PJATK",
    "regents": "Regent's"
  };
  var RANGE_START = { y: 2026, m: 11 }; // December 2026
  var RANGE_END = { y: 2027, m: 8 };    // September 2027

  function ym(e) { var p = e.date.split("-"); return { y: +p[0], m: +p[1] - 1, d: +p[2] }; }
  function idx(o) { return o.y * 12 + o.m; }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function iso(y, m, d) { return y + "-" + pad(m + 1) + "-" + pad(d); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function isOnline(e) { return e.kind !== "Open day"; }

  // ---- time zone conversion to Europe/Warsaw (no libraries) ----
  function tzOffset(ms, tz) {
    var f = new Intl.DateTimeFormat("en-US", { timeZone: tz, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit" });
    var p = {};
    f.formatToParts(new Date(ms)).forEach(function (x) { p[x.type] = x.value; });
    var asUTC = Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour % 24, +p.minute, +p.second);
    return asUTC - ms;
  }
  function zonedToUtc(y, m, d, hh, mm, tz) {
    var guess = Date.UTC(y, m, d, hh, mm);
    var off = tzOffset(guess, tz);
    var t = guess - off;
    var off2 = tzOffset(t, tz);
    return off2 === off ? t : guess - off2;
  }
  function warsawParts(ms) {
    var f = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Warsaw", hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", weekday: "short" });
    var p = {};
    f.formatToParts(new Date(ms)).forEach(function (x) { p[x.type] = x.value; });
    return { y: +p.year, m: +p.month, d: +p.day, hm: pad(+p.hour % 24) + ":" + p.minute, wd: p.weekday };
  }
  function instant(e, t) {
    var p = ym(e), hm = t.split(":");
    return zonedToUtc(p.y, p.m, p.d, +hm[0], +hm[1], e.tz);
  }
  // Returns { chip: short label, full: detail label, warsawDate: "YYYY-MM-DD" of the start in Warsaw }
  function times(e) {
    var p = ym(e);
    if (!e.start) return { chip: "All day", full: "All day (time not published by the school)", warsawDate: e.date, allDay: true };
    var s = warsawParts(instant(e, e.start));
    var en = e.end ? warsawParts(instant(e, e.end)) : null;
    var range = s.hm + (en ? "–" + en.hm : "");
    var crossDay = s.y !== p.y || s.m !== p.m + 1 || s.d !== p.d;
    var full = range + " Europe/Warsaw";
    if (crossDay) full += " on " + s.wd + " " + s.d + " " + MONTHS[s.m - 1].slice(0, 3);
    var TZN = { "Europe/Amsterdam": "CET", "Europe/Rome": "CET", "Europe/London": "UK time", "America/New_York": "US Eastern time" };
    var listed = e.start + (e.end ? "–" + e.end : "") + " " + (TZN[e.tz] || e.tz);
    if (e.tz !== "Europe/Warsaw" && e.tz !== "Europe/Amsterdam" && e.tz !== "Europe/Rome") full += " (listed by the school as " + listed + ")";
    return { chip: s.hm + (crossDay ? " (+1 day)" : ""), full: full, warsawDate: s.y + "-" + pad(s.m) + "-" + pad(s.d), crossDay: crossDay };
  }

  function fmtLong(dstr) {
    var p = dstr.split("-");
    var d = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2]));
    var wd = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][d.getUTCDay()];
    return wd + " " + (+p[2]) + " " + MONTHS[+p[1] - 1] + " " + p[0];
  }

  // ---- state ----
  var first = EVENTS.length ? ym(EVENTS[0]) : { y: 2027, m: 0 };
  var cur = { y: first.y, m: first.m };
  var selected = null;

  var head = root.querySelector(".odc-head");
  var title = root.querySelector(".odc-title");
  var prevBtn = root.querySelector(".odc-prev");
  var nextBtn = root.querySelector(".odc-next");
  var grid = root.querySelector(".odc-grid");
  var agenda = root.querySelector(".odc-agenda");
  var details = root.querySelector(".odc-details");
  var count = root.querySelector(".odc-count");

  function eventsInMonth(y, m) {
    return EVENTS.filter(function (e) { var p = ym(e); return p.y === y && p.m === m; });
  }

  function chip(e, longLabel) {
    var t = times(e);
    var label = (SHORT[e.page] || e.school) + (longLabel ? " — " + e.title : "");
    return '<button type="button" class="odc-chip ' + (isOnline(e) ? "is-online" : "is-campus") + (selected === e.id ? " is-selected" : "") +
      '" data-id="' + esc(e.id) + '" aria-pressed="' + (selected === e.id ? "true" : "false") + '" title="' + esc(e.school + " — " + e.title) + '">' +
      '<span class="odc-chip-time">' + esc(t.chip) + '</span> <span class="odc-chip-name">' + esc(label) + "</span></button>";
  }

  function renderGrid() {
    var y = cur.y, m = cur.m;
    var firstDow = (new Date(Date.UTC(y, m, 1)).getUTCDay() + 6) % 7; // Monday = 0
    var days = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
    var byDate = {};
    eventsInMonth(y, m).forEach(function (e) { (byDate[e.date] = byDate[e.date] || []).push(e); });
    var h = '<table class="odc-table" aria-label="' + MONTHS[m] + " " + y + '"><thead><tr>';
    DOW.forEach(function (d) { h += '<th scope="col"><abbr title="' + d + '">' + d + "</abbr></th>"; });
    h += "</tr></thead><tbody><tr>";
    var cell = 0;
    for (var i = 0; i < firstDow; i++, cell++) h += '<td class="odc-day is-empty" aria-hidden="true"></td>';
    for (var d = 1; d <= days; d++) {
      var key = iso(y, m, d);
      var evs = byDate[key] || [];
      h += '<td class="odc-day' + (evs.length ? " has-events" : "") + '"><span class="odc-num">' + d + "</span>" +
        (evs.length ? '<div class="odc-chips">' + evs.map(function (e) { return chip(e, false); }).join("") + "</div>" : "") + "</td>";
      cell++;
      if (cell % 7 === 0 && d !== days) h += "</tr><tr>";
    }
    while (cell % 7 !== 0) { h += '<td class="odc-day is-empty" aria-hidden="true"></td>'; cell++; }
    h += "</tr></tbody></table>";
    grid.innerHTML = h;
  }

  function renderAgenda() {
    var evs = eventsInMonth(cur.y, cur.m);
    if (!evs.length) { agenda.innerHTML = '<p class="note">No open days or info sessions listed for ' + MONTHS[cur.m] + " " + cur.y + ".</p>"; return; }
    var h = '<ol class="odc-agenda-list">';
    var lastDate = "";
    evs.forEach(function (e) {
      if (e.date !== lastDate) { h += '<li class="odc-agenda-date">' + esc(fmtLong(e.date)) + "</li>"; lastDate = e.date; }
      h += '<li class="odc-agenda-item">' + chip(e, true) + "</li>";
    });
    agenda.innerHTML = h + "</ol>";
  }

  function renderDetails() {
    var e = EVENTS.filter(function (x) { return x.id === selected; })[0];
    if (!e) {
      details.innerHTML = '<p class="note odc-hint">Select an event in the calendar to see its details, source link and calendar download.</p>';
      return;
    }
    var t = times(e);
    details.innerHTML =
      '<div class="card ' + (isOnline(e) ? "" : "teal") + ' odc-detail-card">' +
      '<p class="card-meta"><span>' + esc(fmtLong(e.date)) + '</span><span class="pill ' + (isOnline(e) ? "" : "ok") + '">' + esc(e.kind) + "</span></p>" +
      '<h3 id="odc-detail-title">' + esc(e.school) + " — " + esc(e.title) + "</h3>" +
      '<dl class="odc-dl"><dt>Time</dt><dd>' + esc(t.full) + "</dd>" +
      "<dt>Where</dt><dd>" + esc(e.location) + "</dd></dl>" +
      (e.note ? '<p class="note">' + esc(e.note) + "</p>" : "") +
      '<p class="card-links"><a href="universities/' + esc(e.page) + '.html">School page</a> · <a href="' + esc(e.source) + '" rel="noopener noreferrer">Official source</a> · ' +
      '<a class="btn btn-indigo odc-ics" href="open-days/' + esc(e.id) + '.ics" download>Add to calendar (.ics)</a></p>' +
      '<p class="note">Please verify on the school\'s site before booking.</p></div>';
  }

  function render() {
    title.textContent = MONTHS[cur.m] + " " + cur.y;
    var n = eventsInMonth(cur.y, cur.m).length;
    count.textContent = n + (n === 1 ? " event" : " events") + " this month";
    prevBtn.disabled = idx(cur) <= idx(RANGE_START);
    nextBtn.disabled = idx(cur) >= idx(RANGE_END);
    renderGrid();
    renderAgenda();
    renderDetails();
  }
  function move(delta) {
    var i = idx(cur) + delta;
    if (i < idx(RANGE_START) || i > idx(RANGE_END)) return;
    cur = { y: Math.floor(i / 12), m: i % 12 };
    render();
  }
  prevBtn.addEventListener("click", function () { move(-1); });
  nextBtn.addEventListener("click", function () { move(1); });
  root.addEventListener("click", function (ev) {
    var b = ev.target.closest ? ev.target.closest(".odc-chip") : null;
    if (!b) return;
    selected = b.getAttribute("data-id");
    renderGrid();
    renderAgenda();
    renderDetails();
    var again = root.querySelector('.odc-chip[data-id="' + selected + '"]');
    // keep focus on the chip that was clicked (grid or agenda, whichever is visible)
    var visible = Array.prototype.filter.call(root.querySelectorAll('.odc-chip[data-id="' + selected + '"]'), function (x) { return x.offsetParent !== null; })[0] || again;
    if (visible) visible.focus({ preventScroll: true });
    if (window.matchMedia("(max-width: 700px)").matches) details.scrollIntoView({ block: "nearest", behavior: "smooth" });
  });

  // ---- List / Calendar toggle ----
  var toggle = document.getElementById("od-view-toggle");
  var calView = document.getElementById("od-calendar-view");
  var listView = document.getElementById("od-list-view");
  function setView(v, updateHash) {
    if (["both", "list", "calendar"].indexOf(v) < 0) v = "both";
    if (calView) calView.hidden = v === "list";
    if (listView) listView.hidden = v === "calendar";
    if (toggle) Array.prototype.forEach.call(toggle.querySelectorAll("button[data-view]"), function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-view") === v ? "true" : "false");
    });
    document.body.setAttribute("data-od-view", v);
    if (updateHash && window.history && history.replaceState) history.replaceState(null, "", v === "both" ? location.pathname + location.search : "#" + v);
  }
  if (toggle) {
    toggle.hidden = false;
    toggle.addEventListener("click", function (ev) {
      var b = ev.target.closest("button[data-view]");
      if (b) setView(b.getAttribute("data-view"), true);
    });
  }
  var h = (location.hash || "").replace("#", "");
  setView(h === "list" || h === "calendar" ? h : "both", false);
  window.addEventListener("hashchange", function () {
    var x = (location.hash || "").replace("#", "");
    setView(x === "list" || x === "calendar" ? x : "both", false);
  });

  root.hidden = false;
  render();
  root.setAttribute("data-ready", "true");
})();
