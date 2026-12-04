// Keeps the pages live with real readings from this server:
// - Figure 1's "Run test" sends a real GET /api/v1/health, and the path inks
//   in only once the response is back; the round trip goes into Table 2;
// - Table 2, Table 3 and the kit's status line poll /api/v1/stats, and the
//   uptime clock ticks between polls;
// - the install line copies.
// Everything pauses while the tab is hidden. Without JS the pages are complete.
(function () {
  var POLL_MS = 5000;
  var STEP_MS = 90;
  var reduced = matchMedia('(prefers-reduced-motion: reduce)');

  function plural(n, word) {
    return n === 1 ? '1 ' + word : n + ' ' + word + 's';
  }

  function clock(s) {
    var m = Math.floor(s / 60) % 60;
    var sec = s % 60;
    return Math.floor(s / 3600) + ':' + (m < 10 ? '0' : '') + m + ':' + (sec < 10 ? '0' : '') + sec;
  }

  // ---- Figure 1: the test -------------------------------------------------
  var send = document.getElementById('send');
  var out = document.getElementById('rtt');
  var rttCell = document.getElementById('rtt-cell');
  var said = document.getElementById('rtt-status');
  var stages = document.querySelectorAll('#path li');
  var busy = false;

  // ink the stages one after another, the way the request went through them
  function ink(done) {
    stages.forEach(function (li) { li.classList.remove('on'); });
    if (reduced.matches) { stages[stages.length - 1].classList.add('on'); done(); return; }
    // each stage inks as the request reaches it and lets go as it moves on;
    // the last one, holding the measured value, stays inked
    stages.forEach(function (li, i) {
      setTimeout(function () {
        li.classList.add('on');
        if (i > 0) stages[i - 1].classList.remove('on');
      }, i * STEP_MS);
    });
    setTimeout(done, stages.length * STEP_MS);
  }

  function run(manual) {
    if (busy || !out) return;
    busy = true;
    if (send) { send.disabled = true; send.textContent = 'Running'; }
    var t0 = performance.now();
    fetch('/api/v1/health', { cache: 'no-store' }).then(function (res) {
      return res.text().then(function () {
        var ms = (performance.now() - t0).toFixed(1) + ' ms';
        return { ok: res.ok, line: res.status + ' ' + (res.ok ? 'OK' : res.statusText) + ' in ' + ms, ms: ms };
      });
    }, function () {
      return { ok: false, line: 'No answer; the server may be restarting.', ms: 'No answer' };
    }).then(function (r) {
      var finish = function () {
        out.textContent = r.line;
        if (rttCell) rttCell.textContent = r.ms;
        if (manual && said) said.textContent = 'Round trip: ' + r.line;
        if (send) { send.disabled = false; send.textContent = 'Run again'; }
        busy = false;
        poll(); // the test's own request shows up in Table 3
      };
      if (r.ok) ink(finish); else finish();
    });
  }

  if (send && out) {
    send.hidden = false;
    send.addEventListener('click', function () { run(true); });
    // one measurement on arrival, so the table never shows an empty cell for long
    setTimeout(function () { if (!document.hidden) run(false); }, 900);
  }

  // ---- Live readings ------------------------------------------------------
  var fields = {};
  document.querySelectorAll('[data-live]').forEach(function (el) {
    (fields[el.getAttribute('data-live')] = fields[el.getAttribute('data-live')] || []).push(el);
  });
  var pulses = document.querySelectorAll('.pulse');
  var base = null; // { s: server uptime seconds, at: when we read it }

  function set(name, text) {
    (fields[name] || []).forEach(function (el) {
      if (el.textContent !== text) el.textContent = text;
    });
  }

  var up = fields.uptime && fields.uptime[0];
  if (up) {
    base = { s: parseInt(up.getAttribute('data-s'), 10) || 0, at: Date.now() };
    setInterval(function () {
      if (document.hidden || !base) return;
      set('uptime', clock(base.s + Math.floor((Date.now() - base.at) / 1000)));
    }, 1000);
  }
  if (fields.requests) set('requests', Number(fields.requests[0].textContent).toLocaleString('en-US'));

  // The request log: newest first; rows the page has not shown yet slide in.
  var wire = document.getElementById('wire-rows');
  var seen = 0;
  if (wire) {
    wire.querySelectorAll('[data-seq]').forEach(function (li) {
      seen = Math.max(seen, Number(li.getAttribute('data-seq')));
    });
  }

  function cell(cls, text) {
    var s = document.createElement('span');
    s.className = cls;
    s.textContent = text;
    return s;
  }

  function renderWire(rows) {
    if (!wire || !rows || !rows.length) return;
    var frag = document.createDocumentFragment();
    var top = seen;
    for (var i = rows.length - 1; i >= 0; i--) {
      var r = rows[i];
      var li = document.createElement('li');
      li.setAttribute('data-seq', r.seq);
      if (r.seq > seen) li.className = 'fresh';
      li.appendChild(cell('m', r.method));
      li.appendChild(cell('r', r.route));
      li.appendChild(cell('s', String(r.status)));
      li.appendChild(cell('t', r.us < 1000 ? r.us + ' µs' : (r.us / 1000).toFixed(1) + ' ms'));
      frag.appendChild(li);
      top = Math.max(top, r.seq);
    }
    if (top === seen) return;
    seen = top;
    wire.replaceChildren(frag);
  }

  function poll() {
    if (document.hidden) return;
    fetch('/api/v1/stats', { cache: 'no-store' }).then(function (res) {
      return res.ok ? res.json() : null;
    }).then(function (f) {
      if (!f) return;
      renderWire(f.recent);
      base = { s: f.uptime_s, at: Date.now() };
      set('uptime', clock(f.uptime_s));
      set('requests', f.requests.toLocaleString('en-US'));
      if (f.rss) set('rss', f.rss);
      set('store', plural(f.items, 'item') + ', ' + plural(f.users, 'user'));
      pulses.forEach(function (p) {
        p.classList.remove('beat');
        void p.offsetWidth;
        p.classList.add('beat');
      });
    }, function () {});
  }

  if (Object.keys(fields).length || wire) {
    setInterval(poll, wire ? 3000 : POLL_MS);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) poll(); });
  }

  // ---- Copy -----------------------------------------------------------------
  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    btn.hidden = false;
    btn.addEventListener('click', function () {
      var text = document.getElementById(btn.getAttribute('data-copy')).textContent;
      navigator.clipboard.writeText(text).then(function () {
        btn.textContent = 'Copied';
        setTimeout(function () { btn.textContent = 'Copy'; }, 1600);
      });
    });
  });
})();
