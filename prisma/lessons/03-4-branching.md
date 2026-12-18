=== git-branches
title: Branches
line: Try an idea without touching the version that works.
minutes: 6
tags: git
needs: git-commit
used: Building a new feature | Fixing a bug while other work goes on | Testing a wild idea
--- simple
A **branch** is a separate line of work. You can change anything there, and the main version stays safe.

Imagine writing a story. You wonder, "What if the hero loses?" You write that ending on separate sheets. If it's good, you put it in the book. If not, you throw the sheets away.

Make a branch and move to it:

```
git switch -c new-ending
```

Go back to the main version:

```
git switch main
```

Your files change in front of your eyes to match the branch you're on.
--- understand
**The commands you need:**

| Command | Does |
|---|---|
| `git branch` | Lists branches, with a `*` by yours |
| `git switch -c name` | Creates one and moves to it |
| `git switch name` | Moves to one that exists |
| `git branch -d name` | Deletes one that's already merged |

**A typical story:**

```
git switch main
git pull
git switch -c add-dark-mode
```

Work and commit as usual. The commits go on your new branch, not on `main`.

**Why bother?** `main` should always work. Half-finished code lives on a branch until it's ready.

**Good names say what you're doing:** `fix-login-error`, `add-search`. Not `test2` or `my-branch`.

**Commit before you switch.** If you have unsaved changes, Git carries them with you or refuses to switch. Both are confusing.

**In older guides** you'll see `git checkout -b name`. It does the same as `git switch -c name`.

**How this connects to AI:** use one branch per experiment, such as `try-smaller-model`. If it works, merge it. If it doesn't, the main code was never touched.
--- deep
**A branch is just a pointer.** It's a name that points to one commit. When you commit, the pointer moves forward. Creating a branch copies nothing, so it's instant even in a huge project.

`HEAD` points to the branch you're on. So "moving to a branch" means pointing `HEAD` at it and updating your files.

**See the shape:**

```
git log --oneline --graph --all
```

```
* 7c1d2e3 (add-dark-mode) Add toggle button
* 4a5b6c7 Add dark colours
| * 9d8e7f6 (main) Fix typo
|/
* 1a2b3c4 First version
```

**I committed to main by mistake!** If you haven't pushed, the fix is easy:

```
git branch my-feature
git reset --hard HEAD~1
git switch my-feature
```

The first line gives your commit a name, so it's safe. The second moves `main` back by one. Be sure you have no unsaved changes, because `--hard` removes them.

**Deleting.** `-d` refuses if the work hasn't been merged. `-D` deletes it anyway. If you regret it, `git reflog` can help you find the commit for a while.

**Two branches at once.** `git worktree add ../hotfix main` opens another branch in a second folder. It's useful when you need to fix something while a long job runs in the first. People also use it to let several AI coding agents work side by side without overwriting each other.

**Keep branches short.** A branch that lives for a day is easy to merge. After two months, it's a nightmare. Many teams merge small pieces into `main` daily and hide unfinished features behind a setting called a **feature flag**.
--- quiz
? What is a branch?
- A copy of GitHub
* A separate line of work in the same project
- A broken file
- A list of errors
> You can try things there while the main version stays as it is.
? What does git switch -c add-search do?
- Deletes a branch
- Searches your files
* Creates a branch called add-search and moves to it
- Sends your work to GitHub
> The -c stands for create.
? What should the main branch contain?
* Code that works
- Every experiment
- Only notes
- Nothing
> Keep half-finished work on other branches until it's ready.

=== git-merge
title: Merge
line: Bring the work from one branch into another.
minutes: 6
tags: git
needs: git-branches
used: Adding a finished feature | Combining two people's work | Bringing a fix into your branch
--- simple
Your idea works. Now you want it in the main version. That's a **merge**.

Go to the branch that should **receive** the work, then name the one to bring in:

```
git switch main
git merge add-dark-mode
```

Think of two streams that flow into one river. After that point, the water is together.

Your dark mode is now part of `main`. You can delete the branch:

```
git branch -d add-dark-mode
```

The work isn't lost. It's in `main` now.
--- understand
**The direction matters.** You're always merging **into** the branch you're on. Check with `git status` first.

**Two kinds of merge:**

**1. Fast-forward.** Nothing happened on `main` while you worked. Git simply moves `main` forward to your last commit.

**2. Merge commit.** Both branches have new commits. Git combines them and makes an extra commit that joins the two lines. It may open an editor for the message. The suggested text is fine, so save and close.

**Will Git mix up my files?** Usually not. If you changed one file and your friend changed another, Git keeps both changes. Even in the same file, changes in different places are combined automatically.

Only when you both changed **the same lines** does Git stop and ask you. That's a conflict, and there's a lesson about it.

**A good order of steps:**

1. Commit everything on your branch.
2. `git switch main` and `git pull`.
3. `git merge your-branch`.
4. **Run the program and test it.**
5. `git push`.

Step 4 is important. Git combines text. It doesn't know whether the result works.

**How this connects to AI:** after a merge, run your evaluation again. Two changes that each improved a model may not work well together.
--- deep
**How does Git decide?** It finds the last commit that both branches share, called the **merge base**. Then it compares both sides with it:

| Base | Yours | Theirs | Result |
|---|---|---|---|
| A | A | B | B, because only they changed it |
| A | B | A | B, because only you changed it |
| A | B | B | B, the same change |
| A | B | C | Conflict |

**Merge or rebase?**

| | Merge | Rebase |
|---|---|---|
| History | Shows what really happened | A straight line, as if you'd started today |
| Old commits | Unchanged | Replaced by new copies |
| Shared branches | Safe | Don't |

The golden rule is never to rebase commits that other people have built on.

**Squash.** `git merge --squash` joins all the commits of a branch into one. It's popular on GitHub, because "fix typo" and "try again" don't end up in `main`. You lose the small steps. It also means that Git doesn't see the branch as merged, so `git branch -d` may refuse.

**Undoing a merge.** Before you push: `git reset --hard ORIG_HEAD`, with no unsaved work around. After you push: `git revert -m 1 <merge hash>`. If you want to merge the same branch again later, you must first revert that revert, which surprises a lot of people.

**Silent conflicts.** Suppose you rename a function while your teammate adds a new call to the old name, in another file. Git merges without a word, and the program is broken. Only tests can catch that. It's the main reason teams run them automatically on every merge.
--- quiz
? You want to bring the branch search into main. What do you do first?
* Switch to main
- Switch to search
- Delete main
- Create a new repository
> You always merge into the branch you're on.
? When does Git need your help with a merge?
- Every time
- When the files are in the same folder
* When both sides changed the same lines
- When a file is new
> Otherwise it combines the changes by itself.
? What should you do after a merge with no conflicts?
- Nothing can be wrong
- Delete your tests
- Reinstall Git
* Run the program and test it
> Git combines text. It can't tell whether the result works.

=== pull-requests
title: Pull Requests
line: Ask others to look at your change before it goes in.
minutes: 6
tags: git, github
needs: git-merge
used: Getting feedback on your code | Suggesting a fix to an open project | Running automatic tests before a change goes in
--- simple
In a team, you don't push straight into `main`. You say, "Here's my change. Please have a look. May it go in?"

On GitHub, that's a **pull request**, or **PR**.

It's like giving an essay to a friend before you hand it in. A second pair of eyes finds things you've missed.

Others can see every changed line, write comments and approve it. Then somebody presses **Merge**.

The name comes from asking the owner to **pull** your work into theirs.
--- understand
**Step by step:**

```
git switch -c fix-typo
```

1. Make the change and commit it.
2. Send the branch: `git push -u origin fix-typo`.
3. Open GitHub. It shows a **Compare & pull request** button.
4. Write a title and a short description.
5. Press **Create pull request**.

**A helpful description** answers three questions:

- What did I change?
- Why?
- How can you check that it works?

**After comments come in,** just commit and push to the same branch. The PR updates by itself. You don't open a new one.

**Keep it small.** People read 50 changed lines carefully. With 2,000, they say "looks good" and miss the bug.

**When you review someone else's work:**

| Instead of | Try |
|---|---|
| "This is wrong" | "This fails when the list is empty" |
| "Why did you do this?" | "What's the reason for this? I may be missing something" |

Talk about the code, not the person. Say what's good, too.

**How this connects to AI:** AI tools can now write and review pull requests. They're useful for spotting simple mistakes, but a person should still understand and approve the change.
--- deep
**Automatic checks.** A PR can start tests, style checks and security scans. With a protected `main`, GitHub can require that they pass, and that someone approves, before the Merge button works.

**Three ways to merge on GitHub:**

| Button | History |
|---|---|
| Create a merge commit | Keeps all commits and adds a joining one |
| Squash and merge | One commit for the whole PR |
| Rebase and merge | All commits, in a straight line |

Teams usually agree on one.

**Draft PRs** show unfinished work and ask for early opinions. They can't be merged until you mark them as ready.

**Closing an issue automatically.** Write `Fixes #42` in the description. When the PR is merged into the main branch, issue 42 closes.

**What should a reviewer look for?** In this order:

1. Does it do the right thing, also with empty or strange input?
2. Is it safe? Secrets, user input, access rights.
3. Will someone understand it in six months?
4. Are there tests?
5. Style comes last, and a formatter should handle it.

**Reviewing AI-written code** needs extra care. It looks tidy and confident, which makes it easy to approve. Check that the functions and packages it uses really exist, and that the tests test something. Whoever opens the PR is responsible for it, whether a person or a tool typed it.

**For machine learning changes,** add the numbers: the results before and after, on the same test data. "Seems better" isn't something a reviewer can check.

**A PR is also a document.** Years later, the discussion explains why something was done that way.
--- quiz
? What is a pull request?
- A way to download a project
* A request to add your changes, so others can check them first
- An error message
- A paid service
> People can comment on every changed line before it's merged.
? A reviewer asks for a change. What do you do?
- Open a new pull request
- Delete the branch
* Commit and push to the same branch
- Email them the file
> The pull request updates automatically.
? Why should a pull request be small?
* People can review it properly
- GitHub charges by the line
- Large ones aren't allowed
- Small ones run faster
> In a very large one, mistakes are easy to miss.

=== merge-conflicts
title: Merge Conflicts
line: What to do when two people change the same line.
minutes: 7
tags: git
needs: git-merge
used: Two people editing one sentence | Bringing an old branch up to date | Combining two versions of a settings file
--- simple
You change a line to "Hello!". Your friend changes **the same line** to "Hi there!". Which should Git keep?

It can't know. So it stops and asks you. That's a **merge conflict**.

It isn't an error, and you haven't broken anything. It's like two people putting different dates in a shared calendar. Somebody has to decide.

Git marks the place in the file:

```
<<<<<<< HEAD
print("Hello!")
=======
print("Hi there!")
>>>>>>> friend-branch
```

You choose what's right, remove the marks and save.
--- understand
**Reading the marks**

| Part | Meaning |
|---|---|
| `<<<<<<< HEAD` to `=======` | The version on your current branch |
| `=======` to `>>>>>>>` | The version coming in |

**Solving it:**

1. Run `git status` to see which files have conflicts.
2. Open each one and find the marks.
3. Decide: keep yours, keep theirs, or write something that combines both.
4. Delete **all three** marks.
5. Run the program to check that it works.
6. Finish:

```
git add main.py
git commit
```

**VS Code makes this easier.** It shows buttons above the conflict, such as **Accept Current Change** and **Accept Incoming Change**.

**Want to stop?** This takes you back to before the merge:

```
git merge --abort
```

**Fewer conflicts**

- Pull often.
- Keep branches short.
- Tell your team what you're working on.
- Don't reformat a whole file in the same change as a small fix.

**How this connects to AI:** AI assistants can suggest how to solve a conflict. Read the suggestion carefully, because it may quietly drop one person's change.
--- deep
**See the original too.** Sometimes you need to know what the line was before both changes:

```
git config --global merge.conflictStyle zdiff3
```

Now the marks include a middle part with the shared older version. It's much easier to see what each side meant to do. This needs Git 2.35 or newer.

**"Ours" and "theirs" swap during a rebase.** In a merge, "ours" is your current branch. In a rebase, your commits are replayed on top of the other branch, so "ours" is **the other branch** and "theirs" is your own work. Check twice before you pick a whole side with `git checkout --ours file`.

**The same conflict again and again?** `git config --global rerere.enabled true` makes Git remember how you solved one and do it again by itself.

**Some files shouldn't be merged by hand:**

| File | What to do |
|---|---|
| Lock files, such as `package-lock.json` | Take one side, then run the install command again |
| Notebooks (`.ipynb`) | Use `nbdime`, or take one side and redo the small change |
| Images and models | Choose one. They can't be combined |

**Left-over marks.** It happens that someone commits a `=======` by accident. `git diff --check` finds conflict marks, and a pre-commit hook can do it automatically.

**Understand both sides.** The worst fix is the fastest: accept yours and throw away theirs. That deletes a teammate's work without telling them. Look at `git log --merge` to see the commits involved, and ask the person if the reason isn't clear.

**After solving it, test everything that both changes touched,** not only the lines with marks.
--- quiz
? Why does a merge conflict happen?
- Git is broken
* Both sides changed the same lines
- The internet is slow
- You have too many files
> Git can't know which version you want, so it asks.
? What must you remove after choosing the right text?
- The whole file
- Your friend's name
- The first line
* The marks <<<<<<<, ======= and >>>>>>>
> They aren't code, so the program fails if you leave them in.
? You want to cancel the merge and go back. What do you type?
* git merge --abort
- git delete
- git push --force
- git init
> It returns you to how things were before the merge.
