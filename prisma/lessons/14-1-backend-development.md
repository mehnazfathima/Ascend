=== fastapi
title: FastAPI
line: Build an API in Python, quickly and cleanly.
minutes: 8
tags: backend, python, api
needs: web-apis
used: Putting a model behind a web address | The server of a phone app | Connecting two programs
--- simple
You've written a great Python function. How can an app or a website use it? You give it a web address.

**FastAPI** is a Python library for this:

```
from fastapi import FastAPI

app = FastAPI()

@app.get("/hello")
def hello():
    return {"message": "Hello!"}
```

When someone opens `/hello`, your function runs, and its answer is sent back.

Imagine opening a counter in a shop. Your function works behind it. Everyone can come and ask.

The line with `@` says at which address the counter is.
--- understand
**Install and start:**

```
python -m pip install "fastapi[standard]"
fastapi dev main.py
```

Open `http://127.0.0.1:8000/docs`. FastAPI has built a page where you can **try out** your API. Nobody had to write it.

**Values in the address:**

```
@app.get("/square/{number}")
def square(number: int):
    return {"result": number * number}
```

`/square/5` gives `{"result": 25}`. For `/square/cat`, the user gets a clear error message, because you wrote `int`.

**Receiving data:**

```
from pydantic import BaseModel, Field

class Question(BaseModel):
    text: str = Field(min_length=1, max_length=2000)

@app.post("/ask")
def ask(question: Question):
    return {"answer": f"You asked: {question.text}"}
```

The class describes what's allowed. If something is missing or too long, FastAPI refuses with code 422, and your function doesn't even run.

**GET or POST?** GET for reading, and POST for sending.

**Reporting an error:**

```
from fastapi import HTTPException

raise HTTPException(status_code=404, detail="Book not found")
```

**How this connects to AI:** most models are written in Python. FastAPI is one of the most common ways to make them available to a website or an app.
--- deep
**Load the model once,** not on each request:

```
from contextlib import asynccontextmanager

@asynccontextmanager
async def lifespan(app):
    app.state.model = load_model()
    yield

app = FastAPI(lifespan=lifespan)
```

**`def` or `async def`?** This is the most common performance mistake:

| You write | What happens |
|---|---|
| `def` | FastAPI runs it in a separate thread. Slow code blocks nobody |
| `async def` with `await` | Very efficient for waiting, for instance for an AI API |
| `async def` with slow, ordinary code | **The whole server stands still** |

So no `requests.get`, no `time.sleep` and no `model.predict` in an `async def`. If you're unsure, write `def`.

**Streaming:**

```
from fastapi.responses import StreamingResponse

@app.post("/stream")
async def stream(q: Question):
    async def pieces():
        async for text in ask_model(q.text):
            yield text
    return StreamingResponse(pieces(), media_type="text/plain")
```

If something goes wrong in the middle, status 200 has already been sent. So you need your own sign for errors within the stream.

**Dependencies** are FastAPI's way to share things:

```
from typing import Annotated
from fastapi import Depends

@app.get("/me")
def me(user: Annotated[User, Depends(current_user)]):
    return user
```

`current_user` runs first, and can refuse. In tests, you replace it through `app.dependency_overrides`.

**What goes out.** Set `response_model=UserPublic`. FastAPI then removes all other fields, such as the password hash. Without it, you send everything that's in the object.

**Long jobs.** A 5-minute task doesn't belong in a request. Accept it, return an id and process it in a queue. `BackgroundTasks` is only for small things, since they're lost if the server restarts.

**Going live.** `fastapi run` is for production. With `--workers 4`, four processes run, and each loads its own copy of the model. With a 10 GB model, that's a problem. Add a limit on the size of uploads too, and a limit per user. FastAPI includes neither.
--- quiz
? What does FastAPI do?
- It trains models
* It makes Python functions available at web addresses
- It draws charts
- It replaces Python
> Websites and apps can then use your function.
? What do you find at /docs?
- Your holiday photos
- The Python course
* A page for trying out your API
- An empty page
> FastAPI creates it from your code.
? You declare number: int, and somebody sends "cat". What happens?
* FastAPI refuses it with a clear error
- The server stops for ever
- "cat" becomes 0
- The cat is accepted
> The types in your function are used to check the input.

=== flask
title: Flask
line: A small, simple toolkit for websites in Python.
minutes: 6
tags: backend, python
needs: fastapi
used: A small website | A quick prototype | Older projects at work
--- simple
**Flask** is a small library for websites and APIs in Python. It has been around since 2010, and a great many projects use it.

```
from flask import Flask

app = Flask(__name__)

@app.get("/")
def home():
    return "Hello from Flask!"
```

That's a complete website!

Flask calls itself a **micro** framework. It brings only the basics. If you need more, such as a database or a sign-in, you choose and add it yourself.

It's like a simple bicycle: light, easy to understand, and you fit the basket yourself.
--- understand
**Install and start:**

```
python -m pip install flask
flask --app main run --debug
```

Then open `http://127.0.0.1:5000`. With `--debug`, it restarts when you save.

**Receiving data:**

```
from flask import request, jsonify

@app.post("/ask")
def ask():
    data = request.get_json()
    text = data.get("text", "").strip()
    if not text:
        return jsonify(error="Please write something"), 400
    return jsonify(answer=f"You asked: {text}")
```

You check the input yourself here.

**Pages with a template:** Flask fills values into HTML:

```
from flask import render_template

@app.get("/hello/<name>")
def hello(name):
    return render_template("hello.html", name=name)
```

In `templates/hello.html`, you write `<h1>Hello {{ name }}!</h1>`.

**Flask or FastAPI?**

| | Flask | FastAPI |
|---|---|---|
| Strong at | Small websites with HTML | APIs |
| Checks input | You do | Automatically |
| Documentation page | Extra | Included |
| Streaming, many waiting requests | Possible | Easier |
| Guides and examples | Very many | Many |

For a new AI API, FastAPI is usually the better choice. Flask is good for small pages and for existing projects.

**And Django?** That's the big brother, with a database, sign-in and admin area included.

**How this connects to AI:** many guides show a model with a small Flask page. If you understand these few lines, you can follow them all.
--- deep
**Never use debug mode on the internet.** The error page of the debugger has a Python console. Anyone who gets in can run commands on your server. `flask run` isn't meant for real traffic either. Use a proper server:

```
gunicorn "main:create_app()" --workers 2      # Linux and Mac
waitress-serve --call main:create_app         # also on Windows
```

**The factory pattern.** For anything larger than one file, create the app in a function:

```
def create_app(config=None):
    app = Flask(__name__)
    app.config.from_mapping(MAX_CONTENT_LENGTH=5 * 1024 * 1024)
    if config:
        app.config.update(config)
    from .chat import bp
    app.register_blueprint(bp, url_prefix="/chat")
    return app
```

**Blueprints** are groups of addresses. Tests can create an app with other settings.

**Templates protect you, with limits.** In `.html` files, Jinja makes `{{ name }}` harmless. `{{ text|safe }}` turns this protection off. Never build a template from user input with `render_template_string(user_text)`. That allows code on your server.

**What does `request` refer to?** It looks like a global variable, but each request has its own. In a thread that you start yourself, it doesn't exist: "Working outside of request context". Pass on the values you need.

**Sessions.** Flask stores `session` in a cookie. It's signed, so nobody can change it, but **everyone can read it**. Don't put secrets in there. The `SECRET_KEY` must be long, random and not in your code.

**Forms and CSRF.** If you use cookies to sign people in, another website can send a form in your user's name. Use Flask-WTF, which adds a protective token.

**Waiting for an AI.** With ordinary workers, one slow request occupies one worker. Four workers and five people waiting 30 seconds for an answer means that your site stands still. More threads (`--threads 8`) help. With a lot of streaming, an asynchronous framework is the better fit.
--- quiz
? Why is Flask called a "micro" framework?
- It works only on small screens
* It brings only the basics, and you add the rest
- It can handle only one user
- It's made of microchips
> That keeps it easy to understand.
? What is different from FastAPI when data comes in?
- Flask can't receive data
- Flask accepts only pictures
* In Flask, you normally check the input yourself
- There's no difference
> FastAPI checks it using your type information.
? Why must debug mode stay off on the internet?
* Strangers could run commands on your server
- It uses too much paper
- It makes the text smaller
- It's only for Sundays
> The debugger's console is very powerful.

=== rest-apis
title: REST APIs
line: Clear rules for addresses that everyone understands.
minutes: 7
tags: backend, api
needs: fastapi
used: The server of a shop app | Data for other programmers | A clean structure for your own API
--- simple
Imagine a library where every book has a fixed place and the same rules apply everywhere. You find your way at once, even on your first visit.

**REST** is such a set of rules for APIs. The idea:

- Each **thing** has an address: `/books/7` is book number 7.
- The **method** says what you want to do with it.

| Method | Means |
|---|---|
| GET | Show me |
| POST | Create a new one |
| PUT or PATCH | Change it |
| DELETE | Remove it |

So `DELETE /books/7` means: remove book 7.
--- understand
**An API for books:**

| Request | Does | Success code |
|---|---|---|
| `GET /books` | Lists the books | 200 |
| `GET /books/7` | Shows one | 200 |
| `POST /books` | Adds one | 201 (created) |
| `PATCH /books/7` | Changes parts of it | 200 |
| `DELETE /books/7` | Deletes it | 204 (nothing to show) |

**Good addresses:**

| Better | Not so good |
|---|---|
| `/books` | `/getAllBooks` |
| `/books/7/reviews` | `/reviewsForBook?id=7` |
| `/books?author=rao` | `/booksByAuthorRao` |

The address names the **thing** (a noun, in the plural). The method is the verb.

**Useful errors:**

```json
{
  "error": "validation_failed",
  "message": "The title must not be empty.",
  "field": "title"
}
```

Also use the right code. Don't send 200 with "error" in the text, or programs will think that all is well.

**Never send everything at once.** For 50,000 books, give 20 and a way to ask for the next ones: `/books?limit=20`.

**Each request stands alone.** The server doesn't remember what you asked before. All it needs is in the request. That's called **stateless**.

**How this connects to AI:** an AI answer isn't a "thing" like a book. Many AI APIs use `POST /chat` or `POST /responses`. That's fine. Rules should help and not get in the way.
--- deep
**PUT or PATCH?** PUT replaces the whole thing, and missing fields are cleared. PATCH changes only what you send. With PATCH, you need to tell "not sent" from "set to empty". In Pydantic: `model.model_dump(exclude_unset=True)`.

**Safe and repeatable:**

| Method | Changes nothing | Repeating gives the same state |
|---|---|---|
| GET | Yes | Yes |
| PUT, DELETE | No | Yes |
| POST, PATCH | No | Not guaranteed |

A GET must never delete something. Search engines and link previews open such addresses automatically.

**May this person do that?** The most frequent serious hole in APIs is simple: Asha changes `/orders/41` to `/orders/42` and sees Ravi's order. Signing in isn't enough. For **each** object, check whether it belongs to the person, best of all directly in the query:

```sql
SELECT * FROM orders WHERE id = ? AND user_id = ?
```

If nothing is found, answer 404. A 403 would reveal that the order exists.

**Pages that stay correct.** `offset` skips or repeats items if something new arrives. A **cursor** ("after id 250") is stable. Return `next_cursor`, and set a maximum for `limit`.

**Changing without breaking.** New optional fields are harmless. Renaming or removing breaks other people's programs. Put a version in the address (`/v1/books`) from the start, keep the old one running for a while and announce the end.

**Long jobs.** Transcribing an hour of audio takes minutes. Answer at once with `202 Accepted` and the address of a job: `GET /jobs/abc` gives `running`, `done` or `failed`.

**Two people edit the same thing.** Send an `ETag` with each reading. On changing, the client sends it back as `If-Match`. If it no longer fits, answer 412 instead of overwriting the other person's work.

**A description for machines.** **OpenAPI** describes your API as a file. From it come documentation, client code and tools for AI agents. FastAPI creates it at `/openapi.json`.

**Strictly speaking,** the original REST idea by Roy Fielding (2000) goes further, with links in the answers that show what's possible next. Hardly any "REST API" does that. In daily use, the word means: JSON, sensible addresses, proper methods.
--- quiz
? Which request deletes book 7?
- GET /books/7/delete
* DELETE /books/7
- POST /deleteBook
- PATCH /books
> The address names the thing, and the method says what to do.
? Which code fits after something new was created?
- 404
- 500
- 429
* 201
> 201 means "created".
? A signed-in user asks for an order that belongs to someone else. What should the server do?
* Refuse, because it checks who owns the order
- Show it, since the user is signed in
- Delete it
- Show half of it
> Being signed in doesn't mean being allowed to see everything.

=== authentication
title: Authentication
line: Who are you, and what are you allowed to do?
minutes: 8
tags: backend, security
needs: rest-apis
used: Signing in to an app | Only the owner sees their data | "Continue with Google"
--- simple
At the cinema, two people check you:

- At the entrance: "Do you have a ticket?" → **Who are you?**
- At the hall: "This ticket is for hall 3." → **What may you do?**

For websites, these are called:

- **Authentication:** checking who you are, for example with a password
- **Authorisation:** checking what you're allowed to do

Both are needed. A guest with a ticket may watch the film but may not enter the projection room.
--- understand
**How a sign-in works:**

1. You send your email and password.
2. The server checks them.
3. It gives your browser a **pass**, like a wristband at a festival.
4. With each request, the browser shows the wristband.

**Two kinds of wristband:**

| | Session | Token (JWT) |
|---|---|---|
| What you get | A random number | A signed note with your data |
| The server | Looks the number up | Checks the signature |
| Sign out at once? | Easy | Harder |
| Good for | Websites | Between servers, some apps |

For an ordinary website, a session in a cookie is a good choice.

**Never store passwords as they are.** If someone steals the database, they'd have them all. Instead, store a **hash**: a fingerprint that can't be turned back into the password. For this, use a library made for passwords, such as Argon2 or bcrypt.

**"Continue with Google".** Google checks the person and tells your site who it is. You never see the password. This is called OAuth with OpenID Connect.

**A second factor** is a code from an app or a security key. A stolen password alone is then not enough. **Passkeys** go further and replace the password with the fingerprint or PIN of your device.

**Don't build it yourself.** Use a proven library or service, such as Auth.js, Better Auth, Supabase Auth or Clerk. Mistakes here are expensive.

**How this connects to AI:** without sign-in, anyone can use your AI at your cost. With it, you can give each person a daily limit.
--- deep
**Why not SHA-256?** It's built to be fast. A graphics card tries billions of passwords per second with it. Argon2id and bcrypt are slow on purpose, and each password gets a random **salt**, so equal passwords give different hashes. Python includes `scrypt`, which follows the same idea:

```python
import hashlib, hmac, os

def make_hash(password):
    salt = os.urandom(16)
    return salt, hashlib.scrypt(password.encode(), salt=salt, n=2**14, r=8, p=1)

def check(password, salt, saved):
    new = hashlib.scrypt(password.encode(), salt=salt, n=2**14, r=8, p=1)
    return hmac.compare_digest(new, saved)

salt, saved = make_hash("correct horse")
print(check("correct horse", salt, saved), check("wrong", salt, saved))  # True False
```

`compare_digest` always takes the same time, so nobody can learn anything from the speed. In a project, use `argon2-cffi` rather than this.

**Cookies need three settings:** `HttpOnly` (JavaScript can't read it), `Secure` (only over HTTPS) and `SameSite=Lax` (other sites can't easily use it). Tokens in `localStorage` can be stolen by any injected script.

**Common JWT mistakes:**

- The content is only encoded, not secret. Everybody can read it.
- Always set which algorithm is allowed, when you check it.
- Check `exp`, `iss` and `aud`.
- It's valid until it expires. Keep it short, perhaps 15 minutes, with a refresh token that can be blocked.

**Don't reveal who has an account.** "Wrong password" and "user doesn't exist" help attackers. Write "Email or password is wrong". It's the same with "forgot password": "If the account exists, we've sent an email."

**Slow down guessing.** Limit the attempts per account **and** per address. Don't block accounts for good, or anyone can lock out your users. Compare new passwords with known leaked ones. Length matters more than special characters.

**After signing in, create a new session number.** Otherwise, an attacker could plant one beforehand. Let people end all sessions, especially after changing the password.

**Roles aren't enough.** "Is an editor" doesn't answer "Is this their article?". Check both, always on the server. A hidden button is no protection.

**AI agents act for someone.** Give an agent the rights of the **user**, with narrow limits and a short life, and never an administrator key. Write down in the log who gave the order.
--- quiz
? What is the difference between authentication and authorisation?
- There isn't one
- The first is for phones
* The first asks who you are, and the second what you may do
- The second is older
> A website needs to check both.
? How should passwords be stored?
* As a slow hash with a salt
- As plain text
- In an email
- In the address
> Then even a stolen database doesn't directly reveal them.
? What is the best way to add a sign-in to your app?
- Invent your own method
* Use a proven library or service
- Ask users not to cheat
- Hide the sign-in button
> Experts have already dealt with the many hidden traps.

=== backend-databases
title: Databases
card: Databases in the Backend
line: Let your server remember things properly.
minutes: 8
tags: backend, databases
needs: fastapi, sql-select
used: Saving users and messages | Showing your last orders | A chat history
--- simple
Your server restarts, and all variables are gone. The messages, the users, everything. So a server needs a **database**: a memory that stays.

Remember the restaurant? The waiter is your API. The database is the storeroom. Guests never go there themselves. They ask the waiter, and the waiter brings what they're **allowed** to have.

That's why an app doesn't talk to the database directly. Your server is always in between and checks.
--- understand
**Two ways to work with it in Python:**

**1. Write SQL yourself:**

```python
import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE messages (id INTEGER PRIMARY KEY, user TEXT, text TEXT)")

def save(user, text):
    with db:
        db.execute("INSERT INTO messages (user, text) VALUES (?, ?)", (user, text))

def history(user, limit=20):
    return db.execute(
        "SELECT text FROM messages WHERE user = ? ORDER BY id DESC LIMIT ?",
        (user, limit)).fetchall()

save("asha", "Hello!")
save("asha", "What is AI?")
save("ravi", "Secret")
print(history("asha"))  # [('What is AI?',), ('Hello!',)]
```

Note the `WHERE user = ?`. Each person sees only their own messages.

**2. Use an ORM.** It turns rows into Python objects, and you write less SQL. The best known is **SQLAlchemy**. In JavaScript, it's **Prisma** or Drizzle.

| SQL by hand | ORM |
|---|---|
| Full control | Less typing |
| You see what happens | Your editor helps |
| More work | Can hide slow queries |

**The password for the database** belongs in an environment variable, not in your code.

**When the tables change,** use **migrations**: small numbered files, such as "add a column for the phone". Then your computer and the server always have the same structure.

**How this connects to AI:** save questions, answers and "was this helpful?". After a month, you'll have the best test data for your app that you can get.
--- deep
*The Python examples on this tab continue from the Understand tab, so run those lines first.*

**Connection pool.** Opening a connection takes time, and PostgreSQL allows only a limited number, often 100. A **pool** keeps some open and lends them out. Create it once when the server starts.

With FastAPI and SQLAlchemy:

```
engine = create_engine(os.environ["DATABASE_URL"], pool_size=5, pool_pre_ping=True)

def get_db():
    with Session(engine) as session:
        yield session
```

**Serverless functions** start many copies, and each opens its own connections. Use the pooler from your provider (PgBouncer or similar), or the database will soon be full.

**Don't keep a connection while the AI is thinking.** This is a typical mistake in AI apps:

1. Read the history and **give the connection back**.
2. Wait 20 seconds for the model.
3. Take a new one and save the answer.

Otherwise, ten chats at once block a pool of ten, and the whole site stands still.

**Transactions** hold together what belongs together. Taking a credit from an account and saving the order must both work or both fail. Don't put a call to another service inside, since you can't undo it.

**The daily limit, without a gap:**

```python
db.execute("CREATE TABLE quota (user TEXT PRIMARY KEY, left_today INTEGER)")
db.execute("INSERT INTO quota VALUES ('asha', 1)")

def use_one(user):
    with db:
        cur = db.execute(
            "UPDATE quota SET left_today = left_today - 1 WHERE user = ? AND left_today > 0",
            (user,))
    return cur.rowcount == 1

print(use_one("asha"), use_one("asha"))  # True False
```

Read first and then write, and two requests at the same time can slip through.

**N+1.** An ORM loads related data only when you touch it. In a loop, 100 orders become 101 queries. Use `selectinload` in SQLAlchemy or `include` in Prisma, and switch on the query log while developing.

**Migrations on a live system.** First add the new column, then adjust the code, then copy the data and delete the old column only at the very end. During the change, old and new code run side by side.

**Backups.** Automatic, in another place, and restored once as a test. Note how long it takes.
--- quiz
? Why shouldn't an app talk to the database directly?
- Databases don't like apps
* The server has to check who may see and change what
- It would be too colourful
- Databases work only at night
> Otherwise anyone could read or change everything.
? What is an ORM?
- A type of database
- A backup
* A tool that turns table rows into objects in your program
- A password
> Examples are SQLAlchemy and Prisma.
? What are migrations?
* Recorded steps that change the structure of the database
- Moving to another office
- Deleting old users
- A kind of error
> They keep all copies of the database in the same shape.

=== backend-deployment
title: Deployment
card: Backend Deployment
line: Move your server from your laptop to the internet.
minutes: 7
tags: backend, deployment
needs: fastapi, backend-databases
used: Showing your app to friends | Running an API day and night | Updating an app without downtime
--- simple
Your API works on your laptop. But `http://127.0.0.1` means "this computer". Nobody else can open it. And when you close the laptop, it stops.

**Deployment** means putting your program on a computer that's always on and that everybody can reach.

It's like the difference between cooking at home and opening a restaurant. The food is the same. But now you need an address, opening hours, hygiene rules and a plan for when a hundred guests come.
--- understand
**What changes?**

| On your laptop | On the internet |
|---|---|
| `fastapi dev` | `fastapi run`, without restarting on each save |
| SQLite file | Often PostgreSQL |
| Keys in `.env` | Keys in the settings of the host |
| You see errors in the window | You need logs |
| `http` | `https` |

**Step by step:**

1. Write down all packages in `requirements.txt`.
2. Push your code to GitHub, **without** `.env`.
3. Create a service with a host, such as Render or Railway, and connect the repository.
4. Enter the start command: `fastapi run main.py --port $PORT`
5. Enter your keys as environment variables.
6. Open the address and test it.

**Why `$PORT`?** The host tells you through this variable on which "door" your server must listen.

**It runs at home but not there?** The usual reasons:

- a package is missing from `requirements.txt`
- an environment variable is missing
- another Python version
- capital letters: Linux treats `Data.csv` and `data.csv` as different files

Look in the **logs**. The answer is nearly always there.

**A health check** is a small address such as `/health` that answers "ok". The host uses it to see whether your server is alive.

**How this connects to AI:** on a small free server, a large model doesn't fit in memory. Call it through an API, or use a host with graphics cards.
--- deep
**Files disappear.** On many hosts, the disk is empty again after each restart. Uploads and SQLite files are then gone. Use a database service and object storage such as S3 or R2, or book a permanent disk.

**Listen in the right place.** Inside a container, the server must listen on `0.0.0.0`. With `127.0.0.1`, it can be reached only from inside. `fastapi run` does it right.

**Behind a proxy.** The host receives HTTPS and passes it on to you as HTTP. Your app may then build links with `http://`, and all visitors seem to have the same address. Start with `--proxy-headers` and define which proxies you trust. Otherwise, anyone can fake their address.

**Updating without a gap.** The new version starts, the health check passes, and then traffic moves over. The old version finishes its open requests. For that, your program must react to `SIGTERM`. Long streams are cut off if the time allowed is too short.

**Two health checks:** "Am I alive?" should test nothing else. "Am I ready?" may check the database and the loaded model. If the first one tests the database, a short database problem restarts all your servers at once.

**Being able to go back** matters more than being perfect. Practise it. Keep database changes compatible, so that the old version still runs.

**Logs that help:** one line per request in JSON, with time, address, status, duration and a request id. Don't log passwords, tokens or complete AI conversations without thinking about it. Send errors to a service such as Sentry, and set an alert for the error rate and for your **AI costs**.

**How much memory?** Measure it. Each worker loads the program again. If the log says only "Killed" or code 137, the memory was too small.

**The time limit of the host.** Many cut requests after 30 to 300 seconds. If your AI needs longer, use a background job. Streaming also helps, because data keeps flowing.

**Before you open the doors:** debug off, documentation page protected if needed, limits per user, CORS only for your own site, a spending limit with the AI provider and a backup of the database.
--- quiz
? Why can't a friend open http://127.0.0.1:8000 from your laptop?
* This address always means the own computer
- The friend needs a newer phone
- The number is too long
- It works only on Mondays
> You need a server that can be reached from the internet.
? Where do secret keys go on a server?
- In the code on GitHub
- On the home page
* In the environment variables of the host
- In the file name
> That way they're never in your repository.
? Your app runs at home but not on the server. Where do you look first?
- In the mirror
* In the logs
- In the CSS
- In the recycle bin
> They usually show the missing package or setting.
