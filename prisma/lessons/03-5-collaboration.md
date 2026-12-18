=== github-issues
title: Issues
line: A shared list of problems and ideas.
minutes: 5
tags: github
needs: creating-a-repository
used: Reporting a bug | Planning the next features | Finding something to work on
--- simple
An **issue** is a note on a project's page. It says, "This is broken", "I have an idea" or "I have a question".

Think of the board in a school corridor where people pin notes such as "The tap on floor 2 is leaking". Everyone can see it, someone says "I'll fix it", and it comes down when the work is done.

To write one, open the project on GitHub, press **Issues**, then **New issue**.

Each issue has a number, such as **#12**, so people can refer to it easily.
--- understand
**A poor bug report:** "It doesn't work."

**A good one lets someone else see the problem:**

1. **What I did:** pressed Save with an empty name
2. **What I expected:** a message asking for a name
3. **What happened:** the app closed
4. **My computer:** Windows 11, Python 3.13
5. **The full error message,** copied as text

**Search first.** Somebody may have reported it already. If so, add a useful detail there.

**Useful features:**

| Feature | For |
|---|---|
| Labels | Sorting: `bug`, `idea`, `good first issue` |
| Assignees | Who's working on it |
| Milestones | Grouping things for a version |
| Checklists | `- [ ] write tests` inside the text |

**Even when you work alone,** issues are a great to-do list. The plan stays next to the code.

**Be polite.** In open source, many people answer in their free time. "Could you help me understand..." gets further than "Why is this still broken?".

**How this connects to AI:** if an AI library gives a strange error, search its issues for the message. You'll often find the answer before you finish typing your question.
--- deep
**The smallest example that fails.** Maintainers love it. Take your code and remove everything that isn't needed to show the problem. In about half the cases, you'll find the mistake yourself while doing it.

**Never include secrets or personal data.** Logs and screenshots may contain API keys, emails or names. Issues in public projects are public straight away, and edits keep a history.

**Don't report security holes in an issue.** You'd be telling attackers about it before there's a fix. Look for a `SECURITY.md` file or the **Report a vulnerability** button in the Security tab.

**Connecting work:**

- `#12` in a comment links to that issue.
- `Fixes #12` in a pull request closes it when the PR is merged.
- A commit message with `#12` shows up on the issue's page.

**Templates.** Files in `.github/ISSUE_TEMPLATE/` give people a form to fill in. That raises the quality of reports a lot.

**Issue or discussion?** Many projects keep issues for things that need work, and use **Discussions** for questions and opinions.

**GitHub Projects** shows issues as a table or as a board with columns such as To do, Doing and Done. For a small team, it's often all the planning software you need.

**Giving issues to AI.** Some coding agents can take an issue and open a pull request. The result depends heavily on how clearly the issue is written, just as with people. Remember that anyone can write an issue in a public project, so an agent that reads them may meet text that tries to give it harmful instructions. Limit what it's allowed to do.
--- quiz
? What is an issue on GitHub?
- A broken computer
* A note about a problem, idea or question
- A type of commit
- A paid feature
> It has its own number and a place for comments.
? Which report helps most?
- It's broken
- Please fix!!!
- Your app is bad
* Steps to repeat the problem, what you expected and the full error
> Someone else can then see the problem for themselves.
? What should you do before you open a new issue?
* Search to see if it's already reported
- Write it in capitals
- Email everyone
- Delete the project
> You may even find the solution there.

=== github-readme
title: README
line: The first page people read about your project.
minutes: 6
tags: github
needs: creating-a-repository
used: Explaining your project to a recruiter | Helping a teammate to start | Reminding yourself how it works
--- simple
A **README** is a file that explains your project. GitHub shows it on the front page.

It's like the back of a book. People read it and decide whether to go further.

A good one answers:

1. What is this?
2. How do I run it?
3. What does it look like?

Write it in a file called `README.md`. The `md` stands for **Markdown**, a simple way to format text.
--- understand
**The Markdown you need:**

```
# Big title
## Smaller title

**bold text**

- a list item
- another item

[a link](https://example.com)

![a picture](screenshot.png)
```

For code, put three backticks on the line before it and three on the line after.

**A simple plan:**

```
# Guessing Game

Guess a number from 1 to 100. The game says higher or lower.

![Screenshot](screenshot.png)

## How to run it

1. Install Python 3.10 or newer
2. Run: python game.py

## What I learned

Loops, random numbers and checking input.
```

**What makes it good:**

- One sentence at the top says what it does.
- A picture or a short moving image shows it working.
- Somebody new can follow the steps without asking you.

**Test it.** Ask a friend to run your project using only the README. Wherever they get stuck, add a line.

**How this connects to AI:** for an AI project, also say where the data came from, how good the results are and where it fails. An honest list of weak points makes you look more professional, not less.
--- deep
**For a portfolio project,** think about someone who has one minute. Put the result first, then the picture, then a link to try it. The technical details can come later.

**A longer list, when you need it:**

| Part | Why |
|---|---|
| What and why | Is this for me? |
| Demo or screenshot | Does it work? |
| Install and run | Can I try it? |
| Settings | Which environment variables are needed, **without real values** |
| How it works | A short overview or a diagram |
| Results | Numbers, and how they were measured |
| Limits | What it doesn't do |
| Licence | May I use it? |

**Show settings safely.** Add a file called `.env.example` with names and no real values:

```
API_KEY=your-key-here
```

**Model cards.** On Hugging Face, the README of a model is called a model card. It describes the intended use, the training data, the results and the risks. It's a good pattern for any AI project.

**Diagrams in text.** GitHub turns `mermaid` code blocks into diagrams, so they can be changed and compared like code.

**Keep it true.** A wrong instruction is worse than none. When you change how the program starts, change the README in the same commit.

**AI can write a README in seconds,** often with features your project doesn't have and lots of empty praise. Use it for a first draft, then check every command and delete what isn't true. Plain, specific sentences win: "Recognises 10 kinds of flower with 91% accuracy on 500 test photos" beats "A powerful cutting-edge solution".

**Where else can it live?** A README in a subfolder is shown when someone opens that folder. If a repository has the same name as your username, its README appears on your profile page.
--- quiz
? What is a README for?
- Storing passwords
* Explaining what a project is and how to use it
- Listing all your commits
- Running the program
> GitHub shows it on the project's front page.
? In Markdown, what does # My Project make?
- A comment
- A link
* A big title
- A list
> Use ## for a smaller one.
? What is the best way to check your README?
* Ask someone to follow it without your help
- Make it longer
- Add more colours
- Read it once
> Every place where they get stuck shows you what's missing.

=== github-pages
title: GitHub Pages
line: Put a simple website online for free.
minutes: 6
tags: github
needs: git-push
used: A portfolio site | A page for your project | Online notes or documentation
--- simple
**GitHub Pages** turns files in your repository into a website. It's free, and you get a real address:

```
https://your-name.github.io/project-name
```

You need at least one file called `index.html`:

```html
<h1>Hello! I'm Asha.</h1>
<p>Welcome to my first website.</p>
```

Push it to GitHub, turn on Pages, and after a minute or so your page is online. You can send the link to anyone.

It's like putting a poster in a window. People can look at it, but nothing behind it is running.
--- understand
**Turning it on:**

1. Push a repository with `index.html` in the main folder.
2. On GitHub, open **Settings**, then **Pages**.
3. Under "Build and deployment", choose **Deploy from a branch**.
4. Choose `main` and `/ (root)`, then save.
5. Wait a little and refresh. The address appears at the top.

After that, every push updates the site.

**What it can and can't do:**

| Works | Doesn't work |
|---|---|
| HTML, CSS, JavaScript | Python on the server |
| Pictures and videos | A database |
| A portfolio or documentation | User accounts |

Pages hosts **static** sites. Every visitor gets the same files.

**A site for you:** name the repository `your-name.github.io`, and the address has no project name at the end.

**"404 not found"?** Check that the file is called exactly `index.html`, that Pages is turned on, and that you've waited a few minutes. Capital letters matter in file names.

**How this connects to AI:** you can't run a Python model here. But you can show your results, explain your project and link to a live demo on a service such as Hugging Face Spaces.
--- deep
**Public by default.** On a free plan, Pages works for public repositories, and the site can be seen by everyone. Don't assume that a site is private because the repository is. That needs a special paid plan.

**Never put an API key in the site's JavaScript.** Anyone can open the browser's tools and read it. If your page needs to call a paid AI service, you need a small server in between that keeps the key. Pages can't do that part.

**Sites that need building.** React and similar tools create the final files with a build step. Choose **GitHub Actions** as the source, and a workflow builds and publishes the site. One common trap is that your site lives under `/project-name/`, so links that start with `/` point to the wrong place. Most tools have a "base path" setting for this.

**Jekyll.** With the branch method, GitHub runs a tool called Jekyll, which ignores files and folders that begin with an underscore. If some go missing, add an empty file named `.nojekyll`.

**Your own address.** You can connect a domain that you've bought. Add the records at your domain provider, enter the name in the settings and tick **Enforce HTTPS**. If you stop using Pages, remove those records. Otherwise, someone else may be able to show their own site under your name.

**Limits.** GitHub publishes soft limits, such as a site size of 1 GB and about 100 GB of traffic per month. It isn't meant for running an online shop.

**Alternatives.** Vercel, Netlify and Cloudflare Pages also host static sites free of charge, and they can run small server functions as well. You'll meet some of them in the deployment module.
--- quiz
? What can GitHub Pages host?
* A static website with HTML, CSS and JavaScript
- A Python server
- A database
- A mobile app
> It sends files to visitors and runs nothing on the server.
? What should the main page file be called?
- home.docx
- main.py
* index.html
- page1
> Servers look for that name when someone opens your address.
? Why shouldn't you put an API key in your page's JavaScript?
- It makes the page slow
* Every visitor can read it
- JavaScript doesn't allow letters
- GitHub charges for it
> Everything in the browser is visible. Keep keys on a server.

=== open-source-basics
title: Open Source Basics
line: Software that anyone can read, use and improve.
minutes: 6
tags: github
needs: pull-requests
used: Using Linux, Python or Firefox | Learning from real code | Helping a project you like
--- simple
**Open source** means that the code is public, with a licence that lets people use it, change it and share it.

You use it every day. Python, Linux, Firefox and Git are all open source.

Think of a community kitchen. Anyone can cook there, use the recipes and improve them. There are still rules: clean up, and respect others.

You can help too, even as a beginner. Fixing a spelling mistake in the instructions is a real contribution.
--- understand
**Free to use isn't the same as open source.** Some apps cost nothing, but you can't see or change the code. Other projects show their code but limit what you may do with it. The **licence** decides.

**Ways to help:**

| Kind | Example |
|---|---|
| Documentation | Make an unclear step clear |
| Bug reports | Write steps that show the problem |
| Translation | Add Hindi or Tamil texts |
| Code | Fix a small bug |
| Answering questions | Help others in the discussions |

**Your first contribution:**

1. Choose a project you actually use.
2. Read `CONTRIBUTING.md`, which explains how they work.
3. Look for issues labelled `good first issue`.
4. Say that you'd like to work on it.
5. Fork, change, and open a pull request.

**It may take time.** A reply can take days or weeks. They may ask for changes or say no. That's normal and isn't about you.

**Why do it?** You read good code, get feedback from experienced people and have public proof of your work.

**How this connects to AI:** PyTorch, scikit-learn and Hugging Face Transformers are all open source. The tools of modern AI were built in public by thousands of people.
--- deep
**Open weights aren't always open source.** Some companies publish a model's weights, so you can run it yourself. But they may not share the training data or the code, and the licence may have limits, for example on commercial use or on very large companies. The Open Source Initiative has published a definition of open source AI, and many well-known "open" models don't meet it. Say "open weights" if that's what you mean, and read the licence.

**Who pays for it?** Some maintainers are employed by companies. Many do it in the evenings. Important parts of the internet depend on one or two tired people. If your company profits from a project, sponsoring it is cheap insurance.

**Supply chain attacks.** In 2024, a hidden back door was found in `xz`, a small compression tool. Someone had spent years earning the maintainers' trust. An engineer noticed only because logins had become half a second slower. Open code **can** be checked by everyone, but that doesn't mean somebody has checked it.

**Protect your own projects:** pin versions, let a tool such as Dependabot report known problems, and don't add a package for something you can write in five lines.

**AI-written contributions.** Maintainers now receive many pull requests and security reports written by AI that look good and are wrong. Some projects limit or forbid them. If you use AI, follow the project's rules, say so if they ask, test the change yourself and be able to explain every line. Otherwise you're taking time from volunteers.

**Contributing from a job.** Check your contract. In some companies, the code you write belongs to them, even in your free time. Some projects also ask you to sign a contributor agreement. Read it first, and ask a parent or guardian if you're under 18.
--- quiz
? What makes software open source?
- It's free of charge
- It has no mistakes
* Public code with a licence that allows use, change and sharing
- It was made by a student
> Price isn't the point. The licence decides.
? Which of these is a real contribution?
* Fixing an unclear sentence in the instructions
- Pressing refresh
- Writing "nice"
- Asking for a new feature ten times
> Clear documentation helps everyone who comes after you.
? Where do you find a project's rules for contributing?
- In its logo
- In the last commit
- On the maintainer's holiday page
* In CONTRIBUTING.md
> Reading it first saves time for you and the maintainers.
