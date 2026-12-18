=== creating-a-repository
title: Creating Repository
card: Creating a Repository
line: Make a home for your project on GitHub.
minutes: 6
tags: git, github
needs: git-commit
used: Publishing your first project | Starting a group project | Keeping a private copy of your work
--- simple
To share a project, create an empty repository on GitHub and connect your folder to it.

1. Sign in at github.com.
2. Press **+** at the top, then **New repository**.
3. Type a name, such as `guessing-game`.
4. Choose **Public** or **Private**.
5. Press **Create repository**.

GitHub then shows an address and a few commands to copy.

It's like renting an empty flat. You have an address now. Next, you move your things in.
--- understand
**Connect a project you already have.** Run these in your project folder, with your own address:

```
git remote add origin https://github.com/asha/guessing-game.git
git branch -M main
git push -u origin main
```

| Line | Means |
|---|---|
| `remote add origin` | "origin" is now a short name for that address |
| `branch -M main` | Call the branch `main` |
| `push -u origin main` | Send the work, and remember this connection |

**Leave the README box empty** if your project already has commits. Otherwise both sides have a different history, and your first push is refused.

**Starting from nothing?** Do the opposite. Tick the README box on GitHub, then clone the repository. The connection is made for you.

**Public or private?** Choose public for things you want to show. Choose private if it contains other people's data, or if you aren't sure. You can change it later.

**Before you make anything public,** check that no file contains passwords, keys or personal data. Check old commits too.

**How this connects to AI:** a public repository with a clear README and a working example is one of the best ways to show what you can do.
--- deep
**Names:** small letters and hyphens, short and clear. `house-price-predictor` says far more than `project1`.

**Checking the connection:**

```
git remote -v
```

To correct the address, use `git remote set-url origin <address>`.

**"Updates were rejected"** on the first push usually means that the GitHub side already has a commit, such as a README. If it's only that, run `git pull origin main --allow-unrelated-histories`, sort out any conflict and push again. Don't force the push unless you're sure nothing there matters.

**From the terminal only.** With the GitHub CLI:

```
gh repo create guessing-game --private --source=. --push
```

This creates the repository, connects it and pushes. Start private and make it public when you've checked it.

**Choosing a licence:**

| Licence | In short |
|---|---|
| MIT | Do almost anything, but keep the notice |
| Apache 2.0 | Similar, and it also covers patents |
| GPL | If you share a changed version, you must share its source under the same terms |
| None | Others may look but have no clear right to reuse it |

Models and datasets have their own licences, and some forbid commercial use. Check them before you publish something built on them.

**Good settings for a team:** protect `main`, so that nobody can push to it directly, and ask for a review before merging.

**If you make a public repository private,** copies and forks that already exist don't disappear. Treat anything that was ever public as known.
--- quiz
? What is "origin"?
- The first commit
* The usual short name for your remote repository
- The name of your computer
- A GitHub page
> It saves you from typing the full address every time.
? Your project already has commits. What should you do with the README box on GitHub?
* Leave it empty
- Always tick it
- Tick it twice
- It doesn't exist
> A README created there would give both sides different histories.
? What should you check before making a repository public?
- That it has exactly ten files
- That the name is long
* That no passwords, keys or private data are inside
- That nobody has seen it
> Check the old commits as well, because the history becomes public too.

=== git-push
title: Push
line: Send your commits to GitHub.
minutes: 5
tags: git, github
needs: creating-a-repository
used: Sharing today's work | Keeping a copy online | Updating a website that's built from GitHub
--- simple
Your commits stay on your computer until you send them. That's a **push**:

```
git push
```

Now your work is on GitHub, and others can see it if they have access.

Think of writing letters. `git commit` is writing the letter and putting it in an envelope. `git push` is dropping it in the post box. You can write several and post them together.
--- understand
**The full daily routine:**

```
git add main.py
git commit -m "Add high score"
git push
```

**The first time** on a new branch, you need a longer form:

```
git push -u origin main
```

`-u` links your branch to the one on GitHub. After that, `git push` is enough.

**Only commits are sent.** If you forget to commit, Git says `Everything up-to-date`, and your changes are still only on your computer. Check with `git status`.

**"Rejected":**

```
! [rejected]  main -> main (fetch first)
```

Someone else pushed before you, so GitHub has commits that you don't. Get them first, then push:

```
git pull
git push
```

**How often?** At least at the end of each day. If your laptop breaks, only the pushed work is safe.

**How this connects to AI:** many hosting services watch your repository. When you push, they build and publish the new version of your app by themselves.
--- deep
**Force pushing.** `git push --force` replaces the history on GitHub with yours. If a teammate pushed in the meantime, their commits vanish from the branch. If you truly need it, on your **own** branch after tidying the history, use the safer version:

```
git push --force-with-lease
```

It refuses if GitHub has something you haven't seen. One caution: if your editor fetches in the background, Git may think that you've seen it. Never force push to a shared `main`.

**Files that are too big.** GitHub refuses files over 100 MB. Deleting the file in a new commit doesn't help, because it's still in an earlier one. If you haven't pushed yet, undo those commits with `git reset --soft`, leave out the file and commit again. For history that's already shared, the tool is `git filter-repo`, and the whole team must be warned.

**Secrets may be blocked.** GitHub can stop a push when it recognises a key. Don't look for a way around the message. Remove the key from the commit and cancel it.

**Tags** mark versions and aren't sent by default:

```
git tag v1.0
git push origin v1.0
```

**Deleting a branch on GitHub:** `git push origin --delete old-idea`.

**Push often, merge carefully.** Pushing your own branch is harmless, even with half-finished work. The decision that matters is merging into `main`.
--- quiz
? What does git push do?
- Saves a new version
* Sends your commits to the remote repository
- Deletes old commits
- Opens GitHub in your browser
> Commit first. Only commits are sent.
? Git says "Everything up-to-date", but your change isn't on GitHub. Why?
* You haven't committed it
- GitHub is broken
- The file is too small
- You pushed too quickly
> Uncommitted changes are never pushed. Check git status.
? Your push is rejected because GitHub has newer commits. What do you do?
- Force it
- Delete the repository
* Pull first, then push
- Start a new project
> That brings in the other commits, so nothing is lost.

=== git-pull
title: Pull
line: Get the newest work from GitHub.
minutes: 5
tags: git, github
needs: git-push
used: Getting your teammate's changes | Working on two computers | Updating a project you cloned
--- simple
`git pull` is the opposite of push. It brings new commits **from** GitHub **to** your computer:

```
git pull
```

Imagine a shared notebook that a friend has written in. Before you add your part, you get the newest pages.

A simple habit prevents most trouble: **pull before you start working**, and push when you finish.
--- understand
**A day with two people:**

1. `git pull` to get what your friend did
2. work, `git add`, `git commit`
3. `git pull` again, in case something changed
4. `git push`

**Pull is really two steps:**

| Step | Command | Does |
|---|---|---|
| 1 | `git fetch` | Downloads the new commits |
| 2 | `git merge` | Combines them with yours |

If you only want to look, use `git fetch`. It doesn't touch your files.

**"Your local changes would be overwritten".** You've changed a file that the new commits also change. Commit your work first, then pull. If it isn't ready, put it aside:

```
git stash
git pull
git stash pop
```

`stash` puts your changes in a drawer, and `pop` takes them out again.

**A conflict** can happen if you both changed the same lines. Don't panic. There's a lesson on that soon.

**How this connects to AI:** open AI projects change every week. If you cloned one, pull before you report a problem. It may already be fixed. After pulling, check whether the list of packages changed too.
--- deep
**"Divergent branches".** If both sides have new commits, modern Git asks you to choose how to combine them:

| Choice | Result |
|---|---|
| `git pull --no-rebase` | A merge commit that joins both lines |
| `git pull --rebase` | Your commits are replayed on top of the new ones |
| `git pull --ff-only` | Only goes ahead if you have no new commits of your own |

`--rebase` gives a straight, tidy history. It rewrites **your** commits, so use it only for ones you haven't shared. Many careful people set `git config --global pull.ff only` and then decide each time.

**What fetch updates.** `origin/main` is your computer's memory of GitHub's `main`. Fetch moves that memory forward. Then you can look before you combine:

```
git fetch
git log --oneline main..origin/main
git diff main origin/main
```

The first shows which commits you're missing.

**Stopping halfway.** If a pull leads to a conflict you don't want to solve now, run `git merge --abort`, or `git rebase --abort` after a rebase. You're back where you began.

**Stash has limits.** It doesn't include new, untracked files unless you add `-u`. Stashes are easy to forget, so list them with `git stash list`. For anything you want to keep longer than an hour, a commit on a separate branch is safer.

**After pulling, your program may break** for reasons outside Git: new packages, a changed database or new settings. Read the README and reinstall the requirements before you search for a bug.
--- quiz
? What does git pull do?
* Gets new commits from the remote and combines them with yours
- Sends your work
- Deletes your files
- Creates a repository
> Pull brings work in, and push sends it out.
? What is a good habit in a team?
- Pull once a year
- Never pull
* Pull before you start working
- Push before you commit
> You start from the newest version and avoid many conflicts.
? Which command only downloads, without changing your files?
- git pull
* git fetch
- git commit
- git add
> You can then look at the new commits before combining them.

=== git-clone
title: Clone
line: Copy a whole project from GitHub to your computer.
minutes: 5
tags: git, github
needs: git-pull
used: Trying an open source project | Joining a team | Moving your own project to a new laptop
--- simple
To get a project from GitHub, **clone** it:

```
git clone https://github.com/asha/guessing-game.git
```

This creates a folder called `guessing-game` with all the files **and** the whole history.

To find the address, open the project on GitHub and press the green **Code** button.

It's like getting a full copy of a friend's notebook, including every old page. You can write in your copy without changing theirs.
--- understand
**After cloning:**

```
cd guessing-game
```

Then read the README. For a Python project, you usually need to:

1. create a virtual environment
2. install the packages from `requirements.txt`
3. run the program

**Clone or Download ZIP?** A ZIP has only the files. With a clone, you also get the history, and you can `git pull` updates later. Use clone.

**The connection is ready.** Git has already set `origin`, so you don't need `git init` or `git remote add`.

**Can I push to it?** Only if you have permission. Anybody can clone a public project, but only its members can change it. To suggest a change to someone else's project, use a **fork**. That's the next lesson.

**"Repository not found"** means that the address is wrong, or that the project is private and you aren't signed in with the right account.

**Be careful with code from strangers.** Cloning only copies files. **Running** the code is the risky part. Look at who made it, how many people use it and what it does before you run it.

**How this connects to AI:** cloning is usually the first step in trying a new model. Check the README for what it needs. Many projects expect a strong GPU and several gigabytes of downloads.
--- deep
**Two kinds of address:**

| | Looks like | Signing in |
|---|---|---|
| HTTPS | `https://github.com/asha/game.git` | Browser sign-in or token |
| SSH | `git@github.com:asha/game.git` | SSH key |

Both give the same result. HTTPS is easier to start with and works in most networks.

**Useful options:**

```
git clone <address> my-folder        another folder name
git clone --depth 1 <address>        only the newest version
git clone --branch v2.0 <address>    a certain branch or tag
```

**Missing files?**

- **Git LFS:** if a model file is only a few lines of text starting with `version https://git-lfs...`, you have the pointer and not the real file. Install Git LFS and run `git lfs pull`.
- **Submodules:** if a folder is empty, the project may include another repository. Run `git submodule update --init --recursive`.

**Other branches.** You get the history of all branches but see only the main one. `git branch -r` lists the rest, and `git switch name` opens one.

**Trying unknown code more safely:**

1. Read the install scripts and the list of packages.
2. Use a container or a separate computer, not just a virtual environment.
3. Don't have real keys or passwords in that environment.

Editors help here too. VS Code asks whether you trust a folder, because a project can contain tasks that run commands. Choose the restricted mode until you've had a look. The same care is needed with AI coding assistants: instructions hidden in a repository's files may try to steer them.
--- quiz
? What do you get with git clone?
- Only the newest files
- Only the README
* The files and the whole history
- A link
> You can also pull updates later, because the connection is set up.
? Do you need git init after cloning?
* No, it's already a repository
- Yes, always
- Only on Windows
- Only for Python projects
> The .git folder comes with the clone.
? What should you do before running code from a stranger?
- Turn off your antivirus
- Run it as administrator
- Nothing
* Look at what it does and who made it
> Copying files is safe. Running unknown code may not be.

=== git-fork
title: Fork
line: Your own copy of someone else's project on GitHub.
minutes: 5
tags: git, github
needs: git-clone
used: Suggesting a fix to a popular project | Building your own version of an app | Experimenting with someone's code
--- simple
You can't change a stranger's project on GitHub. But you can make **your own copy** of it, under your account. That's a **fork**.

Open the project and press the **Fork** button.

Suppose a friend has a great recipe. You copy it into your own recipe book and add more chilli. Their recipe stays as it was. If yours is better, you can show it to them, and they may decide to use it.
--- understand
**Fork and clone are different:**

| | Fork | Clone |
|---|---|---|
| Where is the copy? | On GitHub, in your account | On your computer |
| How? | A button on GitHub | `git clone` |
| Why? | You can push to it | You can work on it |

You often use both.

**Suggesting a change to someone's project:**

1. **Fork** it on GitHub.
2. **Clone** your fork.
3. Make a branch, change something and commit.
4. **Push** to your fork.
5. Open a **pull request** to ask the owner to take your change.

**Keeping your fork up to date.** The original keeps moving, but your copy doesn't move by itself. Press **Sync fork** on GitHub, then `git pull`.

**When you don't need a fork:**

- You only want to run the code. Clone it.
- You're already a member of the project. Make a branch.

**How this connects to AI:** many AI tools began as forks. Someone took an open project, adapted it and shared the result, if the licence allowed it.
--- deep
**Two remotes.** The usual names are `origin` for your fork and `upstream` for the original:

```
git remote add upstream https://github.com/original/project.git
git fetch upstream
git switch main
git merge upstream/main
git push
```

**Keep your `main` clean.** Do your work on branches and use `main` only to follow the original. Then updating never causes conflicts.

**Automatic checks in a fork.** When a stranger's pull request starts GitHub Actions, the project's secrets aren't given to it by default. Otherwise, anyone could open a pull request that steals them. Maintainers must be very careful with the `pull_request_target` setting, which runs with more rights.

**Forks aren't a secret place.** For a public project, your fork is public as well. Commits pushed to a fork can even be reached through the original project's address if someone knows the hash, also after the fork is deleted. So never push a secret to a fork, not even for a minute.

**The other meaning.** In open source, "a fork" can also be a project that splits in two because people disagree. MariaDB began as a fork of MySQL, and LibreOffice as a fork of OpenOffice.

**Licences still apply.** The button lets you copy a project on GitHub. What you may do with the code depends on its licence. Keep the original notices, and say what you changed if the licence asks for it.
--- quiz
? Where is a fork stored?
* On GitHub, in your account
- On a USB drive
- Only in your browser
- In the original owner's account
> A clone is the copy on your computer.
? Why fork a project?
- To delete it
- To make it run faster
- To become its owner
* To get your own copy that you're allowed to change
> You can then suggest your changes to the owner with a pull request.
? You only want to run someone's public code. What do you need?
- A fork and a pull request
* A clone
- A new GitHub account
- Their password
> A fork is useful only if you want to push changes.
