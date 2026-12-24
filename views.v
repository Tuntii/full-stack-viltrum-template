module main

import viltrum

// Server-rendered pages via V $tmpl.
// Repeated parts (the dashboard rail, table rows) are built in V, so the
// templates stay simple shells on every V version.

struct PageCtx {
	title        string
	email        string
	is_superuser bool
	flash        string
	active       string
	live         ProcessFacts
}

// html_escape is for every request- or user-supplied string a page shows: the
// templates print @{...} as it is.
fn html_escape(s string) string {
	return s.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;').replace('"', '&quot;')
}

const star_svg = '<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.75.75 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Z"/></svg>'

// doc_head is the broadcast bar every page of the site opens with, /fast/ and
// /blog/ included (they carry a copy of this markup): the brand, the live
// revision, and the pages of the set, the current one lit.
fn doc_head(current string) string {
	pages := [['overview', '/', 'Overview'], ['performance', '/fast/', 'Performance'],
		['demo', '/items', 'Demo'], ['notes', '/blog/', 'Notes']]
	mut b := '<header class="bar"><div class="wrap"><a class="brand" href="/"><img src="/static/logo-white.svg" alt="" width="46" height="46" />Viltrum</a><span class="live"><span class="pulse" aria-hidden="true"></span>LIVE · Revision ${viltrum.version}</span><nav class="nav" aria-label="Viltrum">'
	for p in pages {
		cur := if p[0] == current { ' aria-current="page"' } else { '' }
		b += '<a href="${p[1]}"${cur}>${p[2]}</a>'
	}
	b += '<a href="https://github.com/Tuntii/viltrum">GitHub</a></nav></div></header>'
	return b
}

// doc_foot closes every page of the set with the revision and the outside links.
fn doc_foot(doc string) string {
	return '<footer class="foot"><div class="wrap"><span class="foot-id">Viltrum · ${doc} · Revision ${viltrum.version}</span><nav aria-label="More"><a href="https://github.com/Tuntii/viltrum/tree/main/docs">Docs</a><a href="https://github.com/Tuntii/viltrum">Source</a><a href="https://http-arena.com/frameworks/viltrum/">HttpArena results</a><a href="https://github.com/Tuntii/viltrum/issues/new">Feedback</a></nav><span class="license">MIT licensed. Built for <a href="https://vlang.io">V</a>.</span></div></footer>'
}

// The demo index: the current page in blue. On the sign-in page
// every page is listed, locked.
fn rail_html(page PageCtx) string {
	pages := [['items', '/items', 'Items'], ['users', '/users', 'Users'],
		['account', '/account', 'Account']]
	mut b := ''
	mut n := 0
	for p in pages {
		if page.active == 'login' {
			n++
			b += '<span class="rail-link is-locked"><span class="n">${n}</span>${p[2]}</span>'
			continue
		}
		if p[0] == 'users' && !page.is_superuser {
			continue
		}
		n++
		current := if p[0] == page.active { ' aria-current="page"' } else { '' }
		b += '<a class="rail-link" href="${p[1]}"${current}><span class="n">${n}</span>${p[2]}</a>'
	}
	return b
}

fn rail_foot_html(page PageCtx) string {
	status := live_status(page.live)
	if page.active == 'login' {
		return '${status}<p class="who">Not signed in</p>'
	}
	return '${status}<p class="who">${page.email}</p><form method="post" action="/logout"><button type="submit" class="btn btn-q btn-sm">Sign out</button></form>'
}

// live_status is the server's pulse: a dot that beats on each fresh reading,
// its clock and its request count. static/live.js keeps the values current.
fn live_status(f ProcessFacts) string {
	return '<p class="status"><span class="pulse" aria-hidden="true"></span>Live, up <b data-live="uptime" data-s="${f.uptime_s}">${f.uptime}</b>, <b data-live="requests">${f.requests}</b> requests</p>'
}

fn plural(n int, word string) string {
	return if n == 1 { '1 ${word}' } else { '${n} ${word}s' }
}

fn render_items_rows(items []Item) string {
	if items.len == 0 {
		return '<tr><td colspan="5" class="empty">No items yet. Add one above, or POST /api/v1/items/ with a Bearer token.</td></tr>'
	}
	mut b := ''
	for it in items {
		title := html_escape(it.title)
		desc := html_escape(it.description)
		b += '<tr><td class="num">${it.id}</td><td class="strong">${title}</td><td class="desc">${desc}</td>'
		b += '<td class="num opt" data-label="Owner">${it.owner_id}</td><td class="act">'
		b += '<form method="post" action="/items/${it.id}/delete"><button type="submit" class="row-btn" aria-label="Delete ${title}">Delete</button></form></td></tr>'
	}
	return b
}

// render_recent_rows lists the request log newest first; static/live.js renders
// the same markup from /api/v1/stats.
fn render_recent_rows(rows []Served) string {
	if rows.len == 0 {
		return '<li class="log-empty">Waiting for the first request.</li>'
	}
	mut b := ''
	for i := rows.len - 1; i >= 0; i-- {
		r := rows[i]
		b += '<li data-seq="${r.seq}"><span class="m">${html_escape(r.method)}</span><span class="r">${html_escape(r.route)}</span><span class="s">${r.status}</span><span class="t">${fmt_us(r.us)}</span></li>'
	}
	return b
}

// fmt_us prints a duration the way the line prints its round trip: µs under a
// millisecond, ms with one decimal above. static/live.js does the same.
fn fmt_us(us i64) string {
	if us < 1000 {
		return '${us} µs'
	}
	return '${f64(us) / 1000.0:.1f} ms'
}

fn render_users_rows(users []User) string {
	mut b := ''
	for u in users {
		email := html_escape(u.email)
		name := html_escape(u.full_name)
		role := if u.is_superuser {
			'<span class="tag is-solid">superuser</span>'
		} else {
			'<span class="tag">user</span>'
		}
		b += '<tr><td class="num">${u.id}</td><td class="strong">${email}</td><td class="opt">${name}</td><td>${role}</td></tr>'
	}
	return b
}

fn view_landing(signed_in bool, origin string, facts ProcessFacts) string {
	head := doc_head('overview')
	foot := doc_foot('Overview')
	// One click signs in as the seeded demo admin: the action a visitor came for.
	hero_action := demo_action(signed_in)
	rss_row := if facts.rss != '' {
		'<tr><th scope="row">Resident memory</th><td class="num" data-live="rss">${facts.rss}</td><td class="cond">The whole process, from /proc</td></tr>'
	} else {
		''
	}
	store_fact := '${plural(facts.items, 'item')}, ${plural(facts.users, 'user')}'
	recent_rows := render_recent_rows(facts.recent)
	return $tmpl('templates/landing.html')
}

// demo_action opens the demo: one click signs in as the demo admin.
fn demo_action(signed_in bool) string {
	if signed_in {
		return '<a class="link-btn" href="/items">Open the live dashboard</a><p class="note">You are signed in; the dashboard and the API share your session cookie.</p>'
	}
	return '<form method="post" action="/login"><input type="hidden" name="email" value="admin@example.com" /><input type="hidden" name="password" value="changethis" /><button type="submit" class="link-btn">Open the live dashboard</button></form><p class="note">Signs you in as admin@example.com; everything lives in memory.</p>'
}

fn view_login(flash string, facts ProcessFacts) string {
	page := PageCtx{
		title:  'Sign in'
		flash:  html_escape(flash)
		active: 'login'
		live:   facts
	}
	rail := rail_html(page)
	rail_foot := rail_foot_html(page)
	head := doc_head('demo')
	foot := doc_foot('Demo')
	behind := '${plural(facts.items, 'item')} and ${plural(facts.users, 'user')} in memory. Sign in to open them.'
	return $tmpl('templates/login.html')
}

fn view_items(page PageCtx, items []Item) string {
	rail := rail_html(page)
	rail_foot := rail_foot_html(page)
	head := doc_head('demo')
	foot := doc_foot('Demo')
	count := plural(items.len, 'item')
	rows := render_items_rows(items)
	return $tmpl('templates/items.html')
}

fn view_users(page PageCtx, users []User) string {
	rail := rail_html(page)
	rail_foot := rail_foot_html(page)
	head := doc_head('demo')
	foot := doc_foot('Demo')
	count := plural(users.len, 'user')
	rows := render_users_rows(users)
	return $tmpl('templates/users.html')
}

fn view_account(page PageCtx, user_id int, full_name string, role string) string {
	rail := rail_html(page)
	rail_foot := rail_foot_html(page)
	head := doc_head('demo')
	foot := doc_foot('Demo')
	return $tmpl('templates/account.html')
}

fn page_for(u User, title string, active string, flash string, live ProcessFacts) PageCtx {
	return PageCtx{
		title:        title
		email:        html_escape(u.email)
		is_superuser: u.is_superuser
		flash:        html_escape(flash)
		active:       active
		live:         live
	}
}
