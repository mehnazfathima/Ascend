=== git-config
title: Git Config
line: Tell Git who you are, once.
minutes: 5
tags: git
needs: git-vs-github
used: Putting your name on your work | Choosing your favourite editor | Using a different email at work
--- simple
Every time you save a version, Git writes down who did it. So first, tell it your name and email. You do this once on each computer:

```
git config --global user.name "Asha Rao"
git config --global user.email "asha@example.com"
```

It's like writing your name inside a new school book.

Check what you've set:

```
git config --global --list
```

This doesn't create an account or log you in. It's only a label on your work.
--- understand
**What `--global` means:** use this for every project on this computer. Without it, the setting applies to one project only.

That's useful if you have a personal email and a work email. Inside the work project, run:

```
git config user.email "asha@company.com"
```

**One more setting worth having.** It names your first branch `main`, the same as on GitHub:

```
git config --global init.defaultBranch main
```

**Your email can become public.** If you publish a project, people can see the email in each commit. GitHub can give you a private address ending in `users.noreply.github.com`. Find it in your GitHub email settings and use it here.

**If you forget this step,** your first commit stops with `Please tell me who you are`. Run the two commands and try again.

**How this connects to AI:** in a team, the history shows who changed the data cleaning or the model settings, so you know whom to ask.
--- deep
**Three levels,** where the closest one wins:

| Level | Applies to | Where |
|---|---|---|
| `--system` | Everyone on the computer | Git's install folder |
| `--global` | You | `.gitconfig` in your home folder |
| `--local` | One project | `.git/config` in the project |

To find out where a value comes from, run `git config --list --show-origin`.

**Line endings.** Windows ends lines with two characters and Mac and Linux with one. Mixed teams can see whole files marked as changed. Put this in a file called `.gitattributes` in the project:

```
* text=auto
```

It works for everyone, whatever their own settings.

**Shortcuts:**

```
git config --global alias.st status
git config --global alias.lg "log --oneline --graph --all"
```

Now `git st` and `git lg` work.

**The name proves nothing.** Anyone can type any name and email here. To prove that a commit is yours, **sign** it with an SSH or GPG key. GitHub then shows a "Verified" label.

**Don't store tokens in a config file.** Use the credential manager that comes with Git for Windows, or the Mac keychain. Keep in mind that an address such as `https://token@github.com/...` is saved as plain text in `.git/config`.
--- quiz
? Why does Git need your name and email?
- To send you adverts
* To record who made each change
- To log in to GitHub
- To choose a password
> They're stored with every version you save.
? What does --global do?
- Publishes your project to the world
- Translates Git
* Uses the setting for all your projects on this computer
- Deletes old settings
> Without it, the setting applies to the current project only.
? Git says "Please tell me who you are". What do you do?
* Set user.name and user.email
- Reinstall Windows
- Create a new project
- Type your password
> After that, try your commit again.

=== git-repository
title: Repository
line: A project folder that remembers its history.
minutes: 5
tags: git
needs: git-config
used: A school project | The code for an app | A set of notes you keep for years
--- simple
A **repository** is a project folder with a history. People call it a **repo** for short.

It looks like a normal folder. The difference is a hidden folder inside it called `.git`, where Git keeps every saved version.

```
my-project/
    .git/          the history
    main.py
    README.md
```

Think of a diary with a lock. You see your files as usual, and the diary quietly remembers everything.

**Never edit or delete `.git`.** If you delete it, your files stay, but the history is gone.
--- understand
**Local and remote**

- A **local** repository is on your computer.
- A **remote** repository is on a service such as GitHub.

You work in the local one and send your versions to the remote.

**One project, one repository.** Don't put your whole Documents folder into one. And don't create one inside another, because Git gets confused about which is in charge.

**Files Git should ignore.** List them in a file named `.gitignore`:

```
.venv/
__pycache__/
.env
*.log
```

Git then leaves them out. This keeps your repository small, and it keeps secrets such as `.env` out of it.

**Create `.gitignore` at the start.** It works only for files Git isn't following yet.

**How do I know if a folder is a repository?** Type `git status`. If it isn't, you'll see `fatal: not a git repository`.

**How this connects to AI:** add your data and model files to `.gitignore` as well. They're often too big. Put a note in the README saying where to get them.
--- deep
**Inside `.git`:**

| Item | Holds |
|---|---|
| `objects/` | The content: files, folders and commits |
| `refs/` | Names such as branches and tags |
| `HEAD` | Where you are now |
| `index` | The staging area |
| `config` | Settings for this project |

A branch is only a small file containing the hash of a commit. That's why making one is instant.

**A file that Git already follows ignores `.gitignore`.** To stop following it and keep it on your disk:

```
git rm --cached secrets.txt
```

Old versions remain in the history. If it was a real secret, cancel it.

**Bare repositories** have no working files, only the history. Servers use them.

**Very big repositories.** `git clone --depth 1 <address>` brings only the newest version, which is much faster when you don't need the history. This is common in automatic builds.

**One large repository or many small ones?** A **monorepo** keeps several projects together, so one change can cover all of them. Separate repositories are simpler to understand and to give access to. For your first projects, use one each.

**Don't put a repository in a synced folder** such as OneDrive or Dropbox. Both tools write to `.git`, and the history can be damaged. Use a normal folder and push to GitHub for a copy.
--- quiz
? What makes a folder a Git repository?
- A special name
* A hidden .git folder inside it
- A password
- At least ten files
> That's where the history is stored.
? What does .gitignore do?
- Deletes files
- Hides your project
- Ignores error messages
* Lists files that Git should leave out
> Use it for things such as .env, .venv and large data files.
? What happens if you delete the .git folder?
* Your files stay, but the history is lost
- Nothing at all
- Your computer stops
- Git makes a new history by itself
> Leave that folder alone.

=== git-init
title: Git Init
line: Start keeping history in a folder.
minutes: 5
tags: git
needs: git-repository
used: Starting a new project | Adding history to an old project | Practising Git safely
--- simple
To turn a folder into a repository, go into it and type:

```
git init
```

That's all. Git answers with something like `Initialized empty Git repository`.

It's like opening a new notebook. The pages are blank. Git is ready, but it hasn't saved anything yet.

You do this **once** per project.
--- understand
**Starting a new project, step by step:**

```
mkdir my-project
cd my-project
git init
```

**Adding Git to a project you already have** is the same. Go into the folder and run `git init`. Your files don't change.

**Check where you are first.** Type `pwd` to see the current folder. A common accident is running `git init` in your home folder. Git then offers to follow every file you own.

If you did that by mistake, and you're sure the folder isn't a real project, delete the `.git` folder that was just created. Look carefully at the path before you delete anything.

**init or clone?**

| Situation | Use |
|---|---|
| A new project on your computer | `git init` |
| A project that's already on GitHub | `git clone` |

After cloning, you don't need `git init`.

**How this connects to AI:** run `git init` before your first experiment, not after the tenth. The early versions are the ones you'll want to compare.
--- deep
**What it creates:** the `.git` folder, with a few settings and empty places for the data. Running it again in the same folder is safe and won't erase your history.

**Good first files:**

1. `.gitignore`, so nothing unwanted gets in
2. `README.md`, which says what the project is and how to run it
3. the list of packages it needs

GitHub publishes ready-made `.gitignore` files for many languages, including Python.

**The branch name.** Older Git versions call the first branch `master`, while GitHub uses `main`. To choose it when you start, type `git init -b main`. To rename it later, use `git branch -m main`.

**"Dubious ownership".** Git may refuse to work in a folder that belongs to another user, for example on a USB drive or in a container. It's a safety feature, because a repository can contain settings that run programs. If you trust the folder, Git shows you the command that adds it to the safe list. Don't turn the check off for every folder.

**Hooks.** `.git/hooks` can hold small scripts that run at certain moments, such as before each commit. Teams use them to format code or look for secrets. The `pre-commit` tool makes them easy to share. Hooks aren't copied when someone clones your repository, for the same safety reason.
--- quiz
? What does git init do?
- Uploads your project
* Turns the current folder into a repository
- Deletes old versions
- Installs Git
> It adds the hidden .git folder where the history will live.
? How often do you run it in one project?
* Once
- Every day
- Before every commit
- Every time you open VS Code
> After that, the folder stays a repository.
? The project is already on GitHub. How do you get it?
- git init
- git start
- git config
* git clone
> Cloning copies the files and the history, so init isn't needed.

=== git-status
title: Git Status
line: Ask Git what's going on.
minutes: 5
tags: git
needs: git-init
used: Checking before you save | Finding out which files changed | Getting help when you're lost
--- simple
The most useful Git command is also the safest:

```
git status
```

It changes nothing. It only tells you what's happening.

It's like looking in the mirror before you leave the house.

Each file is in one of these states:

- **Untracked:** new, and Git isn't following it yet
- **Modified:** changed since the last save
- **Staged:** picked for the next save

If nothing has changed, you'll see `nothing to commit, working tree clean`.

Not sure what to do? Run `git status`.
--- understand
**An example:**

```
On branch main

Changes to be committed:
        modified:   main.py

Changes not staged for commit:
        modified:   README.md

Untracked files:
        test.py
```

Read it like this:

| Part | Meaning |
|---|---|
| On branch main | Where you are |
| Changes to be committed | Staged. These go into the next save |
| Changes not staged | Changed, but not picked yet |
| Untracked files | New files Git isn't following |

**Git tells you what to do next.** The real output has hints in brackets, such as `use "git add <file>..."`. Read them, because they often answer your question.

**See the actual lines that changed:**

```
git diff
```

Lines with `-` were removed, and lines with `+` were added. Press `q` to leave if the text fills the screen.

**A good habit:** `git status` before each add and each commit. It takes a second and stops you from saving a secret or a huge file by accident.

**How this connects to AI:** coding assistants can change many files at once. `git status` and `git diff` show you exactly what they did, so you can check it before you keep it.
--- deep
**Short form.** `git status -s` gives one line per file:

```
M  main.py
 M README.md
?? test.py
```

The first column is the staging area, and the second is your working folder. So `M ` is staged, ` M` isn't, and `MM` means that you staged it and then changed it again.

**The two diffs:**

| Command | Compares |
|---|---|
| `git diff` | Working files with the staging area |
| `git diff --staged` | The staging area with the last commit |

Many people are surprised when `git diff` shows nothing after `git add`. Use `--staged`.

**Ahead and behind.** If your branch is linked to GitHub, you may read `Your branch is ahead of 'origin/main' by 2 commits`. Git compares with what it **last heard** from GitHub. Run `git fetch` to update that knowledge without changing your files.

**"Detached HEAD".** This means that you're looking at an old commit and not at a branch. Nothing is broken. To go back, type `git switch main`. If you've made commits there that you want to keep, give them a name first with `git switch -c my-idea`.

**Is it slow?** In very large projects, Git has to check many files. `git config core.fsmonitor true` lets it use a helper that watches for changes, on systems that support it.

**A file is missing from the list?** It may be ignored. `git check-ignore -v name` tells you which rule is responsible.
--- quiz
? What does git status change?
* Nothing
- It saves your files
- It deletes new files
- It uploads your work
> It only reports, so you can run it whenever you like.
? What does "untracked" mean?
- The file is broken
- The file is lost
* The file is new, and Git isn't following it yet
- The file is on GitHub
> Use git add to start following it.
? Which command shows the exact lines you changed?
- git init
* git diff
- git config
- git name
> Minus lines were removed, and plus lines were added.

=== git-add
title: Git Add
line: Pick what goes into the next save.
minutes: 6
tags: git
needs: git-status
used: Saving only the finished part | Leaving out test files | Keeping two fixes separate
--- simple
Saving in Git takes two steps. First you **pick** the files, and then you **save** them.

`git add` is the picking:

```
git add main.py
```

Imagine posting a parcel. You put things in the box (`git add`), check them, and then close it and send it (`git commit`). You can still take something out before it's closed.

The box is called the **staging area**.

To pick everything that changed:

```
git add .
```

The dot means "this folder and everything in it".
--- understand
**Why two steps?** Because you may have changed five files for two different reasons. You can save them as two clear steps:

```
git add login.py
git commit -m "Fix login button"

git add colours.css
git commit -m "Make the title darker"
```

**Be careful with `git add .`** Run `git status` first. Otherwise you may include:

- a `.env` file with secrets
- a large data file
- test files you meant to delete

**Taking something out of the box:**

```
git restore --staged main.py
```

Your changes stay in the file. It simply isn't picked any more.

**A surprise for beginners:** `git add` picks the file **as it is now**. If you change it again afterwards, add it again.

**What you'll see:** nothing. On success, `git add` prints no message. Use `git status` to check.

**How this connects to AI:** data files and models easily slip in. A single 500 MB file can make your repository unusable on GitHub, which blocks files over 100 MB.
--- deep
**Pick only part of a file:**

```
git add -p
```

Git shows each changed block and asks whether to include it: `y` for yes, `n` for no, `s` to split it further. It's also a great way to review your own work. You'll often find a forgotten `print`.

**The options compared:**

| Command | New files | Changed | Deleted |
|---|---|---|---|
| `git add .` | Yes | Yes | Yes |
| `git add -u` | No | Yes | Yes |
| `git add -A` | Yes, in the whole project | Yes | Yes |

The dot covers the current folder and below. `-A` covers the whole project, wherever you are.

**Two commands with a similar name:**

- `git restore --staged file` takes it out of the box. Safe.
- `git restore file` throws away your unsaved changes in the file. Git never stored them, so they can't be brought back.

Read the line twice before you press Enter on the second.

**Empty folders** aren't stored, because Git follows files. If you need one, put a small file inside. People often call it `.gitkeep`.

**Moving or deleting files.** `git mv` and `git rm` do it and stage it in one step. You can also do it in your editor and then add. Git works out renames by noticing that the content is similar.

**You added a secret but haven't committed?** Remove it from the staging area, add the file to `.gitignore`, and check with `git status`. If you've never committed or shared it, it isn't in the history.
--- quiz
? What does git add do?
- Saves a version
- Sends files to GitHub
* Picks changes for the next commit
- Creates a new file
> It puts them in the staging area. The commit does the saving.
? What should you do before git add . ?
* Check git status, so nothing unwanted gets in
- Restart the computer
- Delete your notes
- Rename the folder
> The dot picks everything, including secrets and large files that aren't ignored.
? You add a file, then change it again. What will the commit contain?
- The newest version
- Both versions
- Nothing
* The version from when you ran git add
> Add it again to include the later change.

=== git-commit
title: Git Commit
line: Save a version, with a note about why.
minutes: 6
tags: git
needs: git-add
used: Saving a working feature | Marking the end of a day's work | Recording an experiment
--- simple
A **commit** is a saved version of your project. After `git add`, type:

```
git commit -m "Add score counter"
```

The text after `-m` is the **message**. It says what you did.

It's like labelling a photo. In a year, "Holiday in Goa" helps you, and "photo 3817" doesn't.

See all your commits:

```
git log --oneline
```

```
a1b2c3d Add score counter
9f8e7d6 Create the game window
```

Those letters and numbers are the name of each commit.
--- understand
**The daily rhythm:**

```
git status
git add main.py
git commit -m "Show an error for an empty name"
```

**Write messages that help:**

| Poor | Better |
|---|---|
| `fix` | `Fix crash when the list is empty` |
| `changes` | `Add dark mode to settings` |
| `asdf` | `Remove unused image files` |

A common style is to write it like an order: "Add", "Fix", "Remove".

**How big should a commit be?** One idea each. If your message needs the word "and", it may be two commits. Small commits are easier to understand and to undo.

**How often?** Whenever something works. Many small commits are better than one at the end of the week.

**Fixing the last message,** if you haven't shared it yet:

```
git commit --amend -m "A better message"
```

**A commit stays on your computer.** Nobody else can see it until you push.

**If a strange editor opens,** you left out `-m`. In Vim, press Esc, type `:q!` and press Enter to leave.

**How this connects to AI:** commit before each training run and note the commit name with the result. Then "the model from Tuesday" becomes something you can actually rebuild.
--- deep
**What's in a commit?** A link to a snapshot of all the files, the author, the date, the message and the hash of the commit before it, called its **parent**. All of it together gives the hash. So `--amend` doesn't change a commit. It makes a **new** one and leaves the old behind.

**That's why you shouldn't amend what others already have.** Your history and theirs would no longer match.

**Undoing things:**

| Goal | Command | Safe for shared work? |
|---|---|---|
| Undo a commit with a new one | `git revert <hash>` | Yes |
| Remove the last commit, keep the changes | `git reset --soft HEAD~1` | No |
| Remove the last commit **and** the changes | `git reset --hard HEAD~1` | No, and it destroys unsaved work |

When in doubt, use `revert`.

**The safety net.** Git remembers where you've been, even after a reset:

```
git reflog
```

Find the old hash, then run `git switch -c rescue <hash>`. This works for committed work for some weeks. It can't bring back changes you never committed.

**Looking into the past:** `git show <hash>` displays one commit. `git blame file` shows who last changed each line. `git bisect` finds the commit that broke something by testing halfway points, so 1,000 commits take about ten tests.

**Good messages explain why.** The code already shows what changed. For larger commits, add an empty line and then a few sentences. Some teams also use prefixes such as `feat:` and `fix:`, which tools can read to build release notes.
--- quiz
? What is a commit?
* A saved version of your project
- A copy on GitHub
- A list of files
- A type of error
> It holds the changes, the author, the time and a message.
? Which message is the most helpful?
- update
- final
- stuff
* Fix crash when the score is negative
> It tells you what changed without opening the code.
? You've just committed. Who can see it?
- Everyone on GitHub
* Only people using your computer's copy, until you push
- Your whole class
- Nobody, not even you
> Commits are local. Pushing shares them.
