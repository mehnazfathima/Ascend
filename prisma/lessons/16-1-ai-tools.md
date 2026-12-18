=== vs-code
title: VS Code
line: Make your editor do the boring work.
minutes: 7
tags: tools
needs: installing-vs-code
used: Jumping to a file in two seconds | Renaming a variable in ten files at once | Finding a bug by pausing the program
--- simple
You installed VS Code in Module 1. Now let's make it fast.

Think of a kitchen. A new cook opens every drawer to find the knife. An experienced cook reaches for it without looking. Shortcuts do that for your code.

Learn these three first:

| Keys (Windows) | What it does |
|---|---|
| `Ctrl + P` | Open a file by typing part of its name |
| `Ctrl + Shift + P` | Find any command by name |
| `Ctrl + Shift + F` | Search in all files |

On a Mac, use Command in place of Ctrl.

If you forget everything else, remember `Ctrl + Shift + P`. Type what you want, such as "format", and VS Code shows the command and its shortcut.
--- understand
**Shortcuts worth a week of practice:**

| Keys (Windows) | What it does |
|---|---|
| `Ctrl + /` | Turn lines into comments, or back |
| `Alt + Up` or `Alt + Down` | Move a line |
| `Ctrl + D` | Select the next place with the same text |
| `F2` | Rename something everywhere it's used |
| `F12` | Jump to where something is defined |
| `Ctrl + backtick key` | Open the terminal |

**`F2` or find and replace?** Find and replace changes every matching piece of text, even inside unrelated words. `F2` understands the code and changes only the real uses.

**Open the folder, not the file.** Use File, then Open Folder. VS Code can then search the whole project, find your virtual environment and show your Git changes.

**The debugger beats guessing.** Click to the left of a line number, and a red dot appears. This is a **breakpoint**. Press `F5`, and the program pauses there. You can see the value of every variable and move on one line at a time with `F10`.

**Format on save.** Open the settings with `Ctrl + ,`, search for "format on save" and switch it on. With a formatter installed, your code is tidied each time you save.

**How this connects to AI:** many AI coding tools, such as Cursor, are built on VS Code's open-source code. What you learn here works there too.
--- deep
**Settings have layers.** User settings apply to everything you open. Settings in the project's `.vscode/settings.json` win over them, and can be shared through Git:

```json
{
  "editor.formatOnSave": true,
  "files.exclude": { "**/__pycache__": true }
}
```

You can also add `.vscode/extensions.json` with a list of recommended extensions. New team members are then offered the right ones.

**How it understands your code.** VS Code talks to a separate program for each language, called a **language server**. It answers questions such as "where is this function defined?" The Language Server Protocol lets one server work with many editors.

**Breakpoints with conditions.** Right-click a red dot and choose to edit it. With the condition `i == 500`, the program stops only at that round of the loop. A **logpoint** prints a message without stopping and without changing your code.

**Working on another computer.** The Remote extensions let the window stay on your laptop while files and programs stay on a server, in a container or in WSL, the Linux inside Windows. It's a common way to use a machine with a strong GPU.

**Extensions are programs, and they run with your permissions.** A bad one can read your files, including saved keys. Before installing, check the publisher's name, the number of installs and the reviews. Remove what you don't use.

**Workspace Trust.** When you open a folder from a stranger, VS Code asks whether you trust the authors. Choose no if you only want to read it. A project can contain tasks that run commands.

**A slow editor** is often caused by an extension. Run "Developer: Show Running Extensions" from the command palette to see which one takes the time.
--- quiz
? You forgot a shortcut. Which keys let you search for any command?
- Ctrl + Z
- Ctrl + S
* Ctrl + Shift + P
- Ctrl + C
> The command palette also shows the shortcut beside each command.
? Why is F2 safer than find and replace for renaming a variable?
- It's faster to press
- It makes a backup
- It works only once
* It changes only the real uses of that name
> Find and replace would also change the same letters inside other words.
? What does a breakpoint do?
* Pauses the program on a line so you can look at the values
- Deletes a broken line
- Ends the program for good
- Saves the file
> While it's paused, you can check each variable and go on line by line.

=== jupyter-notebook
title: Jupyter Notebook
line: Code, results and notes together on one page.
minutes: 8
tags: tools, python, data
needs: virtual-environment
used: Exploring a new dataset | Showing a chart beside the code that made it | Homework with explanations and code
--- simple
A normal Python file runs from top to bottom. A **notebook** is cut into small boxes called **cells**, and you run them one at a time.

It's like a science lab notebook. You do a step, write down what you saw, and then decide on the next step.

A cell can hold:

- **code**, with the result shown just below it
- **text**, for your notes and headings

Click a cell and press **Shift + Enter** to run it.

This is great for data. You can load a big file once, then try ten different charts without loading it again.

Notebook files end in `.ipynb`.
--- understand
**Three ways to start:**

| Way | Good for |
|---|---|
| VS Code with the Jupyter extension | Working in the editor you know |
| `pip install notebook`, then `jupyter notebook` | The classic version in your browser |
| Google Colab | Nothing to install, and limited free GPU use |

**The trap: order matters.** Python remembers every cell you've run, in the order you ran them. That may not be the order on the page.

Suppose these are three cells:

```python
price = 100
```

```python
price = price * 2
```

```python
print(price)
```

Run the middle cell twice, and you get 400 instead of 200. The page looks the same, but the result is different.

**The fix:** before you trust or share a notebook, choose **Restart and Run All**. If it works from a clean start, the results are real.

The number beside a cell, such as `[7]`, shows the order in which it ran.

**Useful keys.** Press `Esc` first, then:

- `A` adds a cell above
- `B` adds a cell below
- `M` turns it into a text cell
- `D` twice deletes it

**How this connects to AI:** data scientists do much of their first exploration in notebooks, and many AI tutorials are shared as one. You'll meet them all the time.
--- deep
**What happens behind the page.** The page sends your code to a separate process called the **kernel**, which holds all the variables. Restarting the kernel empties its memory. Closing the browser tab doesn't always stop it, so old kernels can keep using your RAM or GPU.

**Which Python is it?** If `import pandas` fails in a notebook but works in the terminal, the kernel is probably using another Python. Check inside a cell:

```
import sys
print(sys.executable)
```

Then choose the right kernel, or install into the current one with `%pip install pandas`. The `%pip` command installs into the kernel's own environment, which plain `!pip` might not do.

**Magic commands** begin with `%`:

- `%timeit sum(range(1000))` measures speed over many runs.
- `%%time` at the top of a cell measures the whole cell.

**Notebooks and Git don't mix well.** The file is JSON, and it stores results and images as well as code. A tiny change can produce a huge difference on GitHub. Clear the outputs before committing, or use a tool such as `nbstripout`.

**Outputs can leak.** If a cell printed customer names or an API key, they're saved in the file, even if you change the code later. Clear the outputs before you share.

**When to move on.** Notebooks are for exploring. Once the code is needed every day, move it into functions in `.py` files. These can be tested, imported and run on a schedule. A good middle way is to keep the functions in a file and import them into the notebook.

**Strangers' notebooks are programs.** Read the cells before you run them, just as you would with any script.
--- quiz
? How do you run a cell and move to the next one?
- Ctrl + P
* Shift + Enter
- Alt + F4
- Double-click it
> The result appears just below the cell.
? A notebook gives strange results after you ran cells in a mixed order. What should you do first?
- Buy more RAM
- Rename the file
- Delete all the notes
* Restart and run all the cells
> A clean run from the top shows what the code really does.
? Why clear the outputs before sharing a notebook?
- The code won't run otherwise
- It makes the code faster
* They may contain private data and make the file large
- Outputs can't be opened by others
> Results are saved inside the file, even after the code has changed.

=== cursor
title: Cursor
line: A code editor with an AI helper built in.
minutes: 7
tags: tools, ai-coding
needs: vs-code
used: Asking what a strange function does | Changing several files with one request | Finishing the line you're typing
--- simple
**Cursor** is a code editor made for working with AI. It's based on VS Code, so it looks familiar, and most of your shortcuts and extensions work.

The difference is a helper who can see your project.

Imagine writing an essay with a fast assistant beside you. They suggest the end of your sentence, explain a difficult word and can rewrite a page if you ask. But your name is on the essay, so you read everything before handing it in.

You can:

- press **Tab** to accept a suggestion while typing
- ask a question about your code
- describe a change and let the AI make it
--- understand
**Pick the right kind of help:**

| You want | Use |
|---|---|
| To finish a line | Tab suggestions |
| To change a few selected lines | Inline edit: select, then `Ctrl + K` |
| To understand code | The chat, asking only for an explanation |
| To change several files | The agent |

**Good requests are specific.** Compare:

- Weak: "Fix my app."
- Better: "The total in `cart.py` is wrong when the cart is empty. It should be 0. Don't change other files."

Say what's wrong, what you expect and where the limits are.

**A safe routine:**

1. Save your work with a Git commit.
2. Ask for **one** small change.
3. Read the differences, shown in red and green.
4. Run the program.
5. Keep it and commit, or undo it.

**Learn first, then speed up.** If you're still learning loops, write the loops yourself. Ask the AI to explain and to check, rather than to do it for you. Otherwise, you'll have an app that you can't repair.

**How this connects to AI:** Cursor doesn't only use one model. You can usually choose between models from several companies. The editor adds the important part: it finds the right pieces of your project and sends them along with your question.
--- deep
**Rules for your project.** You can write instructions that the AI receives each time. Put them in a file called `AGENTS.md` in the main folder:

```
# Project notes
- Python 3.12, tests with pytest
- Run "pytest -q" after each change
- Never edit files in data/raw
```

Cursor can also read rule files from the `.cursor/rules` folder, which can apply to only some types of files. Keep rules short. A long list gets followed less reliably. Rules are requests, not locks, so protect what matters with tests and permissions as well.

**Context is limited.** The model sees only part of a large project. If an answer ignores an important file, point to it by typing `@` and its name. If a long chat starts going in circles, open a new one with a clean summary.

**What to check in AI code:**

- Does it handle empty input and wrong input?
- Did it add a library you don't know? Check that the library really exists. Models sometimes make up names, and attackers have registered such names with harmful code inside.
- Did it change or delete a test so that everything "passes"?
- Are there passwords or keys in the code?

**Your code leaves your computer.** To answer, Cursor sends pieces of it to servers. Look at the privacy mode in the settings and read what it covers. For work projects, ask whether you're allowed to use such a tool at all.

**Agents run commands.** Approve commands one at a time until you know the tool well. Be strict with anything that deletes, installs or sends data.

**Plans and limits change often.** Check the official pricing page before you depend on a feature.
--- quiz
? Which editor is Cursor based on?
- Microsoft Word
* VS Code
- Jupyter
- Notepad
> That's why its look and most shortcuts feel familiar.
? What should you do before asking the AI for a big change?
- Delete your tests
- Close all files
* Save your work with a Git commit
- Turn off the internet
> If the change goes wrong, you can return to the saved version.
? The AI adds a library you've never heard of. What should you do?
* Check that it's real and trustworthy before installing
- Install it at once
- Rename it
- Ignore the error messages
> Models can invent library names, and some made-up names have been used for attacks.

=== claude-code
title: Claude Code
line: An AI helper that works in your project's folder.
minutes: 8
tags: tools, ai-coding
needs: introduction-to-terminal, git-commit
used: Finding the cause of a failing test | Understanding an unfamiliar project | Adding a small feature with tests
--- simple
**Claude Code** is an AI coding helper made by Anthropic. You can use it in the terminal, and also in a desktop app, on the web and inside editors such as VS Code.

In a normal chat, you copy code back and forth. Claude Code works in your project folder. It can read the files, change them and run commands, and it asks for permission depending on your settings.

Think of a new colleague at the desk next to you. You say, "The login page shows an error. Can you find out why?" They look through the files, try a fix and show you what they changed.

You decide whether it's good.
--- understand
**First steps**

1. Install it by following the official guide at code.claude.com. You need an account with access to it.
2. Open a terminal in your project folder.
3. Type `claude` and press Enter.
4. Begin with a question: `What does this project do?`

**A good working pattern:**

| Step | Example |
|---|---|
| Explore | "Read the login code and explain how it works." |
| Plan | "How would you add a password check? Don't change anything yet." |
| Do | "Go ahead with your plan. Add a test." |
| Check | Read the changes and run the app yourself |

Asking for a **plan** first is the best habit. Correcting a plan takes a minute. Correcting ten files takes an hour.

**Give it a way to check itself.** "Make it better" has no finish line. "Make all tests pass" does. With a test or a clear example of the right result, the tool can notice its own mistakes.

**Project notes.** A file called `CLAUDE.md` in the main folder is read at the start of each session. Use it for things a new colleague would need: how to start the app, how to test it, what not to touch. The command `/init` writes a first version for you.

**How this connects to AI:** Claude Code is an **agent**, as in Module 12. It looks, decides, uses a tool, checks the result and repeats.
--- deep
**Permissions are your safety belt.** Depending on the mode, the tool asks before it edits files or runs commands. You can allow harmless commands, such as running tests, and refuse others. Modes that skip the questions belong in a separate, isolated environment without important data.

**Context is the scarce resource.** Files, command results and chat all fill the model's working memory, called the **context window**.

- Use `/clear` when you start an unrelated task.
- Name the files that matter, so it doesn't read everything.
- Keep `CLAUDE.md` short, because it's loaded each time.

**More building blocks:**

| Piece | Purpose |
|---|---|
| Skills | Written instructions for a repeated task |
| Hooks | Your own commands that run at fixed moments, such as after each edit |
| MCP servers | Connections to other tools and data |
| Subagents | Helpers with their own context for a side task |

A line in `CLAUDE.md` is a request that the model normally follows. A **hook** is code, and it runs each time. Use hooks for rules that must hold.

**It also works without a conversation.** `claude -p "Summarise the last five commits"` prints one answer and ends, so you can use it inside scripts.

**Stay careful with text from strangers.** A web page or an issue can contain hidden instructions, known as **prompt injection**. Don't give a session private data and free internet access together with unknown content.

**You're responsible for the result.** Before you commit, be able to explain each change. If you can't, ask for an explanation until you can.

Features and plans change quickly, so treat the official documentation as the final word.
--- quiz
? How does Claude Code differ from copying code into a chat?
- It works only for web pages
- It needs no checking
* It can read and change files in your project folder
- It can't run commands
> It works where your code is, with your permission.
? Why ask for a plan before a big change?
* A wrong idea is cheaper to correct before the code is written
- Plans make the computer faster
- The tool refuses to work otherwise
- It saves battery
> Read the plan, correct it, and then let the work begin.
? What is CLAUDE.md for?
- Storing your passwords
- Listing every error
- Replacing Git
* Giving project notes that are read at the start of a session
> Never put secrets in it. Keep it short and useful.

=== gemini-cli
title: Gemini CLI
line: Google's AI helper for the terminal, and what came after it.
minutes: 7
tags: tools, ai-coding
needs: introduction-to-terminal
used: Asking about a folder full of files | Writing a small script from the terminal | Reading a screenshot of an error
--- simple
**Gemini CLI** is Google's AI helper for the terminal. CLI means **command-line interface**: you type instead of clicking.

You ask in normal words, such as "Which file in this folder is the largest?" and it works on the answer.

**Something important has changed.** In June 2026, Google moved people with personal accounts to a newer tool, called **Antigravity CLI**. Gemini CLI itself continues for people who use an API key or a company licence.

So if an old video tells you to sign in to Gemini CLI for free with your Google account, it's probably out of date.

It's like a shop that moved to a new building. The old address still appears in many guidebooks.
--- understand
**Which one is for you?**

| You have | Look at |
|---|---|
| A personal Google account | Antigravity CLI |
| A Gemini API key or a company licence | Gemini CLI |

**Starting Gemini CLI** with an API key. You need Node.js first:

```
npm install -g @google/gemini-cli
gemini
```

An API key is connected to your Google account, and its use can cost money. Set a spending limit, and never write the key into your code.

**Starting Antigravity CLI:** follow the install steps on Google's own website. Then type `agy`.

**First things to try** in either tool:

- "Explain what this project does."
- "Find every place where we read a file."
- "Write a script that renames these photos by date. Show me the plan first."

**How to tell whether a tutorial is too old:**

1. Look at its date.
2. Compare it with the official page.
3. Check the project's GitHub page for a notice at the top.

This takes two minutes and can save an evening.

**How this connects to AI:** tools in this field change their names, owners and prices within months. The skill that lasts is working with **any** coding agent: clear goals, small steps and careful checking.
--- deep
**Nearly the same pattern everywhere.** Terminal agents from different companies share most ideas:

| Idea | Gemini CLI | Claude Code |
|---|---|---|
| Project notes | `GEMINI.md` | `CLAUDE.md` |
| Connect other tools | MCP | MCP |
| One answer, no chat | `gemini -p "your question"` | `claude -p "your question"` |

Many tools also read `AGENTS.md`, a shared file name for project notes. Check the documentation of your tool.

**Don't marry one tool.** Keep the valuable things outside it:

- project notes in plain Markdown
- tests that any tool can run
- scripts in your repository
- tool connections through an open standard such as MCP

Then switching takes an hour and not a week.

**Open source and the service are two things.** Gemini CLI's code is open, so anyone can read it. But the model runs on Google's servers. If the company changes the service, the open code alone doesn't help you.

**Read the data rules.** Free and paid versions of AI services can treat your data differently. Some free versions may use what you send to improve products. Look this up before you send private or company files.

**Installing safely.** Package names can be imitated with one wrong letter. Copy the name from the official page, here `@google/gemini-cli`. A global `npm install` runs with your permissions, so a fake package could read your files.

**Compare tools with your own tasks.** Choose three real jobs from your project. Run them with each tool from the same Git commit. Note whether the result was right, how long it took and how much you had to repair. That tells you more than a ranking on the internet.
--- quiz
? What does CLI mean?
- Computer learning idea
* Command-line interface
- Cloud login information
- Code library index
> You type commands in a terminal instead of clicking buttons.
? What changed for personal Google accounts in June 2026?
- The terminal was removed from Windows
- Gemini CLI was renamed Cursor
- Nothing changed
* Google moved them to Antigravity CLI
> Gemini CLI continues for API keys and company licences.
? A tutorial's steps no longer work. What should you check first?
- Your keyboard
- The number of likes
* Its date and the official documentation
- The colour of your terminal
> AI tools change within months, so older guides are often wrong.

=== github-copilot
title: GitHub Copilot
line: An AI pair programmer inside your editor and on GitHub.
minutes: 7
tags: tools, ai-coding
needs: vs-code, creating-github-account
used: Completing a function from its name | Explaining an error message | A first look at a pull request
--- simple
**GitHub Copilot** is an AI helper from GitHub. It works inside VS Code and several other editors, and on the GitHub website.

In an aeroplane, the copilot helps, but the captain is responsible for the flight. You're the captain.

As you type, Copilot suggests the next piece in grey:

- press **Tab** to accept it
- press **Esc** to say no
- or just keep typing

You can also open a chat and ask, "Why does this line give an error?"

There's a free version with limits. Students who prove their status can get a student plan. Check GitHub's page for what's included today.
--- understand
**A comment can guide a suggestion.** Write what you want, and the suggestion usually fits better:

```python
# Return the average of the marks. Return 0 for an empty list.
def average(marks):
    if not marks:
        return 0
    return sum(marks) / len(marks)

print(average([80, 90]))  # 85.0
print(average([]))        # 0
```

Good names help in the same way. A function called `average` gets better suggestions than one called `f2`.

**Beyond suggestions:**

| Feature | What it does |
|---|---|
| Chat | Answers questions about your code |
| Agent mode | Edits several files and can run commands |
| Cloud agent | Works on a GitHub issue and opens a pull request |
| Code review | Comments on a pull request |

Not every plan has each feature.

**Is the suggestion right?** Ask yourself three things before you press Tab:

1. Do I understand it?
2. What happens with empty or strange input?
3. Is this how the rest of my project does it?

**When to switch it off.** While you learn something new, suggestions can take away the thinking you need. Turn them off for practice, then back on for work.

**How this connects to AI:** the model behind the suggestions predicts likely code, just as a language model predicts likely words. Likely isn't the same as correct.
--- deep
**What gets sent.** To make a suggestion, the editor sends the code around your cursor and sometimes parts of other open files. Open the files that matter, and the suggestions improve. For the same reason, don't keep a file with secrets open.

**Instructions for the repository.** Add a file at `.github/copilot-instructions.md`:

```
- Use type hints in all functions.
- Write tests with pytest.
- Prices are stored in paise, as whole numbers.
```

The last line shows what's most useful: facts that nobody could guess from the code.

**Typical mistakes in suggested code:**

- outdated functions, because older code is common in the training data
- SQL built by joining strings, which allows SQL injection
- errors caught and silently ignored
- tests that repeat the code's own mistake

**Tests written by the same AI** can agree with its wrong code. Write the expected results yourself. You know that the average of nothing should be 0 in your app. The model can only guess.

**Licences.** Suggestions are usually new text, but they can sometimes match public code. Copilot has a setting for how to handle suggestions that match public code. Look at it before you use Copilot in a commercial project.

**Does it make you faster?** Studies give different answers. Help is often clearest with routine code and unfamiliar libraries, and smaller with large projects you know well. Feeling faster isn't proof. Measure finished, working changes.

**Copilot's review is an extra pair of eyes.** It can catch slips, but it doesn't know your customers or why a rule exists. Keep a human review for anything important.
--- quiz
? Which key accepts a grey suggestion?
* Tab
- Esc
- F5
- Delete
> Esc refuses it, or you can simply keep typing.
? What improves Copilot's suggestions?
- Short names such as f2
- Closing all files
- A brighter screen
* Clear names and comments that say what you want
> The tool uses the text around your cursor as a hint.
? Why write the expected test results yourself?
- AI can't write tests
- Tests must be handwritten by law
* An AI may repeat the same mistake in the code and in the test
- It makes the file smaller
> You know what the right result should be, so state it yourself.

=== windsurf
title: Windsurf
line: The AI editor that is now called Devin Desktop.
minutes: 6
tags: tools, ai-coding
needs: cursor
used: Following several AI helpers at once | Making a change across many files | Trying a second AI editor before choosing
--- simple
**Windsurf** became known as an AI code editor, similar to Cursor.

It has a new name. A company called **Cognition**, which makes an AI programmer named Devin, bought Windsurf. In June 2026, the editor was renamed **Devin Desktop**.

So there are many videos about Windsurf, but the download now has a different name.

It's like a phone contact who changed their name. Same person, new label.

The main idea has grown too. You don't only get help with a line of code. You can give tasks to several AI helpers, called **agents**, and watch their progress in one place.
--- understand
**Old words and new words**

| In older guides | Today |
|---|---|
| Windsurf | Devin Desktop |
| Cascade, the built-in agent | Devin Local |
| Rules in `.windsurf/rules` | New rules go in `.devin/rules` |

**From one helper to several.** With one agent, you work in turns: you ask, it works, you check. With three agents, you become more like a team leader. You need to:

- cut the work into parts that don't touch the same files
- describe each task clearly
- check every result

Checking becomes the slowest part. Three fast helpers are no use if you can't read what they made. Beginners should stay with **one** task at a time.

**Which AI editor should you choose?**

1. Pick two that are popular now.
2. Give both the same small task.
3. Compare: was it right, was it easy to check, what does it cost?
4. Choose one and stay with it for a few months.

Changing tools each week feels like progress, but it isn't.

**How this connects to AI:** this story is normal in the AI world. Products are bought, renamed and replaced quickly. Judge a tool by what it does for you today, and keep your skills independent of it.
--- deep
**Keeping agents apart.** Two agents that edit the same folder overwrite each other's work. The usual answer is a **Git worktree**: a second folder connected to the same repository, with its own branch.

```
git worktree add ../shop-login -b login-page
git worktree list
git worktree remove ../shop-login
```

Each agent gets its own folder and branch. You merge the results one by one, as with human colleagues. Worktrees separate files, but not databases or ports. If both apps use the same database, they can still get in each other's way.

**Local or in the cloud?**

| | Local agent | Cloud agent |
|---|---|---|
| Runs on | Your computer | A rented machine |
| When your laptop sleeps | Usually stops | Goes on |
| Can reach | Your files and tools | What you connect to it |

**Is the task ready for an agent?** It is if you can write down:

- the result you want, with an example
- how to test it
- what must not change

If you can't, the task needs more thinking, not more agents.

**Surviving a change of tool.** When a product is renamed or closed, ask:

- Where are my rules and settings, and can I copy them?
- Which old plan or price still applies to me?
- Who sees my code now, and did the privacy terms change?
- Is the download from the official site? Name changes are a good moment for fake websites.

**Check this lesson too.** The facts here were checked in December 2026. Look at the official website before you install anything.
--- quiz
? What is the Windsurf editor called now?
- Visual Studio
- Cascade Pro
* Devin Desktop
- Antigravity
> Cognition bought Windsurf and renamed the editor in June 2026.
? What becomes the slowest part when you use several agents at once?
- Typing
* Checking their results
- Opening the editor
- Choosing colours
> Work that nobody has checked isn't finished.
? Why give each agent its own Git worktree?
- To use less electricity
- To hide the code
- To avoid writing tests
* So they don't overwrite each other's files
> Each worktree is a separate folder with its own branch.

=== postman
title: Postman
line: Try out an API without writing any code.
minutes: 7
tags: tools, web
needs: rest-apis
used: Testing your own FastAPI server | Trying a weather service before using it | Finding out why a request fails
--- simple
An **API** lets programs talk to each other. But how do you try one before you've written the program?

**Postman** is an app for that. You type an address, press **Send**, and see the answer.

Think of tasting the sauce before you serve the dish. If it tastes wrong in the pot, the problem isn't the plate.

It's the same here. If a request works in Postman but not in your app, the mistake is probably in your app.

Try it with this address, which gives public information about GitHub's own account:

```
https://api.github.com/users/github
```

You'll see a block of JSON with a name and other details.
--- understand
**The parts of a request**

| Part | Meaning | Example |
|---|---|---|
| Method | What you want to do | GET, POST |
| URL | Where | `http://127.0.0.1:8000/items` |
| Headers | Extra information | `Content-Type: application/json` |
| Body | The data you send | `{"name": "Pen"}` |

**Sending data:**

1. Change the method to **POST**.
2. Type the URL.
3. Open **Body**, choose **raw** and then **JSON**.
4. Type the JSON and press **Send**.

**Read the status code first:**

- `200` or `201`: it worked
- `400` or `422`: something is wrong with what you sent
- `401` or `403`: you aren't signed in, or aren't allowed
- `404`: wrong address
- `500`: the server has a problem

**Collections** are folders for saved requests. Make one per project, and you'll have a list of everything your API can do.

**Variables** save typing. Create one called `base_url` and write `{{base_url}}/items`. To test the online version, change the variable once.

**How this connects to AI:** most AI models are used through an API. Try your prompt in Postman first, look at the full JSON answer, and then write the Python code.
--- deep
**Tests inside Postman.** After an answer arrives, a small JavaScript script can check it:

```
pm.test("status is 200", () => {
  pm.response.to.have.status(200);
});
pm.test("has a name", () => {
  pm.expect(pm.response.json()).to.have.property("name");
});
```

Run the whole collection, and you see at once whether something broke.

**Copy as code.** Postman can turn a request into Python, JavaScript or a `curl` command. Curl works in almost any terminal, so it's a good way to send someone a problem they can repeat:

```
curl -X POST http://127.0.0.1:8000/items -H "Content-Type: application/json" -d '{"name": "Pen"}'
```

In PowerShell, quotes behave differently, and the same line may need changes.

**Works in Postman, fails in the browser?** Suspect **CORS**. Browsers block a page from reading answers from another website unless the server allows it. Postman isn't a web page, so the rule doesn't apply there. The solution is on the server.

**Keep keys out of shared places.** Requests can be synchronised to your online account. A key typed straight into a request can end up in a shared or public workspace. Use the app's secret storage or local variables, and look through a collection before you share it. If a key was exposed, replace it.

**Be careful with real systems.** DELETE in Postman really deletes. Use separate environments for testing and for the live system, with clear names and colours.

**Alternatives.** Postman's free plan is now made for one person, so teams need a paid plan. Bruno saves requests as files that fit well with Git. FastAPI gives you a test page at `/docs` for free. For a small project, that may be enough.
--- quiz
? What is Postman for?
* Sending requests to an API and looking at the answers
- Sending letters
- Designing logos
- Writing Python files
> You can test an API before you write any code for it.
? The answer has status code 404. What should you check first?
- Your password
- The server's memory
- The size of the body
* The address
> 404 means that nothing was found at that address.
? A request works in Postman but the browser blocks it. What is a likely cause?
- The screen is too small
* CORS rules, which apply to web pages
- Postman is broken
- JSON isn't allowed in browsers
> The server has to allow your website to read its answers.

=== docker-desktop
title: Docker Desktop
line: See and control your containers with buttons.
minutes: 7
tags: tools, deployment
needs: docker
used: Starting a database without installing it | Reading the messages of a crashed container | Freeing disk space
--- simple
In the Docker lesson, you learned about **containers**: boxes that hold a program and everything it needs.

**Docker Desktop** is the app that brings Docker to Windows and Mac. It also gives you a window where you can see your containers.

Think of the control panel in a lift. The motor does the work, but the buttons and lights show you what's going on.

In the window, you can:

- see which containers are running
- start, stop and delete them
- read their messages
- see how much memory they use

Docker Desktop must be running before commands such as `docker ps` work on these computers.
--- understand
**What you'll see:**

| Page | Shows |
|---|---|
| Containers | Programs that are running or stopped |
| Images | The templates they're made from |
| Volumes | Data that's kept when a container is deleted |

**Try it: a database in one line**

```
docker run --name mydb -e POSTGRES_PASSWORD=learn123 -p 5432:5432 -d postgres:17
```

Look at the Containers page. `mydb` is there. Click it to see:

- **Logs:** what the program says. Look here first when something fails.
- **Exec:** a terminal inside the container.
- **Stats:** processor and memory use.

**Common problems**

| Message | Meaning | Solution |
|---|---|---|
| Cannot connect to the Docker daemon | Docker isn't running | Open Docker Desktop and wait |
| Port is already allocated | Something else uses that port | Use `-p 5433:5432` |
| The container stops at once | The program ended or crashed | Read the logs |

**Is it free?** It's free for personal use, for learning and for small companies. Larger companies need a paid plan. Check Docker's licence page before you use it at work.

**How this connects to AI:** many AI tools, such as vector databases, can be started as a container. You can try one for an hour and delete it without leaving a mess.
--- deep
**Why Windows and Mac need an app.** Most containers use the Linux kernel. On Windows and Mac, Docker Desktop runs a small Linux virtual machine. On Windows, this normally uses **WSL 2**. On a Linux computer, you can install Docker Engine without the desktop app.

**This explains some surprises:**

- Files in a Windows folder that's shared with a container can be slow. Keeping the project inside the WSL file system is usually much faster.
- The virtual machine takes memory even when containers are quiet. You can limit it.
- `localhost` inside a container means the container itself. To reach your own computer, use `host.docker.internal`.

**Disk space disappears quietly.** Old images and build files can take tens of gigabytes. First look, then clean:

```
docker system df
docker system prune
```

`prune` removes stopped containers, unused networks, dangling images and unused build cache. Read the question it asks you. With `--volumes`, it can delete volumes as well, and these may hold your database.

**Open ports are visible to others.** `-p 5432:5432` can make the database reachable from your whole network. For your own computer only, write:

```
-p 127.0.0.1:5432:5432
```

And use a real password as soon as the data matters.

**Several containers together.** For an app with a database, describe both in a `compose.yaml` file and run `docker compose up`. Docker Desktop shows them as one group.

**GPU in containers.** On Windows with WSL 2 and a suitable NVIDIA card, a container can use the GPU with `--gpus all`. That avoids many installation problems with AI libraries.

**Other choices** include Podman Desktop and Rancher Desktop. The ideas are the same.
--- quiz
? A container stops right after starting. Where do you look first?
- The wallpaper
- The price list
* Its logs
- The recycle bin
> The program usually explains there why it ended.
? Docker says the port is already in use. What can you do?
* Choose a different port on your computer
- Buy a new computer
- Delete Windows
- Rename the image
> For example, -p 5433:5432 uses port 5433 on your side.
? What should you remember about volumes before cleaning up?
- They're only pictures
- They're always empty
- They make the screen brighter
* They may hold data you want to keep
> A database usually stores its data in a volume.

=== obsidian
title: Obsidian
line: Notes that link to each other, saved as simple files.
minutes: 6
tags: tools, productivity
needs: files-and-folders
used: Notes from every Ascend lesson | Collecting ideas for a project | A diary of errors and their solutions
--- simple
You'll learn hundreds of new words in this course. You can't remember them all, and you don't need to.

**Obsidian** is a notes app. Each note is a small text file on your own computer. The special part is that notes can **link** to each other.

Type two square brackets around a name:

```
A [[Neural Network]] learns with [[Backpropagation]].
```

Now you can click from one note to the next.

It's like a street map. One street doesn't help much. Once the streets connect, you can find your way.

The app is free for personal use, and it works without the internet.
--- understand
**Notes are written in Markdown:**

| You type | You get |
|---|---|
| `# Title` | A big heading |
| `**important**` | Bold text |
| `- milk` | A list item |
| `- [ ] read lesson` | A box to tick |
| `[[Other note]]` | A link |

You'll use the same signs for a README on GitHub.

**A simple note for learning:**

```
# Overfitting
In my words: the model memorised the answers.
Example: great on old exams, bad on a new one.
Related: [[Train and test data]]
Still unclear: how do I notice it early?
```

The line "in my words" does the work. Copying a text feels like learning, but explaining it **is** learning.

**An error diary** is even more useful. Each time you lose half an hour to a problem, write down:

1. the message
2. the cause
3. what solved it

Three months later, you'll meet the same error again.

**Keep it simple.** Don't spend a week on themes and plugins. One folder, short notes and some links are enough.

**How this connects to AI:** because the notes are plain text files, AI tools can read them easily. A folder of your own notes is a perfect first dataset for the retrieval project in Module 11.
--- deep
**Why plain files matter.** A folder of notes is called a **vault**. It's a normal folder of `.md` files. If the app disappears tomorrow, you can still open everything in any editor. That isn't true for notes stored in a company's private format.

**A small Python look at your notes** shows how open this is. It finds links to notes that don't exist yet:

```python
import re

notes = {
    "Overfitting": "See [[Train and test data]] and [[Dropout]].",
    "Dropout": "Reduces [[Overfitting]].",
}
links = {name for text in notes.values() for name in re.findall(r"\[\[(.+?)\]\]", text)}
print(sorted(links - notes.keys()))  # ['Train and test data']
```

With real files, you'd read them with `Path("vault").rglob("*.md")`.

**Backups.** Local files mean that you're responsible. Possible ways:

- Obsidian's own paid sync service
- a private Git repository
- a cloud folder

Use only one sync method at a time. Two at once can create conflicting copies.

**Folders or links?** A folder answers "where does it belong?", and each note has only one place. Links answer "what is it connected to?", and there can be many. Use a few folders and many links.

**Remembering needs practice.** Reading notes again is weak training. Testing yourself is stronger, especially with growing gaps between the tests: after a day, a week and a month. Write questions at the end of a note and answer them before you look.

**Community plugins are code from other people.** They run with broad access to your computer. Install few, and only well-known ones.

**Private things.** Plain text files aren't encrypted by the app. Don't keep passwords in your notes. Use a password manager.
--- quiz
? How do you link to another note in Obsidian?
- With round brackets
* With two square brackets around its name
- With a hash sign
- By drawing a line
> For example, two brackets around Dropout link to the note called Dropout.
? Why is it useful that notes are plain text files?
- They're encrypted
- They can't be deleted
* You can open them with other programs, even without the app
- They contain videos
> Your notes don't depend on one company.
? What helps you remember most?
* Explaining an idea in your own words and testing yourself
- Copying the lesson exactly
- Choosing a nicer theme
- Reading the same note ten times
> Active recall works better than reading again.

=== notion
title: Notion
line: Notes, tables and plans in one shared place.
minutes: 6
tags: tools, productivity
needs: what-is-a-database
used: A study plan with dates | A list of job applications | A shared page for a team project
--- simple
**Notion** is an online workspace. You can write pages, make lists and build tables, and share them with others.

Think of a box of building blocks. A page is made of **blocks**: a heading, a paragraph, a picture, a tick box, a table. You can move each block around.

Type `/` on a page to see all the blocks.

Notion or Obsidian?

- **Notion** lives online. It's good for tables, plans and teams.
- **Obsidian** lives on your computer. It's good for personal notes that link together.

Choose one to start with. You don't need both.
--- understand
**The best part is the database.** It looks like a table, but each row is also a page. Here's a study plan:

| Lesson | Module | Status | Date |
|---|---|---|---|
| Git basics | 3 | Done | 5 Jan |
| SQL joins | 4 | Doing | 9 Jan |
| Vectors | 5 | Not started | 14 Jan |

The same data can be shown in several **views**:

- a **board**, with columns for each status
- a **calendar**, sorted by date
- a **filtered table** with only the unfinished lessons

You change a row in one view, and it changes in all of them. This is the same idea as a SQL query: one table, many questions.

**Try it (10 minutes):**

1. Make a page called "My AI course".
2. Type `/table` and choose a database.
3. Add the columns above.
4. Add your next five lessons.
5. Add a board view grouped by status.

**Don't build the perfect system.** Planning your studies for three evenings isn't studying. If a plan takes more than five minutes a day to look after, make it smaller.

**How this connects to AI:** Notion has AI features that can search and summarise pages. It also has an API, so your own Python program or agent can add rows to a table.
--- deep
**Using the API.** You create an **integration**, get a secret token and then share a page or database with that integration. Without sharing, it can't see anything. That's a good example of giving a program only the access it needs.

A request needs the token, a version date and JSON:

```
import os, requests

headers = {
    "Authorization": f"Bearer {os.environ['NOTION_TOKEN']}",
    "Notion-Version": "<version from the documentation>",
}
r = requests.get("https://api.notion.com/v1/users/me", headers=headers, timeout=20)
print(r.status_code)
```

The `Notion-Version` header tells the server which version of the API your program was written for. The service can then change without breaking your program. Look up the current value in the documentation.

**Relations and rollups.** A **relation** connects rows of two databases, like a foreign key. A **rollup** calculates something over the connected rows, like an aggregate function after a join.

**Where it reaches its limits:**

- It isn't a database for an app. It has request limits and is slower than PostgreSQL or SQLite.
- Very large databases become slow to use.
- Offline use is limited. Prepare before a journey.

**Get your data out.** Use the export function from time to time. You get Markdown and CSV files. Try opening them once, so you know that the backup works.

**Sharing.** "Anyone with the link" really means anyone. Before you publish a page, look at the pages **inside** it as well, because they may be shared along with it. Keep passwords and customer data out of shared pages.

**AI features see what you can see.** Before you use them with company pages, check the settings and the rules at work.
--- quiz
? Which key opens the list of blocks in Notion?
- The hash key
- The star key
- The Escape key
* The slash key
> Type / and then a word, such as table.
? What is a view in a Notion database?
- A copy of the data
* Another way to show the same data
- A picture of the page
- A backup
> A change in one view appears in the others too.
? Which job is a bad fit for Notion?
- A study plan
- A list of job applications
* The main database of a busy app
- Meeting notes
> An app needs a real database such as PostgreSQL.

=== figma
title: Figma
line: Plan how your app looks before you build it.
minutes: 7
tags: tools, design
needs: html, css
used: Drawing the screen of a chatbot | Showing a client an idea | Agreeing on colours before coding
--- simple
Moving a button in a drawing takes two seconds. Moving it in finished code can take an hour.

**Figma** is a design tool that works in the browser. You draw screens with boxes, text and pictures. Several people can work on the same file at once.

An architect draws a house before anyone lays a brick. Figma is the drawing board for apps.

You don't need to be an artist. For a first plan, grey boxes and simple words are enough. This is called a **wireframe**.

There's a free plan that's enough for learning.
--- understand
**Three steps from idea to screen**

| Step | Looks like | Answers the question |
|---|---|---|
| Wireframe | Grey boxes | What goes where? |
| Design | Real colours and text | How does it look? |
| Prototype | Clickable screens | Does it make sense to use? |

**Try it: a chatbot screen (15 minutes)**

1. Create a new design file.
2. Press `F` and choose a phone size. This is a **frame**.
3. Press `R` to draw a rectangle for the message box at the bottom.
4. Press `T` to add text.
5. Draw two message bubbles, one for you and one for the bot.

**Four rules that make a beginner's design better:**

- Use **one** main colour and shades of grey.
- Use **two** text sizes at first: a heading and normal text.
- Leave more empty space than you think you need.
- Line things up with each other.

**Don't forget the other states.** What does the screen show when there are no messages, when the bot is thinking, and when something fails? Designs often show only the perfect moment.

**How this connects to AI:** AI answers take time and can be wrong. Good design helps: show that it's working, add a stop button and show the sources. AI tools can also turn a design into a first version of the code.
--- deep
**Auto layout is Flexbox.** In Figma, select some items and press `Shift + A`. They now line up in a row or column with fixed gaps:

| Figma | CSS |
|---|---|
| Auto layout, horizontal | `display: flex; flex-direction: row` |
| Gap 16 | `gap: 16px` |
| Padding 24 | `padding: 24px` |
| Fill container | `flex: 1` or `width: 100%`, depending on the direction |
| Hug contents | `width: fit-content` |

If a design uses auto layout, translating it to code is easier. If everything is placed by hand, the code has to guess.

**Components** are master pieces, such as a button. Change the master, and all copies change. That's the same idea as a React component. **Variables** store colours and sizes under names such as `primary`, like variables in CSS.

**Contrast can be measured.** The accessibility guidelines ask for a contrast of at least 4.5 to 1 for normal text. Light grey on white often fails. This calculates it:

```python
def light(hex_colour):
    parts = [int(hex_colour[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    r, g, b = [c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in parts]
    return 0.2126 * r + 0.7152 * g + 0.0722 * b

def contrast(a, b):
    high, low = sorted([light(a), light(b)], reverse=True)
    return (high + 0.05) / (low + 0.05)

print(round(contrast("#000000", "#FFFFFF"), 1))  # 21.0
print(contrast("#AAAAAA", "#FFFFFF") >= 4.5)     # False
```

**Design to code with AI.** Figma's MCP server can give a coding agent details of a design, such as sizes and colours, so it doesn't have to guess from a picture. The result is a start. Check the phone size, keyboard use and the real texts yourself.

**Test before you build.** Give a person a clickable prototype and one task: "Ask the bot about your order." Say nothing and watch. Even a handful of people will show you the biggest problems.
--- quiz
? What is a wireframe?
* A simple plan of a screen with plain boxes
- A finished app
- A kind of cable
- A colour palette
> It shows what goes where, before colours and details.
? Why design a screen before coding it?
- Code isn't needed afterwards
- Figma makes apps run faster
* Changing a drawing is much quicker than changing code
- Browsers require it
> You find problems while they're still cheap to solve.
? Which screens do beginners often forget?
- The home page
* The empty, loading and error states
- The login button
- The logo
> Real users meet these moments often, so plan them too.

=== excalidraw
title: Excalidraw
line: Quick sketches that explain how things fit together.
minutes: 6
tags: tools, design
needs: how-ai-learning-works
used: Planning an app before coding | Explaining a system in an interview | A picture for your README
--- simple
Some ideas are hard to explain in words and easy to explain with three boxes and two arrows.

**Excalidraw** is a free online whiteboard. The lines look hand-drawn. Open excalidraw.com and start. You don't need an account.

Why does hand-drawn help? A perfect diagram looks finished, so people are afraid to change it. A sketch says, "This is only an idea. What do you think?"

Try drawing this:

```
You  →  Website  →  Server  →  AI model
```

Those four boxes are the plan of a chatbot.
--- understand
**The shortcuts:**

| Key | Tool |
|---|---|
| `R` | Rectangle |
| `A` | Arrow |
| `T` | Text |
| `V` | Select and move |

Draw an arrow from the edge of one box to another, and it sticks. Move the box, and the arrow follows.

**Example: an app that answers questions about a PDF**

```
Upload PDF → Split text → Make embeddings → Vector database
                                                  ↓
Question → Find matching parts ───────────→ AI model → Answer
```

While drawing, you notice questions: What if the PDF is a scan? Who can see the file? Where is the key stored? That's the real value of a diagram. It finds problems before you write code.

**Rules for a clear diagram:**

- Write a verb on each arrow: "sends question", "returns text".
- Use one direction, left to right or top to bottom.
- Use no more than about nine boxes. Make a second diagram if you need more.
- Give it a title.

**How this connects to AI:** AI systems have many parts: data, model, tools, database and user. In interviews and team meetings, you'll often be asked to draw how they work together.
--- deep
**Levels of detail.** A common mistake is to mix everything in one picture. The **C4 model** separates it:

1. **Context:** your system as one box, with its users and other systems
2. **Containers:** the app, the server, the database
3. **Components:** the parts within one of these
4. **Code:** rarely worth drawing by hand

For most projects, the first two levels are enough.

**Show what can go wrong.** Professional diagrams mark:

- where data leaves your system
- where private data is stored
- which step is slow or costs money
- what happens if a part fails

Draw a dotted line around everything you control. Each arrow that crosses it needs a check: login, validation or a time limit.

**Save the source, not only the picture.** A PNG can't be edited later. Save the `.excalidraw` file in your project as well. It's JSON, so Git can keep it. When you export a PNG or SVG, you can choose to embed the scene. Then the picture can be opened and edited again.

**Diagrams as text.** For pictures that change often, **Mermaid** may be better. GitHub shows it directly in a README:

```mermaid
flowchart LR
  User -->|question| Server
  Server -->|prompt| Model
  Model -->|answer| Server
```

Use a sketch for thinking and Mermaid for documents that live with the code. Excalidraw can also import Mermaid diagrams.

**AI can draw a first version.** Ask a language model for Mermaid code that describes your system. Then check each arrow, because a neat picture can still be wrong.

**Sharing.** A live session link lets others watch and edit. Anyone with the full link can join, so don't post it publicly. Leave real customer names and secrets out of your drawings.
--- quiz
? Why can a hand-drawn look be useful?
- It prints faster
- It hides mistakes
- It's required by programmers
* It invites people to suggest changes
> A sketch looks unfinished, so people feel free to comment.
? What should you write on the arrows?
- The date
* What's being sent or done
- Your name
- Nothing at all
> Words such as "sends question" make the diagram readable.
? A diagram has 30 boxes and nobody understands it. What helps?
* Splitting it into several diagrams with different levels of detail
- Using more colours
- Making the text smaller
- Adding more arrows
> Start with a simple overview, then draw the details separately.
