# Full Stack Viltrum Template

Clean teaching app on [Viltrum](https://github.com/Tuntii/viltrum) **≥ 2.0**, the zero-allocation core
(`Ctx` handlers, `c.json` with structs, `c.html`, `c.redirect`, `c.form_value`, cookies, `app.static_files`):

- **Landing page** — `/` introduces Viltrum, with live facts read from the running process  
- **Admin dashboard** — server-rendered HTML (`$tmpl`) + session cookie, black-and-white like the logo  
- **JSON API** — `/api/v1` (Bearer token **or** same cookie)  
- **In-memory store** — no ORM, no React build  

Inspired by [fastapi/full-stack-fastapi-template](https://github.com/fastapi/full-stack-fastapi-template). **Not a port.**

---

## Run it in one line (any OS with Docker)

```bash
docker run --rm -p 8080:8080 ghcr.io/tuntii/full-stack-viltrum-template
```

Open http://localhost:8080 and sign in as `admin@example.com` / `changethis`. The image is built from this
repository's `Dockerfile` (V 0.5.2, Viltrum 2.12.0) on every push to `main`; `docker build -t viltrum-demo .`
builds it locally, tests included.

## Run from source

```bash
git clone https://github.com/Tuntii/full-stack-viltrum-template.git
cd full-stack-viltrum-template
bash scripts/setup.sh   # links Viltrum → ~/.vmodules/viltrum
v run .
v test .                # end-to-end tests through handle_raw, no socket
```

Serving needs Linux (Viltrum's engine is epoll): on Windows and macOS run the container above, or use WSL2 or a
Linux VM. `v test .` runs anywhere, on V 0.5.2 or V master.

| | |
|--|--|
| Landing | http://127.0.0.1:8090/ |
| Dashboard | http://127.0.0.1:8090/login |
| API | `GET /api/v1/health` |
| Demo | `admin@example.com` / `changethis` |
| Bind | `VILTRUM_ADDR` (default `127.0.0.1:8090`) |

---

## Layout

```text
.
  main.v            # wire middleware, routes, listen
  app_test.v        # end-to-end tests (handle_raw)
  models.v          # User, Item, Session
  store.v           # in-memory persistence
  auth.v            # bearer + cookie session
  respond.v         # JSON shapes and API error helpers
  views.v           # $tmpl wrappers, dashboard rail, table rows
  stats.v           # live process facts for the landing page
  routes_web.v      # browser pages + forms
  routes_api.v      # /api/v1 JSON
  templates/        # HTML shells (V $tmpl)
  static/           # sheet.css (the whole site, /fast/ and /blog/ too), fonts/, live.js (live readings, the test), logos
  scripts/setup.sh
```

| Layer | Responsibility |
|-------|----------------|
| `models` | Types only |
| `store` | Data + passwords + tokens |
| `auth` | Who is calling (API or browser) |
| `routes_web` | HTML + forms + redirects |
| `routes_api` | JSON for tools/clients |
| `views` + `templates` | Presentation |

Swap `store.v` for a real database later; keep handlers thin.

---

## API (v1)

| Method | Path | Auth |
|--------|------|------|
| GET | `/api/v1/health` | no |
| GET | `/api/v1/stats` | no (live process facts for the pages) |
| POST | `/api/v1/login/access-token` | no → bearer token |
| POST | `/api/v1/logout` | yes |
| GET | `/api/v1/users/me` | yes |
| GET/POST | `/api/v1/users/` | superuser |
| GET/POST | `/api/v1/items/` | yes |
| GET/PUT/DELETE | `/api/v1/items/:id` | owner or superuser |

```bash
TOKEN=$(curl -s -X POST http://127.0.0.1:8090/api/v1/login/access-token \
  -H 'Content-Type: application/json' \
  -d '{"username":"admin@example.com","password":"changethis"}' \
  | sed -n 's/.*"access_token":"\([^"]*\)".*/\1/p')

curl -s http://127.0.0.1:8090/api/v1/items/ -H "Authorization: Bearer $TOKEN"
```

`/api/v1/login/access-token` takes the credentials as a form body (OAuth2 password flow, like FastAPI) or as
JSON. Web login uses `POST /login` (`c.form_value`) and sets an `HttpOnly` `session` cookie with `c.set_cookie`; the API accepts
that cookie too. Responses are structs written with `c.json` (compile-time encoder, escaping included), and
request JSON is read with V's `json` module.

### Request strings are views

In Viltrum, what a handler reads from the request (`c.form_value`, `c.header`, `c.param`, `c.body`) points
into the connection's buffer and is only valid until the handler returns. `store.v` clones every string it
keeps; do the same wherever request data outlives the handler.

---

## Templates

HTML is compiled with V’s built-in [`$tmpl`](https://github.com/vlang/v/blob/master/vlib/v/TEMPLATES.md).

- Shell pages live under `templates/`
- Literal `@` in HTML must be written as `@@` (e.g. emails)
- List bodies are built in `views.v` (escape + join) so templates stay simple shells
- `@{...}` prints as is: escape request and user data with `html_escape` before it reaches a template

No third-party template package.

---

## Deliberately skipped

ORM, email recovery, OAuth, Docker/Traefik, React/Vite, HTTP/2–3, ACME in-process.

Edge TLS: put Caddy/nginx in front ([Viltrum deploy](https://github.com/Tuntii/viltrum/blob/main/docs/deploy.md)).

---

## Attribution

- Inspiration: [fastapi/full-stack-fastapi-template](https://github.com/fastapi/full-stack-fastapi-template) (MIT)  
- Engine: [Tuntii/viltrum](https://github.com/Tuntii/viltrum) (MIT)  
- Logo: designed by [celaldursunduz](https://github.com/celaldursunduz) for Viltrum  

## License

[MIT](LICENSE)

Working on a project of your own? Show it on [r/ForgeYourProject](https://www.reddit.com/r/ForgeYourProject).
