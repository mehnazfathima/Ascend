=== html
title: HTML
line: The building blocks of every web page.
minutes: 7
tags: web
used: Headings and text on a page | Forms for signing up | Links and pictures
--- simple
Every web page is built with **HTML**. It tells the browser **what** is on the page: a heading, a paragraph, a picture, a button.

You write it with **tags**. Most come in pairs, an opening one and a closing one with a slash:

```html
<h1>My Cats</h1>
<p>I have two cats.</p>
<button>Say hello</button>
```

Think of a house. HTML is the walls, doors and windows. Colours and furniture come later, with CSS.

Save this in a file called `index.html` and double-click it. Your browser shows your first web page.
--- understand
**A complete page:**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Ask the AI</title>
</head>
<body>
  <h1>Ask the AI</h1>
  <form>
    <label for="question">Your question</label>
    <input id="question" name="question">
    <button>Send</button>
  </form>
</body>
</html>
```

- `<head>` holds information **about** the page.
- `<body>` holds what people see.
- The `viewport` line makes it fit on phones.

**Tags you'll use a lot:**

| Tag | For |
|---|---|
| `<h1>` to `<h6>` | Headings |
| `<p>` | A paragraph |
| `<a href="...">` | A link |
| `<img src="..." alt="...">` | A picture |
| `<ul>` and `<li>` | A list |
| `<button>`, `<input>` | Things to click and fill in |
| `<div>` | A box to group things |

**Attributes** give more information, such as `href` in a link.

**`alt` describes the picture** for people who can't see it. A screen reader reads it aloud.

**HTML isn't a programming language.** It describes things but doesn't decide or calculate anything.

**How this connects to AI:** a chat window is a list of messages, a text field and a button. You now know all three parts.
--- deep
**Tags with meaning.** You could build everything from `<div>`. But `<header>`, `<nav>`, `<main>`, `<article>` and `<footer>` say what a part is for. Screen readers, search engines and AI tools that operate a browser all benefit.

**Use a real button.** A `<div>` with a click handler looks the same but can't be reached with the Tab key, and a screen reader doesn't announce it. `<button>` can do this for free. Links go **to a place**, and buttons **do something**.

**Every input needs a label.** The grey placeholder text doesn't replace it, since it disappears when you type.

**The right input type** helps on phones: `type="email"` shows the `@`, and `type="number"` shows digits. With `required` and `maxlength`, the browser checks before sending. But people can get around this check, so the server must check again.

**Don't insert foreign text as HTML.** If a user, or a language model, writes `<img src=x onerror="...">`, and you place it in the page as HTML, the code runs in the browser of every visitor. That's **cross-site scripting** (XSS). Insert it as plain text. If you show a model's Markdown, use a library that removes dangerous parts.

**What the browser does.** It turns the text into a tree, the **DOM**. JavaScript changes this tree, not your file. "View source" shows the original, and the developer tools (F12) show the current state. Browsers repair broken HTML silently, so a forgotten closing tag leads to a strange layout and no error message. A validator finds it.

**Loading order.** `<script defer src="app.js"></script>` runs your script after the page has been read. Without `defer`, it may look for a button that doesn't exist yet.

**Pictures** should have `width` and `height`. The browser then keeps the space free, and the text doesn't jump. `loading="lazy"` loads pictures further down only when they're needed, which saves mobile data.
--- quiz
? What does HTML describe?
* What is on the page
- How fast the page is
- Which colours it has
- Who visits it
> Colours and layout are the job of CSS.
? Which tag makes a link?
- <p>
- <img>
* <a>
- <li>
> The address goes into the href attribute.
? What is the alt text of a picture for?
- It changes the size
* It describes the picture for people who can't see it
- It hides the picture
- It's the file name
> Screen readers read it aloud, and it shows if the picture doesn't load.

=== css
title: CSS
line: Make a web page look good.
minutes: 7
tags: web
needs: html
used: Colours and fonts | Layout on phone and computer | Dark mode
--- simple
HTML builds the house. **CSS** paints it and puts in the furniture.

```css
h1 {
  color: darkblue;
  font-size: 40px;
}
```

Read it as: "Every `h1` should be dark blue and 40 pixels high."

Each rule has two parts: **who** (the selector, here `h1`) and **what** (the lines in the curly brackets).

Connect the file to your page in the `<head>`:

```html
<link rel="stylesheet" href="style.css">
```
--- understand
**Choosing elements:**

| Selector | Finds |
|---|---|
| `p` | All paragraphs |
| `.message` | Everything with `class="message"` |
| `#send` | The one with `id="send"` |
| `.chat p` | Paragraphs inside `.chat` |

Classes are the usual choice.

**Every element is a box,** from inside to outside:

1. content
2. **padding:** space inside the border
3. **border**
4. **margin:** space to the neighbours

**Placing things next to each other with flexbox:**

```css
.chat-form {
  display: flex;
  gap: 8px;
}
.chat-form input {
  flex: 1;
}
```

The text field takes all the free space, and the button stays beside it.

**For different screens:**

```css
.page { padding: 16px; }

@media (min-width: 800px) {
  .page { max-width: 700px; margin: 0 auto; }
}
```

Start with the phone, and add changes for larger screens.

**Nothing happens?** Press F12, click on the element and look at which rules apply. A crossed-out line was beaten by another rule.

**How this connects to AI:** people judge an app within seconds. A clean, readable page makes even a small AI project look serious.
--- deep
**Which rule wins?** If two rules set the same thing, the more **specific** one wins: an id beats a class, and a class beats a tag. If they're equal, the later one wins. `!important` beats them all and soon leads to a fight of `!important` against `!important`. With **layers** (`@layer`), you can set the order in a cleaner way.

**Size that makes sense.** Put this at the top of every project:

```css
*, *::before, *::after { box-sizing: border-box; }
```

Without it, padding and border are added to `width`, and a box with `width: 100%` sticks out of the page.

**Units.** `rem` follows the font size that the user has chosen, so it's kinder to people with weak eyesight than `px`. `ch` is about one character wide. `max-width: 65ch` gives a comfortable line length.

**Flexbox or grid?** Flexbox is for one direction, a row or a column. Grid is for rows **and** columns:

```css
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
}
```

This makes as many columns as fit, without a single media query.

**A classic flexbox bug.** A long word or a wide code block pushes a flex item beyond the screen, because items don't shrink below their content by default. `min-width: 0` on the item solves it. You'll need this in chat apps.

**Colours as variables** make dark mode easy:

```css
:root { --bg: white; --text: #222; }
@media (prefers-color-scheme: dark) {
  :root { --bg: #111; --text: #eee; }
}
body { background: var(--bg); color: var(--text); }
```

**Readable for everyone.** Normal text needs a contrast of at least 4.5 to 1. Light grey on white often fails. Don't remove the focus outline unless you replace it with something just as visible, since people who use a keyboard need it. Respect `prefers-reduced-motion` for those who feel sick from animations.
--- quiz
? What is CSS for?
- Storing data
* The look of a page: colours, sizes and layout
- Answering questions
- Sending emails
> HTML says what's there, and CSS says how it looks.
? What does the selector .message find?
- All paragraphs
- The element with the id message
- The word "message"
* All elements with the class message
> A dot stands for a class, and a # for an id.
? What is the space inside an element's border called?
* Padding
- Margin
- Gap
- Font
> Margin is the space outside the border.

=== javascript
title: JavaScript
line: The language that makes web pages do things.
minutes: 8
tags: web, javascript
needs: css
used: Reacting to a click | Loading new messages | Games in the browser
--- simple
HTML is the house, and CSS is the paint. **JavaScript** is the electricity: you press a switch, and something happens.

```html
<button id="hello">Click me</button>

<script>
  const button = document.getElementById("hello");
  button.addEventListener("click", () => {
    button.textContent = "Hello!";
  });
</script>
```

In words: "Find the button. When someone clicks it, change its text."

It's a real programming language, with variables, conditions, loops and functions, as in Python. But the spelling is different.

**Java and JavaScript** aren't the same, just as a car isn't a carpet.
--- understand
**Python and JavaScript compared:**

| Python | JavaScript |
|---|---|
| `name = "Asha"` | `const name = "Asha";` |
| `print(name)` | `console.log(name);` |
| `if x > 5:` | `if (x > 5) { ... }` |
| `def add(a, b):` | `function add(a, b) { ... }` |
| `f"Hi {name}"` | `` `Hi ${name}` `` |
| `True`, `None` | `true`, `null` |
| `==` | `===` |

**`const` or `let`?** Use `const` normally, and `let` if the value will change. `var` is the old way.

**Lists and objects:**

```javascript
const messages = [
  { role: "user", text: "Hi!" },
  { role: "assistant", text: "Hello, how can I help?" },
];

for (const m of messages) {
  console.log(m.role, m.text);
}

const texts = messages.map((m) => m.text);
```

`(m) => m.text` is a short function, like `lambda` in Python.

**Getting data from a server:**

```javascript
async function ask(question) {
  const response = await fetch("/api/ask", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ question }),
  });
  const data = await response.json();
  return data.answer;
}
```

`await` means "wait here until the answer arrives". The page stays usable meanwhile.

**Errors** appear in the **console**. Press F12 and look there first.

**How this connects to AI:** your AI probably runs in Python on a server. JavaScript in the browser takes the question, sends it and shows the answer.
--- deep
**`===` instead of `==`.** The double form converts types first, with odd results: `0 == ""` is true, and so is `null == undefined`. Use the triple form.

**`fetch` doesn't complain about a 500 error.** It fails only if there's no connection. Check it yourself:

```javascript
if (!response.ok) throw new Error(`Server said ${response.status}`);
```

**Showing an answer while it's being written:**

```javascript
const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
while (true) {
  const { value, done } = await reader.read();
  if (done) break;
  output.textContent += value;
}
```

The `TextDecoderStream` matters. A Hindi letter or an emoji consists of several bytes and may be cut between two pieces. Use `textContent` and not `innerHTML`, or text from the model could run as code.

**Let people cancel.** With `AbortController`, you stop a request: pass `signal` to `fetch` and call `controller.abort()`. Also switch off the button while it's running, so nobody sends twice.

**One thread.** JavaScript in the page does one thing at a time. A long calculation freezes everything, even scrolling. `await` helps when you're waiting, but not with heavy calculations. For those, there are **Web Workers**.

**Adding with strings.** `"5" + 1` gives `"51"`, and `"5" - 1` gives `4`. Values from input fields are always text, so use `Number(value)`.

**Changing or copying.** Two names can point to the same list, as in Python. `[...messages, next]` creates a new one. In React, this is essential.

**TypeScript** adds types: `function add(a: number, b: number)`. Your editor then finds many mistakes before you run anything. Most larger projects use it. The types vanish at run time, so they don't check data that arrives from outside. For that, you need a library such as Zod.

**Outside the browser.** With Node.js, Bun or Deno, JavaScript also runs on a server.

**AI in the browser.** Transformers.js runs small models directly on the user's device. The data stays there, but the first download can be large.
--- quiz
? What does JavaScript do on a web page?
- It only sets colours
* It makes the page react and change
- It stores the page on paper
- It replaces the internet
> For example, it reacts to clicks and loads new data.
? Which is the safer way to compare two values?
- =
- ==
* ===
- =>
> It also compares the type and doesn't convert anything first.
? Where do you find JavaScript errors?
* In the browser's console, for example with F12
- In the CSS file
- In your email
- On the printer
> The message usually shows the file and the line.

=== react
title: React
line: Build a page from small, reusable parts.
minutes: 8
tags: web, javascript
needs: javascript
used: Chat apps | Dashboards | Large websites with many parts
--- simple
Imagine building a castle from toy bricks. You have a window brick, a door brick and a tower brick, and you use them again and again.

**React** lets you build web pages like that. Each part is a **component**:

```
function Message({ text }) {
  return <p className="message">{text}</p>;
}
```

Now you can use it many times:

```
<Message text="Hi!" />
<Message text="How are you?" />
```

React came from Facebook, was published in 2013 and is free. It's one of the most widely used tools for building websites.
--- understand
**The code that looks like HTML** is called **JSX**. In curly brackets, you can write JavaScript. Two differences: `className` instead of `class`, and every tag must be closed.

**State: what the page remembers.** If it changes, React redraws the part:

```
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  return (
    <button onClick={() => setCount(count + 1)}>
      Clicked {count} times
    </button>
  );
}
```

`count` is the value, and `setCount` changes it. You never change `count` directly.

**A small chat:**

```
function Chat() {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");

  function send(event) {
    event.preventDefault();
    setMessages([...messages, { id: crypto.randomUUID(), text }]);
    setText("");
  }

  return (
    <form onSubmit={send}>
      {messages.map((m) => <p key={m.id}>{m.text}</p>)}
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <button>Send</button>
    </form>
  );
}
```

**Props and state:**

| Props | State |
|---|---|
| Come from outside | Lives inside |
| The component doesn't change them | Changed with `set...` |

**The idea behind it:** you describe **how the page should look** for a given state. React works out what must change on the screen.

**How this connects to AI:** in a chat app, the state is the list of messages. The AI's answer arrives, you add it, and the page updates by itself.
--- deep
**Create a new list. Don't change the old one.** `messages.push(m); setMessages(messages)` does nothing visible. React compares and sees the same list. Write `[...messages, m]`.

**The old value trap.** A function remembers the state from the moment it was created. With streaming, many updates come quickly, and some get lost. Pass a function instead:

```
setAnswer((previous) => previous + chunk);
```

**Keys.** Each item in a list needs a `key` that stays the same. The position in the list isn't good enough if items can be deleted or moved, because text in input fields then lands in the wrong row.

**`useEffect` is for the outside world:** timers, connections, browser functions. Tidy up at the end:

```
useEffect(() => {
  const id = setInterval(check, 5000);
  return () => clearInterval(id);
}, []);
```

In development, React's Strict Mode runs effects twice on purpose, to reveal missing clean-up. So an AI call in an effect costs you twice there. Calls that a user starts belong in the event handler.

**Don't store what you can calculate.** The number of messages is `messages.length`. A second state for it will sooner or later be wrong.

**Where should state live?** In the closest component that's above all those that need it. For data from a server, use a library such as TanStack Query or the tools of your framework. They take care of loading, errors and refreshing.

**Safe by default.** React shows `{text}` as text, not as HTML. The exception is `dangerouslySetInnerHTML`, and the name is a warning. For a model's Markdown, use `react-markdown`.

**The React Compiler** remembers results automatically, so you often no longer need `useMemo` and `useCallback` by hand.

**React alone isn't a complete website.** You also need page addresses, a server and a build tool. The React team recommends starting with a framework, such as Next.js. For practice or a pure browser app, Vite is fine.
--- quiz
? What is a component in React?
* A reusable part of a page
- A type of computer
- A database
- An error
> Small components are put together to make bigger ones.
? What happens when state changes?
- The browser closes
- The file is saved
- Nothing
* React updates the page to match
> You describe how it should look, and React does the rest.
? How do you add a message to a list in state?
- messages.push(m) and nothing else
* Set a new list: [...messages, m]
- Reload the page
- Change the HTML by hand
> React notices a change only when it gets a new list.

=== nextjs
title: Next.js
line: React plus everything a real website needs.
minutes: 8
tags: web, javascript
needs: react
used: A website with several pages | An AI app with its own server part | Online shops
--- simple
React gives you bricks. **Next.js** gives you the whole building plan: pages, a server, fast loading and a way to put it online.

The best part is how you make pages. A folder is an address:

```
app/
  page.tsx            → yoursite.com/
  about/page.tsx      → yoursite.com/about
  chat/page.tsx       → yoursite.com/chat
```

Create a folder, put a `page.tsx` in it, and the page exists.

It's made by the company Vercel and is free. The website you're learning on right now is built with Next.js!
--- understand
**Start a project** (you need Node.js):

```
npx create-next-app@latest my-app
cd my-app
npm run dev
```

Then open `http://localhost:3000`.

**A page:**

```
export default function Home() {
  return <h1>Welcome!</h1>;
}
```

**Important files:**

| File | For |
|---|---|
| `page.tsx` | The content of a page |
| `layout.tsx` | The frame around it, such as the menu |
| `loading.tsx` | What's shown while loading |
| `route.ts` | An address for data instead of a page |

**Two kinds of components:**

| Server component | Client component |
|---|---|
| Runs on the server | Also runs in the browser |
| Can read the database | Can react to clicks |
| The normal case | Needs `"use client"` at the top |

**A server part for your AI:**

```
// app/api/ask/route.ts
export async function POST(request: Request) {
  const { question } = await request.json();
  const answer = await askModel(question);   // your function, with the secret key
  return Response.json({ answer });
}
```

The browser talks to this address. The API key stays on the server, where nobody can see it.

**How this connects to AI:** this is the simplest safe way to build an AI app: a chat page in front, a small server part behind, all in one project.
--- deep
**Keep the key on the server.** Variables in `.env.local` can be read only on the server. If the name starts with `NEXT_PUBLIC_`, the value ends up **in the browser**. Never use that for secrets. The package `server-only` gives an error if you import a server file into a client component by mistake.

**Every address is public.** Route handlers and server actions can be called by anyone, not only by your page. Check in **each** one who is asking and whether the input makes sense. Add a limit per user, or somebody will use your AI budget for their own purposes.

**`"use client"` is a border.** Everything that such a file imports also goes to the browser. Set it as low as possible: at the button, not at the whole page. Data passed across the border must be simple, and anything in it can be read in the browser. So don't pass a whole user record from the database.

**Streaming an answer:**

```
export async function POST(request: Request) {
  const stream = await askModelStream(await request.json());   // a ReadableStream
  return new Response(stream, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
```

The AI SDK (`ai` on npm) offers ready-made parts for chat and streaming.

**Addresses with a variable.** `app/lesson/[slug]/page.tsx` catches `/lesson/html`. In current versions, `params` is a promise, so you write `const { slug } = await params;`.

**Versions change a lot.** Guides from two years ago often show the `pages` folder or other caching rules. Recent versions of Next.js ship their documentation inside the package, under `node_modules/next/dist/docs`. That's the version that fits your project, for you and for an AI assistant.

**Caching.** Ask for each piece of data: may it be old, and by how much? Personal data must never land in a cache that's shared by everyone.

**Where can it run?** On Vercel without setup, or with `next build` and `next start` on any server with Node.js, also in Docker.

**When not to use it?** For a simple page without a server, plain HTML or Astro is lighter. If your AI is in Python, FastAPI can be the back end, with Next.js only for the pages.
--- quiz
? How do you create the page /about in Next.js?
* With the file app/about/page.tsx
- With an entry in a database
- With a new computer
- With a CSS rule
> The folders decide the addresses.
? Where should the code with your secret AI key run?
- In the browser
- In a client component
* On the server, for example in route.ts
- In the CSS
> Visitors can read everything that reaches their browser.
? When do you need "use client"?
- On every page
* When a component reacts to clicks or uses state
- When reading the database
- Only on phones
> Other components can stay on the server.

=== tailwind-css
title: Tailwind CSS
line: Style your page with short, ready-made classes.
minutes: 6
tags: web
needs: css
used: Building a page quickly | One consistent look in a team | Styling AI-generated pages
--- simple
With normal CSS, you invent a class name, go to another file and write rules. **Tailwind CSS** gives you hundreds of small classes that you put straight into the HTML:

```html
<button class="bg-blue-600 text-white px-4 py-2 rounded">
  Send
</button>
```

Read it piece by piece:

- `bg-blue-600`: blue background
- `text-white`: white text
- `px-4 py-2`: space at the sides, space above and below
- `rounded`: round corners

It's like ordering a pizza by ticking boxes instead of writing the recipe.
--- understand
**The logic behind the names:**

| Class | Means |
|---|---|
| `p-4` | Padding on all sides |
| `mt-2` | Margin at the top |
| `text-lg`, `font-bold` | Larger text, bold |
| `flex gap-2` | Side by side, with a gap |
| `w-full` | Full width |
| `max-w-md mx-auto` | Not too wide, and centred |

The numbers are steps. `4` usually means 16 pixels, so one step is 4 pixels.

**Phone first.** Without a prefix, a class applies everywhere. With `md:`, it applies from medium screens upwards:

```html
<div class="p-4 md:p-8 md:flex">
```

**Other situations:**

```html
<button class="bg-blue-600 hover:bg-blue-700 disabled:opacity-50">
<p class="text-gray-900 dark:text-gray-100">
```

**For and against:**

| For | Against |
|---|---|
| Quick, with no names to invent | Long lines in the HTML |
| Sizes and colours fit together | You have to learn the names |
| Unused classes aren't in the final file | You still need to understand CSS |

**How this connects to AI:** AI coding tools use Tailwind very often, because everything is in one place. If you understand the classes, you can correct what they write.
--- deep
**Version 4 changed the setup.** You write one line in your CSS file:

```css
@import "tailwindcss";

@theme {
  --color-brand: #0f766e;
}
```

After that, `bg-brand` and `text-brand` exist. Older guides show a `tailwind.config.js` and three `@tailwind` lines. That's version 3.

**Don't put class names together.** Tailwind reads your files as plain text and looks for complete names. This doesn't work:

```
<p className={`text-${color}-600`}>
```

Write out the whole names:

```
const colours = { ok: "text-green-600", error: "text-red-600" };
<p className={colours[status]}>
```

**Which class wins?** Not the last one in the HTML, but the last one in the CSS file. `"p-2 p-4"` is therefore a riddle. The helper `tailwind-merge` removes such conflicts in components.

**Repetition.** If the same 12 classes appear in five places, make a **component**, not a new CSS class. `@apply` exists but takes you back to inventing names.

**Single values** go in square brackets: `w-[37rem]`, `grid-cols-[1fr_auto]`. If you often need this, your design lacks a step.

**Text from a model.** The base styles remove sizes and bullet points from headings and lists. An answer in Markdown then looks flat. The typography plugin solves it with the class `prose`.

**Don't forget people.** Tailwind doesn't check contrast or focus. `text-gray-400` on white is too pale for normal text. Use `focus-visible:outline-2` for the keyboard and `motion-reduce:` for people who don't tolerate animations.

**Ready-made parts.** shadcn/ui copies components into your project, so you can change them. Many AI-built websites look alike for that reason. Choose your own colours, fonts and spacing.
--- quiz
? Where do you write Tailwind's styles?
* As classes directly in the HTML or JSX
- In a database
- In an email
- In the browser's settings
> You combine many small, ready-made classes.
? What does md:p-8 mean?
- Eight paragraphs
- Only on phones
- Delete the padding
* More padding from medium-sized screens upwards
> Classes without a prefix apply to all sizes.
? Do you still need to understand CSS with Tailwind?
- No, never
* Yes, the classes stand for CSS rules
- Only on Windows
- Only for colours
> If you know flexbox, then flex and gap make sense at once.

=== web-apis
title: APIs
card: APIs for the Web
line: How programs talk to each other.
minutes: 7
tags: web, api
needs: javascript
used: Weather in an app | Paying online | Getting an answer from an AI
--- simple
You're in a restaurant. You don't go into the kitchen. You look at the menu, tell the waiter what you want, and the food arrives.

An **API** is that waiter for programs. A weather app doesn't measure the weather. It asks a weather service through its API, "How warm is it in Pune?" and receives, "31 degrees."

The app doesn't need to know **how** the service works. It only needs the menu: what can I ask, and what comes back?

API stands for **application programming interface**.
--- understand
**A request has:**

| Part | Example |
|---|---|
| Address (URL) | `https://api.example.com/weather?city=Pune` |
| Method | `GET` (read) or `POST` (send) |
| Headers | Extra information, such as a key |
| Body | The data you send, usually JSON |

**The answer has a number,** the status code:

| Code | Meaning |
|---|---|
| 200 | Fine |
| 400 | Your request is wrong |
| 401 | Who are you? Please sign in |
| 404 | Not found |
| 429 | Too many requests |
| 500 | The server has a problem |

A rule of thumb: 4xx means that you should change something, and 5xx that they should.

**In the browser:**

```javascript
const response = await fetch("https://api.example.com/weather?city=Pune");
if (!response.ok) throw new Error("Error " + response.status);
const data = await response.json();
console.log(data.temperature);
```

**The answer is usually JSON:**

```json
{ "city": "Pune", "temperature": 31 }
```

**Never put a secret key in the browser.** Everyone can read it there. Your page asks **your** server, and the server asks the other service.

**"Blocked by CORS policy"?** The browser protects users: a page may only read answers from other sites that allow it. The solution is usually to ask through your own server.

**How this connects to AI:** every chatbot in an app works like this. The question goes out in a POST request, and the answer comes back as JSON or as a stream.
--- deep
**What CORS protects, and what it doesn't.** It's a rule in the **browser**. It stops a strange website from reading data from another site in your name. It doesn't protect an API from programs: `curl` and Python ignore it. `Access-Control-Allow-Origin: *` is fine for public data, but wrong for anything behind a sign-in.

**Put variables into addresses safely:**

```javascript
const url = new URL("https://api.example.com/search");
url.searchParams.set("q", "tea & biscuits");
```

Without this, the `&` would start a new parameter. Don't put secrets in the address, as it's written to logs and to the browser history.

**Slow or broken.** Always set a time limit: `fetch(url, { signal: AbortSignal.timeout(10_000) })`. Repeat only when it makes sense: after 429, 502, 503 or a broken connection, with growing pauses. If the answer has a `Retry-After` header, follow it. Don't repeat a 400, because it will be wrong again.

**Safe to repeat?** `GET` should change nothing, and `PUT` and `DELETE` give the same result when repeated. A second `POST` may create a second order. Good payment APIs accept an **idempotency key** for this.

**Live answers.** Three ways:

| Way | For |
|---|---|
| Server-Sent Events | Server to browser, such as AI text |
| WebSocket | Both directions, such as games and voice |
| Asking again every few seconds | Simple, for slow jobs |

**The other way round: webhooks.** Here, the service calls **you**, for instance when a payment has arrived. Check the signature, as anyone can send something to your address. Answer quickly, and do the work afterwards. Expect the same message twice.

**Don't trust the shape.** Services change, and fields may be missing. Check the data at the border, for example with Zod. An error there is much easier to understand than `undefined` ten functions later.

**Other styles.** GraphQL lets the client choose its fields. gRPC is fast between servers. For most projects, JSON over HTTP is enough.
--- quiz
? What is an API?
- A type of browser
* A way for programs to ask each other for data or services
- A programming language
- A password
> The asking program only needs to know what it may ask and what comes back.
? What does status code 404 mean?
- Everything is fine
- Too many requests
- The server is on fire
* Not found
> Check the address.
? Your web page needs an AI service with a secret key. What is right?
* The page asks your server, and the server uses the key
- Write the key in the JavaScript
- Put the key in the address
- Show the key to all visitors
> On the server, visitors can't see the key.
