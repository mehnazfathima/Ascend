=== installing-python
title: Installing Python
line: Put the language of AI on your computer, and check it works.
minutes: 12
tags: setup
needs: basic-commands
used: Running your first program | Using NumPy and pandas for data | Starting any AI project
--- simple
**Python** is the programming language you'll use in most of this course. Installing it lets your computer understand Python programs.

**On Windows or Mac**

1. Go to **python.org** and open **Downloads**.
2. Click the download button for your system.
3. Open the downloaded file and follow the steps.
4. If you see a box that says **Add python.exe to PATH**, tick it.

**Check it worked.** Close any open terminal, open a new one and type:

```
python --version
```

You should see something like `Python 3.x.x`. On a Mac, type `python3 --version`.

Only download Python from python.org or your system's official store.
--- understand
**Which version?** Choose the latest stable Python 3. If an AI library doesn't support it yet, use the version just before it. Ignore Python 2, which is no longer supported.

**The command is different on each system**

| System | Run Python with |
|---|---|
| Windows | `python` or `py` |
| Mac, Linux | `python3` |

**If something goes wrong**

| What you see | What to try |
|---|---|
| "python is not recognized" | Open a new terminal. Then try `py --version` |
| The Microsoft Store opens | Python isn't installed yet, or Windows is using its shortcut. Install it from python.org |
| "command not found" on a Mac | Type `python3` |

**You also get pip.** It's the tool that installs extra Python libraries:

```
python -m pip --version
```

**On Linux**, Python is usually there already. On Ubuntu, add the missing tools with:

```bash
sudo apt install python3-pip python3-venv
```

**How this connects to AI:** PyTorch, scikit-learn and most AI tools are used through Python, so this is the base for everything that follows.
--- deep
**Why does "not recognized" happen?** When you type `python`, the shell searches the folders listed in the **PATH** variable. To see which Python it finds:

```powershell
where.exe python     # Windows
```

```bash
which python3        # Mac, Linux
```

A computer can have several Pythons, and this causes a classic problem. You run `pip install numpy`, and then Python says there's no module named numpy. The `pip` and the `python` belonged to different installations. Writing it this way avoids that, because it uses the pip that belongs to this exact Python:

```
python -m pip install numpy
```

**Virtual environments.** Two projects may need different versions of the same library. A virtual environment gives each project its own private set:

```
python -m venv .venv
```

Turn it on with `.venv\Scripts\activate` on Windows, or `source .venv/bin/activate` on Mac and Linux. If PowerShell says running scripts is disabled, this allows them for the current window only:

```powershell
Set-ExecutionPolicy -Scope Process RemoteSigned
```

On Mac and Linux, don't replace or remove the Python that came with the system, because other tools may depend on it. Install your own next to it.

You'll also hear about **conda** and **uv**, which manage Python versions and libraries. They're good tools, but plain Python with `venv` is enough to start.
--- quiz
? Where should you download Python?
- A link in a random video
* python.org
- An email attachment
- Any site that appears first
> Use the official site or your system's official store, so you know the file is safe.
? How do you check that Python is installed?
- Look at the wallpaper
- Restart twice
* Type python --version in a terminal
- Open a web browser
> If it's installed, you'll see a version number. On a Mac, use python3 --version.
? Right after installing, the terminal says python isn't recognized. What should you try first?
* Open a new terminal
- Buy a new computer
- Delete Windows
- Turn off the Wi-Fi
> A terminal that was already open doesn't know about the change. A new one often fixes it.

=== installing-vs-code
title: Installing VS Code
card: VS Code
line: The free editor where you'll write your code.
minutes: 10
tags: setup
needs: installing-python
used: Writing Python programs | Editing a website | Looking through a large project
--- simple
**VS Code** is a free app for writing code. Think of it as Word for programmers. It colours your code, spots mistakes and helps you type.

**Install it**

1. Go to **code.visualstudio.com**.
2. Download the version for your system.
3. Open the file and follow the steps. The normal choices are fine.

**Open your first folder**

1. Make a folder called `ascend-practice`.
2. In VS Code, choose **File > Open Folder** and pick it.
3. Click the **New File** icon and name the file `hello.py`.

Always open the **folder**, not just one file. VS Code works best when it can see your whole project.
--- understand
**Finding your way around**

| Area | What it's for |
|---|---|
| **Explorer** (left) | Your files |
| **Editor** (middle) | Where you write |
| **Terminal** (bottom) | Where you run commands |
| **Extensions** (left) | Extra features |
| **Status bar** (bottom edge) | Information such as the language |

**Shortcuts to learn first** (on a Mac, use Command instead of Ctrl, except for the terminal)

| Keys | What they do |
|---|---|
| Ctrl + Shift + P | Command Palette: search for any action |
| Ctrl + P | Open a file by name |
| Ctrl + ` | Open or close the terminal |
| Ctrl + / | Turn a line into a comment, or back |
| Alt + Up or Down | Move a line |

If you remember only one, choose the **Command Palette**. You can find everything else from there.

**Turn on Auto Save** with **File > Auto Save**. Running an old version because you forgot to save is a very common beginner problem.

**VS Code isn't Visual Studio.** Visual Studio is a different, much larger program from the same company.

**How this connects to AI:** VS Code can open Jupyter notebooks, and AI coding helpers run inside it. You'll compare those tools in Module 16.
--- deep
**Settings have layers.** Your user settings apply everywhere. A project can add its own in a file called `.vscode/settings.json`, so a whole team can share them:

```json
{
  "editor.formatOnSave": true,
  "files.eol": "\n"
}
```

**Learn the debugger early.** Many beginners add `print` everywhere to find a mistake. Instead, click to the left of a line number to set a **breakpoint**, then press **F5**. The program pauses there, and you can see the value of every variable and move one line at a time.

**Edit many places at once.** Select a word and press **Ctrl + D** to select the next match, then type to change them together. To rename a variable properly, press **F2**. It understands the code, so it doesn't change the same word inside ordinary text.

**Workspace Trust.** When you open a downloaded project, VS Code asks whether you trust the authors. This matters, because a project can contain settings that run programs on your computer. If you only want to read the code, choose not to trust it and continue in **Restricted Mode**.

**Remote work.** With the Remote - SSH extension, VS Code on your laptop can edit files and run code on a powerful server. This is a common way to use cloud GPUs: you keep your familiar editor, and the heavy work happens elsewhere.
--- quiz
? What is VS Code for?
- Watching videos
- Cleaning viruses
* Writing and editing code
- Sending email
> It's a code editor, with a built-in terminal and many helpful tools.
? What is the best way to open a project in VS Code?
* Open the whole folder
- Open one file only
- Copy the code into an email
- Open it in a browser
> With the folder open, VS Code can see all your files and run things from the right place.
? You changed your code, but the old result still appears. What should you check first?
- Whether your screen is clean
- Whether Python is still installed
- Whether your internet is fast
* Whether you saved the file
> Python runs the saved version. Turning on Auto Save avoids this.

=== installing-git
title: Installing Git
line: A time machine for your projects.
minutes: 10
tags: setup
needs: basic-commands
used: Going back to yesterday's working version | Working on one project with a team | Sharing your code on GitHub
--- simple
**Git** saves versions of your project, so you can go back if something breaks. It's like save points in a game.

**On Windows**

1. Go to **git-scm.com** and download Git.
2. Open the file. There are many questions, and the suggested answers are fine.

**On a Mac**, open Terminal and type `git --version`. If Git is missing, the Mac offers to install it.

**On Ubuntu Linux**, type `sudo apt install git`.

**Check it worked.** Open a new terminal and type:

```
git --version
```

You should see a version number. That's all for now. You'll learn to use Git properly in Module 3.
--- understand
**Tell Git who you are.** Git writes your name and email on every version you save. Set them once:

```
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

Use the same email you'll use for GitHub. If you don't want it to be public, GitHub can give you a private address in its email settings.

**Set the main branch name:**

```
git config --global init.defaultBranch main
```

Check everything with `git config --list`.

**Git and GitHub are different**

| Git | GitHub |
|---|---|
| A program on your computer | A website |
| Saves versions of your project | Stores and shares projects online |
| Works without internet | Needs internet |

**One question in the Windows installer** asks which editor Git should use. If VS Code is installed, choose it. The default, Vim, confuses many beginners. If you ever get stuck in Vim, press Esc, type `:q!` and press Enter.

**How this connects to AI:** AI projects involve many experiments. With Git, you can always return to the version that gave the best result.
--- deep
**Line endings** are the detail behind one confusing installer question. Windows ends each line with two invisible characters (CRLF), while Mac and Linux use one (LF). Without care, Git may think every line of a file changed. The Windows installer's suggested option converts between them automatically. Teams often add a `.gitattributes` file so everyone gets the same result:

```
* text=auto
```

**Logging in to GitHub.** You can't use your GitHub password from the command line. There are two usual ways:

- **HTTPS with a credential manager.** Git for Windows includes one. The first time you push, a browser window opens and you sign in. This is the easiest to start with.
- **SSH keys.** You create a pair of keys. The private one stays on your computer, and the public one goes on GitHub:

```bash
ssh-keygen -t ed25519 -C "you@example.com"
```

Never share the private key. The file you may share ends in `.pub`.

**Know what doesn't belong in Git.** Git remembers everything, so a secret that was committed once is still in the history after you delete it. It also handles very large files badly, and GitHub refuses files over 100 MB. From the beginning, list things to leave out in a file called `.gitignore`:

```
.env
.venv/
data/
*.safetensors
```
--- quiz
? What does Git do?
- Makes your internet faster
* Saves versions of your project
- Draws pictures
- Checks your spelling
> You can return to an earlier version whenever something goes wrong.
? What is the difference between Git and GitHub?
- They're the same thing
- Git is a website, and GitHub is a program
- GitHub is only for pictures
* Git runs on your computer, and GitHub stores projects online
> You can use Git with no internet at all. GitHub is a place to share what Git saves.
? Why does Git ask for your name and email?
* To record who made each version
- To send you adverts
- To create a bank account
- To check your age
> In a team, it's useful to see who changed what.

=== creating-github-account
title: Creating GitHub Account
card: GitHub Account
line: Your home for code, and later part of your CV.
minutes: 10
tags: setup
needs: installing-git
used: Showing your projects to an employer | Downloading someone's open-source code | Working on a project with friends
--- simple
**GitHub** is a website where people store and share code. Think of it as a mix of Google Drive and a portfolio, made for programmers.

**Create your account**

1. Go to **github.com** and choose **Sign up**.
2. Enter your email, a strong password and a username.
3. Open the email from GitHub and confirm your address.

**Choose your username with care.** Employers may see it one day. Something close to your real name works well, such as `asha-codes`. Avoid `xX_killer_Xx`.

The free account has everything you need for this course.
--- understand
**Protect the account first.** Turn on **two-factor authentication** in **Settings > Password and authentication**. You then need a code from your phone as well as your password. GitHub requires this for many people who contribute code.

Save the **recovery codes** somewhere safe. Without them, losing your phone could mean losing your account.

**Set up your profile**

- Add a clear photo or a simple picture.
- Write one line about yourself: "Learning Python and AI".
- Add your city if you're comfortable with that.

**Words you'll see**

| Word | Meaning |
|---|---|
| **Repository (repo)** | One project |
| **Public** | Anyone can see it |
| **Private** | Only people you choose can see it |
| **README** | The page that explains the project |
| **Star** | Like saving a favourite |

**Be careful with public repos.** Everyone can read them. Never upload passwords, secret keys or other people's private data.

**How this connects to AI:** much of the AI world shares its code on GitHub. Your own repos will show what you can build, which often says more than a certificate.
--- deep
**Your profile can have its own page.** Create a public repository with exactly the same name as your username and add a README. GitHub shows it at the top of your profile. Keep it short: who you are, what you're learning, and your two or three best projects.

**What people actually look at.** Someone reviewing your profile may spend a minute or two. These help most:

1. **Pinned repositories.** Choose your best ones. Three finished projects beat thirty abandoned ones.
2. **A clear README** with what the project does, a screenshot, and how to run it.
3. **Sensible commit messages,** such as "Add login page" instead of "update".

Don't worry about the green activity squares. A full calendar looks nice, but good projects matter more.

**Licences.** Code with no licence isn't free to use, even if it's public. By default, the author keeps all rights. If you want others to use your code, add a licence. **MIT** is a short and popular choice. Check the licence before you use someone else's code or AI model in your own product too, because some models don't allow commercial use.

**If you leak a key,** act in this order:

1. **Cancel the key** at the service that issued it. This is the step that protects you.
2. Create a new one.
3. Then clean up the repository.

Deleting the file isn't enough, because the key stays in the history, and automated programs search new public commits within minutes.
--- quiz
? What is a repository?
* One project stored on GitHub
- A type of password
- A virus
- A video call
> People often shorten it to repo. It holds a project's files and their history.
? Which of these should never go in a public repo?
- A README
- A Python file
* A password or secret key
- A picture of your app
> Anyone can read a public repo, and automated programs search them for keys.
? Why turn on two-factor authentication?
- It makes GitHub faster
* Someone with only your password still can't get in
- It hides your projects
- It gives you more storage
> They'd also need the code from your phone.

=== installing-extensions
title: Installing Extensions
card: VS Code Extensions
line: Teach VS Code to understand Python.
minutes: 8
tags: setup
needs: installing-vs-code
used: Getting a warning before you run broken code | Running a notebook inside VS Code | Making code neat each time you save
--- simple
An **extension** adds a new feature to VS Code, like an app adds a feature to your phone.

**Install the Python extension**

1. Click the **Extensions** icon on the left. It looks like small squares.
2. Search for **Python**.
3. Choose the one made by **Microsoft** and click **Install**.

Now VS Code can colour your Python code, suggest words as you type, warn you about mistakes, and run your program with one click.

Start with this one. You can add others when you need them.
--- understand
**A good starter set**

| Extension | What it gives you |
|---|---|
| **Python** (Microsoft) | Running, checking and debugging Python |
| **Jupyter** (Microsoft) | Notebooks, which you'll use from Module 6 |
| **Error Lens** | Shows errors next to the line |

Installing Python usually also adds **Pylance**, which gives you smart suggestions.

**Choose the right Python.** VS Code needs to know which installation to use:

1. Press **Ctrl + Shift + P**.
2. Type **Python: Select Interpreter**.
3. Pick your Python, or your project's `.venv` if it has one.

If VS Code says it can't find a library that you did install, this setting is usually the reason.

**Check before you install.** Extensions can read your files and run code. Look at:

- the **publisher's** name, and whether it's verified
- the number of installs
- when it was last updated

Copies with nearly the same name as a popular extension do exist.

**How this connects to AI:** AI coding assistants are also extensions. They're helpful, but write your own code while you learn the basics. You'll learn more from fixing a mistake than from accepting an answer.
--- deep
**Formatters and linters** are two kinds of helper that professionals use every day:

- A **formatter** fixes how code looks: spacing, quotes and line length.
- A **linter** finds likely problems, such as a variable you never use.

For Python, **Ruff** does both and is very fast. Install its extension and add this to your settings to tidy the file on every save:

```json
{
  "[python]": {
    "editor.defaultFormatter": "charliermarsh.ruff",
    "editor.formatOnSave": true
  }
}
```

**Type checking** catches another kind of mistake before you run anything. Set `python.analysis.typeCheckingMode` to `basic`, and Pylance will warn you when you pass text to a function that expects a number.

**Share recommendations with a team** in `.vscode/extensions.json`. Anyone who opens the project is offered them:

```json
{
  "recommendations": ["ms-python.python", "charliermarsh.ruff"]
}
```

**Fewer is better.** Each extension can slow down VS Code. If it feels slow, open the Command Palette and run **Developer: Show Running Extensions** to see what takes time. You can also disable an extension for one project only.

If VS Code starts behaving strangely, run `code --disable-extensions` from a terminal. If the problem disappears, one of your extensions is the cause.
--- quiz
? What is a VS Code extension?
- A longer cable
- A paid upgrade for Windows
* An add-on that gives VS Code a new feature
- A type of Python file
> It works like an app for your editor.
? Who makes the main Python extension for VS Code?
* Microsoft
- Your school
- GitHub users at random
- Netflix
> Check the publisher's name before you install, because copies with similar names exist.
? VS Code can't find a library that you installed. What should you check?
- The wallpaper
- The file size
- The keyboard language
* Which Python interpreter is selected
> You may have installed it for a different Python. Choose the right one with Python: Select Interpreter.

=== first-python-program
title: First Python Program
card: Your First Program
line: Write it, run it, change it. You're a programmer now.
minutes: 12
tags: setup, python
needs: installing-python, installing-vs-code
used: Testing that a new computer is set up | Greeting a user by name | The first step of every project you'll build
--- simple
Time to write a real program.

1. In VS Code, open your `ascend-practice` folder.
2. Make a file called `hello.py`.
3. Type this:

```python
print("Hello, world!")
```

4. Save the file.
5. Click the **Run** button, the small triangle at the top right.

The terminal shows:

```
Hello, world!
```

`print` tells Python to show something on the screen. The quotes mark where the text starts and ends.

Now change the message to your own name and run it again.
--- understand
**You can also run it from the terminal:**

```
python hello.py
```

On a Mac or Linux, use `python3 hello.py`.

**Make it talk to you.** Replace the code with this:

```python
name = input("What's your name? ")
print("Hello,", name)
print("Welcome to Ascend!")
```

- `input` asks a question and waits for an answer.
- `name` is a **variable**. It remembers what you typed.
- Python runs the lines from top to bottom.

This is input, process and output, just as you learned in the first lesson of this module.

**Mistakes are normal.** Here are three you'll probably meet:

| What you see | Why |
|---|---|
| `SyntaxError` | A missing quote or bracket |
| `NameError: name 'Print' is not defined` | Capital letters matter: use `print` |
| `can't open file 'hello.py'` | You're in the wrong folder |

Read the last line of the message first, and then look at the line number it gives.

**How this connects to AI:** every AI program you write will start this way: a `.py` file or a notebook, run by Python.
--- deep
**What happens when you run it?** Python reads your file and translates it into a simpler form called **bytecode**. A program called the **interpreter** then carries out the bytecode. This is why you don't need a separate build step, and one reason plain Python is slower than languages like C. AI libraries get their speed by doing the heavy maths in compiled code underneath.

**Two ways to use Python**

- **A script** (`python hello.py`) runs a whole file.
- **The interactive prompt** (type `python` alone) runs one line at a time, which is great for quick tests. Type `exit()` to leave.

**A pattern you'll see in real projects:**

```python
def main():
    name = input("What's your name? ").strip()
    if not name:
        name = "friend"
    print(f"Hello, {name}!")


if __name__ == "__main__":
    main()
```

- `def main()` groups the code under a name.
- `.strip()` removes extra spaces around the answer.
- The `if not name` part handles someone who just presses Enter.
- The last two lines mean "run this only when the file is started directly, not when another file imports it".

You don't need to write this way yet. The habit worth starting now is asking, **"What if someone types something I didn't expect?"** That question separates a program that works once from one that works for real people.

**Your challenge:** change the program so it also asks for a favourite food and uses it in the reply.
--- quiz
? What does print("Hi") do?
- Sends Hi to a paper printer
* Shows Hi on the screen
- Saves a file called Hi
- Deletes the word Hi
> In Python, print shows text in the terminal.
? What is wrong with Print("Hi")?
- Nothing is wrong
- The quotes should be removed
- It needs an internet connection
* The P should be a small letter
> Python treats Print and print as different names, and only print exists.
? What does input() do?
* Asks the user something and waits for an answer
- Turns on the microphone
- Installs a library
- Ends the program
> Whatever the user types can be stored in a variable, such as name.
