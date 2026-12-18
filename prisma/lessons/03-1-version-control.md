=== what-is-version-control
title: What is Version Control?
line: A time machine for your project.
minutes: 6
tags: git
used: Going back to yesterday's working code | Seeing who changed a line | Trying an idea without risk
--- simple
Have you ever had files like these?

```
project.py
project_new.py
project_final.py
project_final_REALLY.py
```

Which one works? What changed between them? Nobody knows.

**Version control** solves this. It's a tool that remembers every version of your project that you choose to save. You keep one clean folder, and the history is stored behind it.

Think of save points in a game. Before a hard level, you save. If it goes badly, you go back and try again.
--- understand
**What it gives you**

| Need | How version control helps |
|---|---|
| "It worked yesterday!" | Go back to yesterday |
| "What did I change?" | Compare two versions, line by line |
| "Why is this here?" | Read the note saved with that change |
| "Two of us are editing" | Combine both people's work |
| "I want to try something" | Use a separate copy, and throw it away if it fails |

**Each save point has:**

- the changes themselves
- who made them, and when
- a short message explaining why

**It isn't the same as a backup.** Google Drive copies your files as they change. Version control saves the versions **you** choose, with a reason. Also, if your history lives only on your laptop, losing the laptop loses everything. That's why people also send a copy to a service such as GitHub.

**How this connects to AI:** an experiment changes many small things. If a model suddenly does better, you need to know exactly which code produced it. Version control can tell you.
--- deep
**Two families:**

- **Centralised** systems, such as Subversion, keep the history on one server. You need the server for most actions.
- **Distributed** systems, such as Git, normally give everyone a copy of the whole history. You can save, compare and go back while offline.

**What belongs in it?** Text that people write: code, notes, settings, small examples. Comparing versions works line by line, so text suits it well.

**What doesn't?**

- **Secrets,** such as passwords and API keys. History remembers them even after you delete the file.
- **Things that can be rebuilt,** such as `.venv` or `node_modules`.
- **Large files.** Every version of a 2 GB model stays in the history, so the project becomes slow to copy.

For big files, AI teams use other tools. **Git LFS** keeps a small pointer in Git and the real file elsewhere. **DVC** does something similar for datasets. The Hugging Face Hub is also built for large model files.

**To repeat an AI experiment,** the code version isn't enough. You also need the data version, the settings, the random seed and the library versions. A good habit is to write the code version into every results file.
--- quiz
? What does version control do?
- Makes your code run faster
* Remembers versions of your project
- Fixes your mistakes for you
- Designs your app
> You choose when to save a version, and you can return to any of them.
? Which of these should NOT go into version control?
- Your Python code
- A README file
* A file with your passwords
- Your notes
> The history keeps it even after you delete the file.
? How is it different from Google Drive?
* You choose the save points and write why you made them
- It works only with photos
- It deletes old versions
- It needs no computer
> That makes the history useful, and not just a pile of copies.

=== why-git
title: Why Git?
line: The version control tool that nearly everyone uses.
minutes: 5
tags: git
needs: what-is-version-control
used: Building apps in a team | Saving your own projects | Working on open source
--- simple
There are several version control tools. **Git** is by far the most popular.

It was created in 2005 by **Linus Torvalds**, the person who started Linux. Thousands of people were working on Linux at the same time, and he needed a tool that was fast and reliable.

Today, students, small companies and the largest tech firms all use Git. It's free.

If you learn one tool besides Python, make it this one. Almost every programming job expects it.
--- understand
**Why did Git win?**

- **It works offline.** The whole history is on your computer, so you can save on a train.
- **It's fast.** Most actions don't need the internet.
- **Branches are easy.** You can try an idea in a separate line of work in a second.
- **It's hard to lose saved work.** Once you've saved a version, Git is very good at keeping it.

**What's hard about it?** Some words are strange at first: commit, stage, merge, rebase. Error messages can be long. Everyone finds Git confusing in the first week.

You can do most daily work with a few commands:

```
git status
git add
git commit
git push
git pull
```

This module teaches each one.

**How this connects to AI:** open AI projects share their code with Git. When a paper says "code available", it usually means a Git repository that you can copy and run.
--- deep
**Snapshots, not differences.** Many older tools store a file and a list of changes to it. Git thinks in **snapshots**: each version describes the whole project at that moment. A file that hasn't changed is stored only once and reused. Behind the scenes, Git also packs similar data together to save space.

**Everything has a fingerprint.** Git calculates a **hash** from the content, such as `a1b2c3d...`. Each version's hash also depends on the one before it. If somebody changes old history, every later hash changes, so it can't happen unnoticed.

**The three places.** Understanding these makes most of Git clear:

| Place | What's there |
|---|---|
| Working directory | The files you're editing |
| Staging area | What you've picked for the next save |
| Repository | The saved history |

**Other tools still matter.** Game studios with enormous art files often use Perforce. Some very large companies have built their own systems. **Jujutsu** is a newer tool that can work with Git repositories and tries to be simpler.

**Is Git enough for notebooks?** A `.ipynb` file mixes code, results and images in JSON, so comparisons are messy. Clear the outputs before saving, or use a tool such as `nbdime`, which understands notebooks.
--- quiz
? Who created Git?
- Guido van Rossum
- Bill Gates
* Linus Torvalds
- GitHub
> He made it in 2005 to manage the work on Linux.
? Can you save versions with Git without the internet?
* Yes, the history is on your own computer
- No, never
- Only at night
- Only on Linux
> You need a connection only to share your work or fetch other people's.
? What is the best way to start learning Git?
- Learn every command first
* Practise the few commands used every day
- Read its source code
- Wait until you get a job
> A handful of commands covers most daily work.

=== git-vs-github
title: Git vs GitHub
line: One is a tool on your computer. The other is a website.
minutes: 5
tags: git, github
needs: why-git
used: Showing your projects to employers | Working with a friend in another city | Keeping a copy of your code online
--- simple
The names sound alike, but they're two different things.

- **Git** is a **tool** on your computer. It saves versions.
- **GitHub** is a **website**. It stores Git projects online, so you can share them.

Think of photos. Your camera takes them and keeps them. Instagram is where you share them. You can use a camera without Instagram.

In the same way, you can use Git without GitHub. But to work with others or show your projects, you need a place online.
--- understand
**Side by side**

| | Git | GitHub |
|---|---|---|
| What is it? | A program | A website and company |
| Where? | Your computer | The internet |
| Needs an account? | No | Yes |
| Made by | Linus Torvalds and volunteers | GitHub, owned by Microsoft since 2018 |
| Cost | Free | Free, with paid plans |

**GitHub adds things that Git doesn't have:**

- **Issues:** a list of problems and ideas
- **Pull requests:** asking for your change to be added
- **Actions:** running tests automatically
- **Pages:** free hosting for simple websites
- a profile that shows your work

**It isn't the only one.** GitLab and Bitbucket do a similar job. The Git commands stay the same.

**Public or private?** Anyone can see a public project. Only people you choose can see a private one. Free accounts can have both.

**How this connects to AI:** most open AI code lives on GitHub, while the trained models are often on Hugging Face, which also uses Git-style repositories.
--- deep
**What's a remote?** For Git, GitHub is simply another copy of the repository at some address. Git calls it a **remote**, and the main one is usually named `origin`. A project can have several.

**Signing in.** GitHub stopped accepting your account password for Git commands in 2021. There are three common ways:

| Way | Notes |
|---|---|
| Browser sign-in | Git for Windows or the GitHub CLI opens a page. Easiest |
| SSH key | A key pair on your computer. Good for daily use |
| Personal access token | A long secret used as a password. Give it few rights and an end date |

Turn on two-factor authentication for your account too. GitHub requires it for many people who contribute code.

**Public means public.** Programs search new commits for leaked keys within minutes. GitHub can detect and block many known types of secret, but not all. If you publish a key by mistake, **cancel that key first**, and clean the history second. Deleting the file isn't enough, because the old version is still there.

**You aren't locked in.** Your full Git history can move to another service with a couple of commands. Issues, pull requests and settings belong to GitHub and need a separate export.

**Licences matter.** Code on a public page isn't free to use in any way you like. Without a licence, the author keeps all rights. Look for a `LICENSE` file before you copy code into your project.
--- quiz
? What is GitHub?
- Another name for Git
- A programming language
* A website that stores Git projects
- A code editor
> Git is the tool. GitHub is one place to share what you make with it.
? Can you use Git without GitHub?
* Yes
- No
- Only if you pay
- Only for one day
> Git works fully on your own computer.
? You published an API key on GitHub by mistake. What should you do first?
- Delete the file and relax
- Rename the project
- Wait to see if anyone notices
* Cancel the key so that it stops working
> The old version stays in the history, and programs look for leaked keys all the time.
