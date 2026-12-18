=== docker
title: Docker
line: Pack your program with everything it needs.
minutes: 8
tags: deployment, docker
needs: backend-deployment
used: "It works on my machine" | Starting a database with one command | Moving an app to another server
--- simple
You bake a cake at a friend's house. But the oven is different, the flour is missing, and the cake fails.

Now imagine bringing your whole kitchen with you. It works everywhere.

**Docker** does that for programs. It packs your program together with Python, the libraries and the settings into a **container**. It runs the same on your laptop, on a friend's computer and on a server.

Real shipping containers had the same idea: it doesn't matter what's inside. Every ship and every truck can carry them.
--- understand
**Three words:**

| Word | Like | What it is |
|---|---|---|
| Dockerfile | The recipe | A text file with instructions |
| Image | The frozen meal | The finished package |
| Container | The meal on the table | A running copy |

**A Dockerfile for an API:**

```
FROM python:3.13-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
CMD ["fastapi", "run", "main.py", "--port", "8000"]
```

Read it from top to bottom: take a small Linux with Python, go to the folder `/app`, install the packages, copy the code and start.

**Build and start:**

```
docker build -t my-api .
docker run -p 8000:8000 my-api
```

`-p 8000:8000` connects a door of your computer with a door of the container. Without it, you can't reach the program.

**Useful commands:**

| Command | Does |
|---|---|
| `docker ps` | Shows running containers |
| `docker logs NAME` | Shows the output |
| `docker stop NAME` | Stops one |

**Create a `.dockerignore`** with `.env`, `.git` and `.venv`. Otherwise, secrets end up in the image.

**How this connects to AI:** AI programs need exact versions of Python, libraries and graphics drivers. An image keeps a combination that works.
--- deep
**Why copy `requirements.txt` first?** Each line makes a **layer**, and Docker reuses unchanged ones. If only your code changes, the packages don't have to be installed again. If you copy everything first, each small change costs minutes.

**A container isn't a virtual machine.** It shares the operating system's kernel and only separates processes and files. So it starts in a second. But the separation is weaker. On Windows and Mac, Docker runs a small Linux in the background.

**Data disappears** with the container. What should stay goes into a **volume**:

```
docker run -v my-data:/app/data my-api
```

**Several containers together** with `compose.yaml`:

```
services:
  api:
    build: .
    ports: ["8000:8000"]
    environment:
      DATABASE_URL: postgresql://postgres:dev-only@db:5432/app
    depends_on:
      db: { condition: service_healthy }
  db:
    image: postgres:17
    environment: { POSTGRES_PASSWORD: dev-only }
    volumes: ["pg:/var/lib/postgresql/data"]
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres"]
      interval: 3s
volumes: { pg: {} }
```

Start it with `docker compose up`. Inside the network, the database is called `db`, not `localhost`. Here, `localhost` would mean the API container itself.

**Security:**

- Add a normal user with `USER`. By default, the program runs as root.
- Don't pass secrets with `ENV` or `ARG`. They stay readable in the image. Pass them when starting, or use `RUN --mount=type=secret`.
- Fix versions. `latest` is something else tomorrow.
- Scan the image for known holes, and rebuild it regularly.

**Smaller images.** PyTorch with graphics card support weighs several gigabytes. If you only use the CPU, install the CPU version. With a **multi-stage build**, you build in one image and copy only the result into a small one. Don't put models into the image but load them from storage or a volume.

**Graphics cards:** you need the NVIDIA Container Toolkit, then `docker run --gpus all`.

**Other processor.** An image built on a Mac with an M chip doesn't necessarily run on a normal server. Build with `--platform linux/amd64`.

**Licence.** Docker Desktop costs money for larger companies. Podman is a free alternative.
--- quiz
? What problem does Docker solve?
- Slow internet
* Programs that run on one computer but not on another
- Spelling mistakes
- Empty batteries
> The container brings along everything the program needs.
? What is a Dockerfile?
* A recipe for building an image
- A running program
- A photo
- A list of users
> From it, docker build makes an image, and docker run starts a container.
? You delete a container in which data was saved without a volume. What happens?
- Nothing
- The data is sent by email
- The data moves to GitHub
* The data is gone
> Use a volume for everything that should stay.

=== github-actions
title: GitHub Actions
line: Let GitHub do work for you after each push.
minutes: 7
tags: deployment, github
needs: git-push
used: Testing code automatically | Publishing a website | A job that runs every night
--- simple
Before each commit, you should run your tests. But people forget.

**GitHub Actions** is a tireless helper. You write down **when** it should do **what**. For example: "Whenever somebody pushes, run the tests."

Then, on each push, GitHub takes a fresh computer, does the work and shows you the result:

- ✅ All good
- ❌ Something is broken, and here is where

It's free for public repositories. For private ones, a certain number of minutes per month is included.
--- understand
**Create the file** `.github/workflows/test.yml`:

```yaml
name: Tests

on:
  push:
    branches: [main]
  pull_request:

permissions:
  contents: read

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v5
      - uses: actions/setup-python@v6
        with:
          python-version: "3.13"
      - run: pip install -r requirements.txt
      - run: pytest
```

| Word | Meaning |
|---|---|
| `on` | When it starts |
| `jobs` | The tasks. Several run at the same time |
| `runs-on` | Which kind of computer |
| `steps` | One thing after another |
| `uses` | A ready-made building block |
| `run` | Your own command |

Newer versions of the building blocks appear from time to time. Look at their page.

**In YAML, spaces matter.** Indent with two spaces, never with tabs.

**At a certain time:**

```yaml
on:
  schedule:
    - cron: "30 2 * * *"
```

That's daily at 2:30 in UTC, so 8:00 in India. It can start a little late.

**Secret keys** go to the repository settings, under **Secrets and variables**. In the file, you write `${{ secrets.MY_KEY }}`. Never write the key itself there.

**How this connects to AI:** you can test after each change whether your model or prompt still reaches its score. If it's worse, the change is stopped.
--- deep
**Faster with a cache:** `setup-python` has `cache: pip`. Cancel outdated runs:

```yaml
concurrency:
  group: ${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: true
```

Don't use this for deployments, though. A half-finished one is worse than a slow one.

**Several versions at once:**

```yaml
strategy:
  matrix:
    python: ["3.12", "3.13"]
```

Put the numbers in quotes. Otherwise, YAML turns `3.10` into `3.1`.

**Security matters here,** because a workflow has access to your code and your keys.

1. **Few rights.** `permissions: contents: read` as a start, and more only where needed.
2. **Foreign building blocks.** A tag such as `@v3` can be moved to other code later. In 2025, the popular action `tj-actions/changed-files` was changed by attackers, and many projects printed their secrets into the logs. Fix the full commit hash for actions from others.
3. **Text from strangers.** Don't write `${{ github.event.issue.title }}` directly into a `run` line. A title can contain commands. Pass it through `env` and use `"$TITLE"`.
4. **`pull_request_target`** runs with your secrets. Never run code from a stranger's pull request in it.

**No long-lived cloud keys.** With **OIDC**, GitHub proves to AWS, Google Cloud or Azure who it is, and gets access for a few minutes. Then there's no key to steal.

**Tests with a real model** cost money and vary. Divide them: fast tests with a fake answer on each push, and a small evaluation with the real model at night or on request. Compare with a threshold, not with an exact text.

**AI agents in workflows.** Some read issues and write code. Remember that anyone can write an issue. Without limits, a hidden instruction there gets the rights of your workflow.

**Testing locally** works in part with the tool `act`. Otherwise, add `workflow_dispatch:` under `on`. That gives you a button to start it by hand.
--- quiz
? What can GitHub Actions do?
- Write your homework on paper
* Run tasks automatically, such as tests after a push
- Repair your laptop
- Delete GitHub
> You describe when and what in a file in your repository.
? Where do the workflow files go?
- On the desktop
- In README.md
* In .github/workflows
- In .venv
> GitHub looks for them exactly there.
? How do you use a secret key in a workflow?
* Store it in the repository's secrets and refer to it by name
- Write it in the file
- Put it in the commit message
- Send it to a friend
> GitHub hides stored secrets in the logs, but still be careful not to print them.

=== ci-cd
title: CI/CD
line: Test every change, then publish it automatically.
minutes: 6
tags: deployment
needs: github-actions
used: Several updates a day | Finding mistakes before users do | Publishing without fear
--- simple
Picture a factory for toy cars. Each car goes along a belt: wheels on, check, paint, check, box. If something is wrong, the belt stops.

**CI/CD** is such a belt for software:

- **CI** (continuous integration): each change is **tested** automatically.
- **CD** (continuous delivery or deployment): if all is well, it's **published**.

In the past, many teams published twice a year, with fear and night shifts. Today, good teams do it many times a day, calmly, because each step is small and tested.
--- understand
**A typical belt:**

1. You push a change.
2. Is the code tidy? (a linter, such as Ruff)
3. Do the tests pass?
4. Build the package, for example a Docker image.
5. Publish it to a **test copy**. Try it there.
6. Publish it to the real users.
7. Watch: are there more errors than before?

If a step fails, it stops, and the users notice nothing.

**The two meanings of CD:**

| Name | The last step |
|---|---|
| Continuous **delivery** | Ready at any time. A person presses the button |
| Continuous **deployment** | Goes live by itself |

**Why small steps?** If 500 lines go out and something breaks, you search for hours. With 10 lines, you know at once.

**It only works with tests.** Without them, you only publish mistakes faster.

**How to start:** one workflow that runs your tests on each pull request. Then connect a host such as Vercel or Render to your repository, and it publishes each push to `main`. That's already CI/CD.

**How this connects to AI:** with AI apps, changes to prompts and models need testing too. "I only changed one sentence" has spoiled many an app.
--- deep
**Ways to publish carefully:**

| Method | Idea |
|---|---|
| Rolling | Replace the servers one after another |
| Blue-green | Two complete systems. Switch over, and back if needed |
| Canary | First 1% of users, then 10%, then all |
| Feature flag | The code is there, but switched off |

With a flag, **publishing** and **switching on** are two separate decisions. Remove old flags, or nobody will understand the code any more.

**Build once.** The image you tested must be exactly the one that goes live. If you build it again for the real system, a library may have changed in between. Only the settings differ.

**The database is the hard part.** You can take back code, but not deleted columns. Change in steps that fit both the old and new code: add, move, then remove later.

**How good is your belt?** The DORA research has used measures such as these for years:

- How often do you publish?
- How long from commit to users?
- What share of changes causes trouble?
- How fast do you recover?

The interesting result is that fast teams are usually also the more stable ones.

**Tests that sometimes fail** are poison. People get used to pressing "run again", and one day they miss a real error. Repair or remove them quickly.

**For AI, the belt has extra stations:**

1. Check the data: format, missing values, strange shifts.
2. Evaluate: the new model against the current one, on fixed examples, also for each user group.
3. Shadow mode: the new one answers as well, but nobody sees it.
4. Canary with real users, then compare.

People call this **MLOps**. A model is a product of code, data **and** settings. Version all three, or you can't go back.

**Who holds the key?** Your pipeline may publish to the real system. Whoever controls it controls everything. Protect `main`, let someone else review changes to the workflow files and separate test access from real access.
--- quiz
? What does CI mean in simple words?
- Copy the internet
- Call an inspector
* Test each change automatically
- Clean the computer
> Mistakes are found before they reach the users.
? Why are small changes better than one large one?
* If something breaks, you find the cause faster
- They use less paper
- Large changes are forbidden
- They have better names
> You have fewer lines to look through.
? What do you need before automatic publishing makes sense?
- A new logo
- A larger screen
- Ten servers
* Good tests
> Without them, mistakes go straight to your users.

=== cloud-basics
title: Cloud Basics
line: Other people's computers, rented by the minute.
minutes: 7
tags: deployment, cloud
needs: backend-deployment
used: Storing photos online | Renting a graphics card for an hour | Running an app worldwide
--- simple
"The cloud" sounds like the sky. In fact, it's huge halls full of computers that belong to companies such as Amazon, Microsoft and Google.

Instead of buying a computer, you **rent** one, for an hour or for years.

It's like electricity. You don't build a power station. You plug in and pay for what you use.

The best part: you can have a hundred computers in the morning and give them back at noon.

The dangerous part: if you forget to switch one off, the bill keeps growing.
--- understand
**How much do you want to look after yourself?**

| Type | You take care of | Like |
|---|---|---|
| **IaaS**: a rented computer | System, programs, updates | An empty flat |
| **PaaS**: a place for your app | Only your code | A furnished flat |
| **SaaS**: finished software | Only your data | A hotel |

Examples: a virtual server is IaaS, Render is PaaS, and Gmail is SaaS.

**Serverless** means that you upload a function, and it runs only when someone calls it. Servers exist, of course, but you don't see them.

**The large providers:**

| What you need | Amazon (AWS) | Microsoft (Azure) | Google Cloud |
|---|---|---|---|
| A computer | EC2 | Virtual Machines | Compute Engine |
| File storage | S3 | Blob Storage | Cloud Storage |
| Functions | Lambda | Functions | Cloud Run functions |
| AI models | Bedrock | Foundry | Vertex AI |

Names change now and then. The building blocks are the same everywhere.

**Regions.** You choose where your program runs, for example Mumbai or Frankfurt. Close to the users means fast. For some data, the law also says where it may be stored.

**Protect yourself from surprises:**

1. Set a **budget alert** before you start anything.
2. Protect the account with two-factor authentication.
3. Switch off what you don't need.

Note that an alert only sends a message. It doesn't normally stop anything.

**Do I need this now?** For your first projects, no. Vercel, Render or Hugging Face are simpler.

**How this connects to AI:** hardly anyone buys graphics cards for training. People rent them by the hour.
--- deep
**Who is responsible for what?** The provider protects the building and the hardware. You're responsible for access rights, settings and your data. Most known leaks come from the second part, for example storage that was set to "public" by mistake.

**Rights (IAM).** Give each program its own role with exactly what it needs. `"Action": "*"` is convenient and dangerous. Don't use the main account for daily work, and create no permanent keys for programs if roles are possible.

**What drives the bill:**

| Item | Notes |
|---|---|
| Computing time | Also when nobody uses it |
| Traffic **out** | Often overlooked. Data in is usually free |
| Forgotten things | Disks, addresses, test databases |
| Logs | Grow quietly |
| Graphics cards | Several dollars an hour |

```python
def monthly(per_hour, hours=24 * 30):
    return round(per_hour * hours, 2)

print(monthly(2.5), monthly(2.5, 40))  # 1800.0 100.0
```

A card for $2.50 an hour costs $100 for 40 hours of training, and $1,800 if you forget it.

**Cheaper:** **spot** machines cost far less but can be taken away at short notice. For training with regular checkpoints, that's fine. For the live website, it isn't.

**Scaling.** Vertically: a larger machine. Simple, but limited. Horizontally: more machines. For that, your server mustn't keep anything in its own memory or on its disk, since the next request may land on another machine.

**A cold start.** Serverless functions sleep when idle. Waking up takes from a fraction of a second to a minute, if a large model has to be loaded. Either keep one copy awake, or choose a smaller model.

**Zones.** A region has several separate data centres. If one fails, the others carry on, but only if you use more than one.

**Write down your infrastructure.** With Terraform or OpenTofu, servers and rights are described in files that you can review and repeat. Clicking in the console can't be repeated reliably, and nobody remembers later why something is set that way.

**Leaving later.** Containers, PostgreSQL and S3-compatible storage exist everywhere. Special services save time but tie you to one provider. Both can be right. Decide on purpose.
--- quiz
? What is "the cloud"?
- Water in the sky
* Computers in data centres that you rent
- A type of Wi-Fi
- A free hard disk
> You pay for what you use.
? What should you do before you start anything in the cloud?
- Buy a server
- Tell all your friends the password
* Set a budget alert
- Switch off the internet
> Forgotten machines keep costing money.
? You rent an empty virtual computer. Who installs the updates?
* You do
- Nobody has to
- The neighbours
- The browser
> With a rented app platform, the provider does much more for you.

=== vercel
title: Vercel
line: Put a web app online in a few minutes.
minutes: 6
tags: deployment, hosting
needs: nextjs, git-push
used: Publishing a Next.js app | A preview for each change | A portfolio website
--- simple
You've built a website and want to show it to the world. With **Vercel**, it goes like this:

1. Put your code on GitHub.
2. Sign in to Vercel with your GitHub account.
3. Choose the project and press **Deploy**.

After a minute or two, you get an address such as `my-app.vercel.app`.

From then on, each push to GitHub updates the website by itself.

Vercel is the company behind Next.js. So the two go together especially well. But other kinds of websites work too.
--- understand
**What it does for you:**

| Feature | What it's good for |
|---|---|
| Automatic publishing | Push, and it's online |
| **Previews** | Each branch gets its own address, so you can try before you merge |
| HTTPS | Set up automatically |
| Going back | One click to an earlier version |
| Functions | Small server parts, for example for an AI call |

**Keys:** enter them under **Settings**, **Environment Variables**. After a change, you must publish again.

**For AI apps:** your page is in Next.js, and the server part in `route.ts` calls the AI. The key stays in the settings.

**What does it cost?** There's a free plan for personal, **non-commercial** projects. As soon as you earn money with it, you need a paid plan. Look at the current limits on their website.

**What isn't it good for?**

- Running a large AI model itself: there are no graphics cards. Call a model through an API.
- Files that should stay: save them in a storage service or a database.

**Only a Python API?** FastAPI also works here. For programs that run all the time, Render or Railway may suit better.

**How this connects to AI:** a link that works says more in an application than ten pages of description.
--- deep
**What happens to your code?** Static files are spread worldwide and come from a place near the visitor. Server parts run as functions in a region that you choose. Put that region **next to your database**. If the function is in the USA and the database is in Mumbai, each query travels around half the world.

**Functions have limits:** a maximum running time (the default is 300 seconds), and 4.5 MB for a request or an answer. Let people upload larger files directly from the browser to a storage service.

**Functions don't remember anything reliably.** A global variable may still be there on the next call, or it may not. So a counter for "requests per user" in memory doesn't work. Use a database or Redis.

**Streaming works** with the normal Node.js runtime. Older guides recommend `runtime = "edge"` for that. It's no longer necessary, and Vercel advises against it.

**Connections to the database.** Many functions at once mean many connections. Use the pooled address from your database provider.

**Previews use real things.** If the preview has the same `DATABASE_URL` as the real site, you're testing on real customer data. Set separate values for **Production** and **Preview**. Preview addresses can be protected, so that strangers don't see unfinished work.

**What comes into the browser?** Anything with `NEXT_PUBLIC_` can be read by all visitors. These values are fixed when building, so changing them needs a new build.

**Costs under load.** You pay for use. A bot that calls your AI address thousands of times costs you twice: here and at the AI provider. Set a spending limit at both, add a limit per user, and switch on protection against bots.

**From the terminal:** `npm i -g vercel`, then `vercel` creates a preview, and `vercel --prod` publishes. `vercel env pull` gets the variables for development. They land in a file that mustn't go to Git.

**Could I leave?** Next.js also runs elsewhere, but some comforts such as image optimisation then need your own setup. Keep your logic independent of special functions, unless they save you a lot of work.
--- quiz
? What happens if you push to GitHub after connecting Vercel?
- Nothing
* The website is updated automatically
- The website is deleted
- You get a letter
> Other branches get their own preview address.
? What is a preview deployment?
* A separate address where you can try a change first
- A photo of the website
- A video advert
- An old version
> That way, you find mistakes before all visitors see them.
? What is Vercel NOT made for?
- Websites
- Next.js apps
- Small server functions
* Running a huge AI model on its own graphics cards
> Call such a model through an API instead.

=== netlify
title: Netlify
line: Simple hosting for websites, with extras.
minutes: 5
tags: deployment, hosting
needs: git-push
used: A personal website | A contact form without a server | A page for an event
--- simple
**Netlify** puts websites online, as Vercel does. The simplest way is fun: you drag a folder with your `index.html` into the browser window, and a moment later your page is on the internet.

Or you connect your GitHub repository. Then each push updates the site.

It started in 2014 and was one of the first services to make this so easy.

A nice extra is forms. If your page has a contact form, Netlify can collect the messages. You don't need your own server.
--- understand
**With GitHub:**

1. Choose **Add new site** and then your repository.
2. Enter the build command, such as `npm run build`.
3. Enter the folder with the finished files, such as `dist`.
4. Publish.

For plain HTML, leave the command empty, and use `.` as the folder.

**Settings in a file** are better than clicking, because they're stored in Git. Create `netlify.toml`:

```toml
[build]
  command = "npm run build"
  publish = "dist"
```

**A form without a server:**

```html
<form name="contact" method="POST" data-netlify="true">
  <label>Email <input type="email" name="email" required></label>
  <button>Send</button>
</form>
```

Form detection must be switched on in the site's settings.

**Netlify or Vercel?**

| | Netlify | Vercel |
|---|---|---|
| Best with | Many kinds of static sites | Next.js |
| Extra | Forms, uploading by drag and drop | Tight link with Next.js |
| Previews | Yes | Yes |

For a simple page, both are fine.

**What does it cost?** The free plan contains a monthly number of **credits**. Publishing, traffic and functions use them up. When they're gone, your sites pause until the next month. So don't publish after every comma.

**How this connects to AI:** a good place for a project page or portfolio. For calling an AI, there are small functions, so that your key stays secret.
--- deep
**"Page not found" after reloading.** In a single-page app, `/about` exists only in the browser. If someone opens it directly, the server finds no file. Add a rule to a file named `_redirects`:

```
/*  /index.html  200
```

200 means "deliver this file but keep the address". A 301 would really redirect.

**A function that hides your key,** in `netlify/functions/ask.mjs`:

```javascript
export default async (request) => {
  const { question } = await request.json();
  if (!question || question.length > 2000) {
    return new Response("Bad question", { status: 400 });
  }
  const answer = await askModel(question, process.env.AI_KEY);
  return Response.json({ answer });
};

export const config = { path: "/api/ask" };
```

`askModel` stands for your call to the AI provider. Normal functions have a short time limit. For long jobs, there are background functions with up to 15 minutes, but they don't return an answer to the visitor.

**"Works at home, fails in the build":**

- The Linux server tells `Logo.png` and `logo.png` apart. Windows doesn't.
- Another version of Node. Set `NODE_VERSION`.
- `CI=true` turns warnings into errors in some tools.

**Safer headers** in a file called `_headers`:

```
/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
```

**Spam in forms.** Add `data-netlify-honeypot="company"` and a hidden field of that name. People don't see it, but simple bots fill it in. In your privacy notice, mention that the messages are stored at Netlify.

**Local testing** with `netlify dev` imitates redirects and functions.

**Drafts.** `netlify deploy` creates a draft address, and only `--prod` changes the real site. This way, you can also build in GitHub Actions after your tests and upload the finished folder.
--- quiz
? What can you do with Netlify?
* Put a website on the internet easily
- Watch films
- Train large models
- Repair a computer
> You can drag in a folder or connect a GitHub repository.
? What is special about Netlify forms?
- They're printed on paper
- They work only in Hindi
* You can collect messages without your own server
- They need three databases
> You add an attribute to your HTML form.
? Why should you keep an eye on your credits in the free plan?
- They become coins
* When they're used up, your sites pause
- They make the site colourful
- They're a secret
> Each publication uses some of them.

=== render
title: Render
line: A simple home for servers and databases.
minutes: 6
tags: deployment, hosting
needs: backend-deployment
used: A FastAPI server | A PostgreSQL database | A job that runs every night
--- simple
Vercel and Netlify are great for web pages. But what if you have a **server in Python** that should always run?

**Render** is made for that. You connect your GitHub repository, say how your program starts, and Render runs it, with an address and HTTPS.

Databases, nightly jobs and static pages are available too.

It's like a flat with caretaker service. You live there, and others look after the heating and the roof.
--- understand
**Putting a FastAPI app online:**

1. Choose **New**, then **Web Service**, and pick your repository.
2. Build command: `pip install -r requirements.txt`
3. Start command: `fastapi run main.py --port $PORT`
4. Enter your keys under **Environment**.
5. Create it, and watch the log.

**The free plan sleeps.** If nobody visits for about 15 minutes, the server goes to sleep. The next visitor then waits about a minute. That's fine for a student project, but show a message such as "Waking up the server...".

**What Render offers:**

| Type | For |
|---|---|
| Web Service | Your API or website with a server |
| Static Site | Only HTML, CSS and JavaScript |
| Background Worker | Long jobs without an address |
| Cron Job | Something at a fixed time |
| PostgreSQL | A database |

**Careful with free databases:** they've been limited in time. Read the current conditions, and save your data regularly.

**Common problems:**

| You see | Reason |
|---|---|
| "No open ports detected" | Your server doesn't use `$PORT` |
| `ModuleNotFoundError` | Missing in `requirements.txt` |
| "Out of memory" | Too little memory, often because of PyTorch |

**How this connects to AI:** the small machines don't have room for a large model. Let your server call an AI API, or use a small model.
--- deep
**Everything in a file.** With `render.yaml` (a **Blueprint**), your setup is in Git:

```yaml
services:
  - type: web
    name: ask-api
    runtime: python
    region: singapore
    buildCommand: pip install -r requirements.txt
    startCommand: fastapi run main.py --port $PORT
    healthCheckPath: /health
    envVars:
      - key: AI_KEY
        sync: false
      - key: DATABASE_URL
        fromDatabase:
          name: ask-db
          property: connectionString
databases:
  - name: ask-db
    region: singapore
```

`sync: false` means "enter this by hand". So the key never goes into Git. Server and database must be in the same region, as only then can they use the fast internal connection.

**The disk is empty after each update.** Uploads and SQLite files disappear. You can book a permanent disk, but then only one copy of the server can run, and there's a short interruption on each update. Object storage is usually better.

**Don't trick the sleep.** Guides recommend calling the server every ten minutes. That uses up the free hours, and the provider may not like it. If it must always be awake, pay for the smallest plan.

**Database changes** belong in the **pre-deploy command**, such as `alembic upgrade head`. It runs once before the new version starts, and if it fails, the old version stays. In the start command, it would run at the same time in each copy.

**Long AI jobs.** Let the web service only accept the job and write it to a queue. A background worker processes it. This way, a slow job doesn't block the website, and both can grow independently.

**Shutting down cleanly.** On an update, your program receives `SIGTERM` and then has a limited time, 30 seconds by default. Finish open requests, and don't accept new ones.

**Choose the Python version** with the file `.python-version` or the variable `PYTHON_VERSION`. Otherwise, the default may change one day and break your build.

**Memory first.** If your service restarts without an error in the log, look at the memory curve. `import torch` alone needs several hundred megabytes.
--- quiz
? What is Render especially good for?
- Drawing pictures
* Servers and databases that run on the internet
- Writing emails
- Playing films
> It also hosts static pages and jobs at fixed times.
? A free Render server answers only after a minute. Why?
* It was asleep because nobody had visited for a while
- It's broken
- It's being painted
- The visitor typed too fast
> After waking up, it's fast again until the next break.
? Why does the start command contain $PORT?
- It's the price
- It's the password
- It makes the server faster
* Render tells the program on which port it must listen
> With a fixed, different port, Render doesn't find your server.

=== railway
title: Railway
line: Servers and databases as boxes on a board.
minutes: 5
tags: deployment, hosting
needs: render
used: A prototype with a database | A bot that always runs | Several small services together
--- simple
With **Railway**, you see your project as a drawing: one box for the server, one for the database, and lines between them.

Do you need a database? Click, and there's a new box.

Like Render, it takes your code from GitHub and runs it. It often recognises by itself what kind of program it is.

It's like a model railway: you place the parts on the board, connect them, and the train runs.
--- understand
**Getting started:**

1. Choose **New Project**, then **Deploy from GitHub repo**.
2. Railway looks at your code and builds it.
3. For the address, go to the service's settings under **Networking** and choose **Generate Domain**. Without this, nobody can reach it from outside.

**Adding a database:** **New**, then **Database**, then **PostgreSQL**. In your server's variables, you refer to it:

```
DATABASE_URL = ${{Postgres.DATABASE_URL}}
```

Your program reads the variable, and you never copy a password.

**What does it cost?** You pay for **use**: memory, computing time and traffic. When this was written, the free plan had $5 of usage per month, and the smallest paid plan cost $5 a month. Check the current prices.

**Railway or Render?**

| | Railway | Render |
|---|---|---|
| Price | By use | Mostly a fixed price per service |
| Overview | A board with boxes | A list |
| Good for | Trying out, several small services | Predictable costs |

Both are good. Take the one you get along with.

**Set a limit.** Since you pay for use, set a usage limit in your workspace.

**How this connects to AI:** a Telegram or Discord bot that calls an AI must run all the time. That's a typical small Railway project.
--- deep
**How is it built?** Railway uses its builder **Railpack** to recognise the language. If there's a `Dockerfile`, it uses that. With your own Dockerfile, you know exactly what's inside, and you can move more easily.

**Settings in Git** through `railway.json`:

```json
{
  "deploy": {
    "startCommand": "fastapi run main.py --port $PORT",
    "healthcheckPath": "/health",
    "restartPolicyType": "ON_FAILURE"
  }
}
```

**The private network.** Services in a project reach each other under `name.railway.internal`. This traffic doesn't leave the network and doesn't count as outgoing. If you use the public address of your own database instead, you pay for traffic for nothing, and the database is open to the internet. Switch off its public access if you don't need it.

**"Connection refused" inside?** The internal network uses IPv6, at least in older environments. Your server may have to listen on `::` and not only on `0.0.0.0`.

**Where does the money go?** Memory counts by the minute, even if nothing happens:

```python
def monthly_memory(gb, price_per_gb=10):
    return gb * price_per_gb

print(monthly_memory(0.25), monthly_memory(2))  # 2.5 20
```

The price here is an example. The point is that a service that holds 2 GB in memory costs eight times as much as one with 250 MB. So don't load large libraries you don't use.

**Sleeping** can be switched on for services with little traffic. They wake up on the next request. For a bot that keeps a connection open, it doesn't work.

**Environments.** Create a copy named `staging` with its own database. A pull request can even get its own temporary copy. Check which keys it uses.

**Databases are containers with a volume here.** It isn't a fully managed service. You're responsible for backups, updates and tuning. Set up automatic backups, and restore one as a test. For important data, a specialised provider such as Neon or Supabase may be the better choice.

**From the terminal:** `railway run python main.py` starts your program locally with the variables of the project. Be careful that you're not working with the real database by mistake.
--- quiz
? What can you see on Railway's project board?
* Your services and databases as connected boxes
- Train timetables
- Your emails
- Weather maps
> This makes it easy to see what belongs together.
? Your service is running, but nobody can open it. What is probably missing?
- A logo
- A second screen
* A public domain, which you must generate
- A longer name
> You'll find it in the settings of the service, under networking.
? How do you mostly pay at Railway?
- Per letter of code
* For what you use, such as memory and computing time
- Once for life
- With photos
> So set a limit to avoid a surprise.

=== hugging-face-spaces
title: Hugging Face Spaces
line: Show your AI to the world as a small demo.
minutes: 6
tags: deployment, hosting, python
needs: hugging-face
used: A demo of your own model | A project for your portfolio | Trying out other people's models
--- simple
You've trained a model that tells cats from dogs. How can your grandmother try it?

With a **Space**. It's a small web page at Hugging Face on which your AI runs. You upload a picture, press a button and see the answer.

You don't need HTML. The Python library **Gradio** builds the page for you:

```
import gradio as gr

def greet(name):
    return f"Hello {name}!"

gr.Interface(fn=greet, inputs="text", outputs="text").launch()
```

A text field, a button, a result: done!
--- understand
**A demo with a model:**

```
import gradio as gr
from transformers import pipeline

model = pipeline("image-classification", model="google/vit-base-patch16-224")

def classify(image):
    return {r["label"]: r["score"] for r in model(image)}

gr.Interface(
    fn=classify,
    inputs=gr.Image(type="pil"),
    outputs=gr.Label(num_top_classes=3),
    title="What's in this picture?",
).launch()
```

**Putting it online:**

1. Create a **New Space** on huggingface.co.
2. Choose a type, also called SDK.
3. Upload `app.py` and `requirements.txt`, with Git or in the browser.

**The three types:**

| SDK | For |
|---|---|
| Gradio | AI demos in Python |
| Docker | Anything else, such as FastAPI or Streamlit |
| Static | Only HTML and JavaScript |

**What's free?** This has changed. When this was written, static Spaces were free for everybody. For Gradio and Docker, you needed a paid plan, with one exception: free personal accounts could have up to two Gradio Spaces on **ZeroGPU**, a shared graphics card. Read the current rules before you plan.

**A Space on free hardware goes to sleep** when nobody uses it.

**Secrets** go into the settings under **Variables and secrets**, not into the code. A public Space shows its code to everyone!

**How this connects to AI:** a demo people can try is one of the best entries in a portfolio. Add to it what your model can't do.
--- deep
**ZeroGPU.** You get the graphics card only while a function runs. Mark it:

```
import spaces

@spaces.GPU(duration=60)
def generate(prompt):
    return pipe(prompt).images[0]
```

Load the model outside the function and move it to `"cuda"` there, as the documentation describes. Each visitor has a daily allowance. A shorter `duration` gives you a better place in the queue.

**Load once.** `pipeline(...)` belongs at the top of the file. Inside the function, the model would be loaded again on every click.

**The queue.** Gradio handles requests one after another, so that the memory isn't exceeded. You can set it: `demo.queue(max_size=20)` and `concurrency_limit` for each button. If you call an external API instead of a model of your own, a higher number makes sense.

**More freedom than `Interface`:**

```
with gr.Blocks() as demo:
    chat = gr.ChatInterface(fn=answer)
```

`answer(message, history)` can use `yield` and so show the text as it's being written.

**State per visitor.** A global Python variable is shared by **all** visitors. If you store the conversation there, strangers see each other's chats. Use `gr.State`.

**Your demo is also an API.** Each Gradio app can be called from programs, including the functions behind buttons that you've hidden on the page. If your Space uses a paid key, others can spend your money. Set a limit, or let visitors sign in with their own account (`gr.LoginButton`).

**The settings are at the top of the README:**

```yaml
---
title: Cat or Dog
sdk: gradio
app_file: app.py
---
```

With `sdk_version`, you fix the Gradio version. Without it, a later rebuild can break your demo.

**Files disappear** on a restart. For permanent data, use a storage bucket or write to a dataset. If you store what visitors enter, tell them.

**Duplicating** is the quickest way to learn. Copy a Space you like, change something and look at what happens. Respect the licence, and name the original.
--- quiz
? What is a Hugging Face Space?
- A room for astronauts
* A small web page on which an AI demo runs
- A hard disk
- A type of model
> Visitors can try your AI directly in the browser.
? What does Gradio do?
* It builds a simple web page for your Python function
- It trains models by itself
- It writes music only
- It translates HTML
> You say what goes in and what comes out.
? You store the chat in a global variable. What is the problem?
- It's too colourful
- It works only once
* All visitors share it and can see each other's chats
- It's written to GitHub
> Use gr.State, so that everyone has their own.
