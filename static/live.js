// Keeps the pages live with real readings from this server:
// - "Run a lap" times a real GET /api/v1/health from the browser; the marker runs the track only once the
//   response is back, the clock prints the round trip, and the sectors split it into the handler time this
//   server logged for that request (from /api/v1/stats) and the rest (wire);
// - the live readings, the request feed and the demo's status line poll /api/v1/stats, and the uptime
//   clock ticks between polls;
// - the install line copies.
// Everything pauses while the tab is hidden. Without JS the pages are complete.
(function () {
  var POLL_MS = 5000;
  var RUN_MS = 720;
  var reduced = matchMedia('(prefers-reduced-motion: reduce)');

  function plural(n, word) {
    return n === 1 ? '1 ' + word : n + ' ' + word + 's';
  }

  function clock(s) {
    var m = Math.floor(s / 60) % 60;
    var sec = s % 60;
    return Math.floor(s / 3600) + ':' + (m < 10 ? '0' : '') + m + ':' + (sec < 10 ? '0' : '') + sec;
  }

  function dur(ms) {
    return ms < 1 ? Math.round(ms * 1000) + ' µs' : ms.toFixed(ms < 10 ? 2 : 1) + ' ms';
  }

  // ---- The lap clock: three seven-segment digits and a point ----------------
  var seg = document.getElementById('seg');
  var unit = document.getElementById('seg-unit');

  function digit(v) {
    var d = document.createElement('span');
    d.className = 'seg-d';
    d.setAttribute('data-v', v);
    'abcdefg'.split('').forEach(function (c) {
      var i = document.createElement('i');
      i.className = c;
      d.appendChild(i);
    });
    return d;
  }

  function showLap(ms) {
    var text, u = 'ms';
    if (ms < 10) text = ms.toFixed(2);
    else if (ms < 100) text = ms.toFixed(1);
    else if (ms < 1000) text = String(Math.round(ms));
    else { text = (ms / 1000).toFixed(ms < 10000 ? 2 : 1); u = 's'; }
    var frag = document.createDocumentFragment();
    var point = text.indexOf('.');
    text.replace('.', '').split('').forEach(function (v, i) {
      if (i === point) { var dp = document.createElement('span'); dp.className = 'seg-dp on'; frag.appendChild(dp); }
      frag.appendChild(digit(v));
    });
    if (point < 0) { var off = document.createElement('span'); off.className = 'seg-dp'; frag.appendChild(off); }
    seg.replaceChildren(frag);
    unit.textContent = u;
    seg.setAttribute('aria-label', 'Last lap ' + text + (u === 's' ? ' seconds' : ' milliseconds'));
  }

  // ---- Run a lap ------------------------------------------------------------
  var send = document.getElementById('send');
  var rail = document.getElementById('rail');
  var stages = document.querySelectorAll('#path li');
  var sWire = document.getElementById('s-wire');
  var sIn = document.getElementById('s-in');
  var rttCell = document.getElementById('rtt-cell');
  var said = document.getElementById('rtt-status');
  var busy = false;

  // the marker runs Client to Client; each stage lights as the marker passes it
  function drive(done) {
    stages.forEach(function (li) { li.classList.remove('on'); });
    if (reduced.matches) { rail.style.setProperty('--at', '100%'); done(); return; }
    var t0 = performance.now();
    (function step(now) {
      var k = Math.min(1, (now - t0) / RUN_MS);
      var at = 1 - Math.pow(1 - k, 3);
      rail.style.setProperty('--at', (at * 100).toFixed(2) + '%');
      stages.forEach(function (li, i) {
        var mid = 0.133 + (i + 0.5) * (0.77 / stages.length);
        li.classList.toggle('on', at >= mid && at < mid + 0.154);
      });
      if (k < 1) requestAnimationFrame(step); else done();
    })(t0);
  }

  // the handler time this server logged for our request: the newest health row past what we saw before
  function inside(before) {
    return fetch('/api/v1/stats', { cache: 'no-store' }).then(function (res) {
      return res.ok ? res.json() : null;
    }).then(function (f) {
      if (!f) return null;
      renderFacts(f);
      for (var i = f.recent.length - 1; i >= 0; i--) {
        var r = f.recent[i];
        if (r.seq > before && r.route === '/api/v1/health') return r.us / 1000;
      }
      return null;
    }, function () { return null; });
  }

  function run(manual) {
    if (busy || !seg) return;
    busy = true;
    var before = seen;
    if (send) { send.disabled = true; send.textContent = 'Timing'; }
    var t0 = performance.now();
    fetch('/api/v1/health', { cache: 'no-store' }).then(function (res) {
      return res.text().then(function () { return res.ok ? performance.now() - t0 : null; });
    }, function () { return null; }).then(function (ms) {
      if (ms === null) {
        if (rttCell) rttCell.textContent = 'No answer';
        if (said) said.textContent = 'No answer; the server may be restarting.';
        if (send) { send.disabled = false; send.textContent = 'Run a lap'; }
        busy = false;
        return;
      }
      inside(before).then(function (inMs) {
        drive(function () {
          showLap(ms);
          if (inMs !== null && inMs <= ms) {
            sIn.textContent = dur(inMs);
            sWire.textContent = dur(ms - inMs);
          } else {
            sIn.textContent = '-.-- ms';
            sWire.textContent = '-.-- ms';
          }
          if (rttCell) rttCell.textContent = dur(ms);
          if (manual && said) said.textContent = 'Lap: ' + dur(ms) + (inMs !== null ? ', ' + dur(inMs) + ' inside Viltrum' : '');
          if (send) { send.disabled = false; send.textContent = 'Run a lap'; }
          busy = false;
        });
      });
    });
  }

  if (send && seg) {
    send.hidden = false;
    send.addEventListener('click', function () { run(true); });
    // one lap on arrival, so the clock never shows dashes for long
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

  // The request feed: newest first; rows the page has not shown yet flash in.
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
    if (!rows || !rows.length) return;
    var top = seen;
    rows.forEach(function (r) { top = Math.max(top, r.seq); });
    if (top === seen) return;
    if (wire) {
      var frag = document.createDocumentFragment();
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
      }
      wire.replaceChildren(frag);
    }
    seen = top;
  }

  function renderFacts(f) {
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
  }

  function poll() {
    if (document.hidden) return;
    fetch('/api/v1/stats', { cache: 'no-store' }).then(function (res) {
      return res.ok ? res.json() : null;
    }).then(function (f) { if (f) renderFacts(f); }, function () {});
  }

  if (Object.keys(fields).length || wire || seg) {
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
