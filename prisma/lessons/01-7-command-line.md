=== introduction-to-terminal
title: Introduction to Terminal
card: The Terminal
line: Talk to your computer by typing.
minutes: 8
tags: command-line
needs: what-is-an-operating-system
used: Installing a Python library | Starting your own web app | Controlling a server that has no screen
--- simple
The **terminal** is a window where you type commands and the computer does them. There are no buttons or icons.

Think of a restaurant. Clicking icons is like pointing at pictures on a menu. Using the terminal is like telling the chef exactly what you want. You need to learn a few words, but you can ask for more.

To open it:

- **Windows:** press the Windows key, type **PowerShell** or **Terminal**, and press Enter.
- **Mac:** press Command + Space, type **Terminal**, and press Enter.

Type this and press Enter:

```
echo Hello
```

The computer replies with Hello. You've just run your first command.
--- understand
**Words people mix up**

| Word | Meaning |
|---|---|
| **Terminal** | The window you type in |
| **Shell** | The program that understands your commands |
| **Command line** | This whole way of working |

Windows normally uses the **PowerShell** shell. Macs use **zsh**, and many Linux systems use **bash**. Most basic commands in this course work in all of them, and we'll point out where they differ.

**The prompt.** The text before your cursor usually shows which folder you're in:

```
PS C:\Users\Asha>
```

**Parts of a command.** Most commands look like this:

```
git commit -m "Add notes"
```

- `git` is the program.
- `commit` is what you want it to do.
- `-m` is an **option** that changes how it works.
- `"Add notes"` is the information it needs.

In tutorials, a `$` at the start of a line usually stands for the prompt. Don't type it.

**How this connects to AI:** installing libraries, training models and starting apps are all commonly done from the terminal.
--- deep
Why do developers keep using something that looks so old?

- **It can be repeated.** You can save commands in a file, called a **script**, and run them again without mistakes.
- **It can be shared.** "Run this line" is clearer than a page of screenshots.
- **It works from far away.** With **SSH**, you can control a server in another country through text alone.
- **Tools can be joined.** The **pipe**, `|`, sends the output of one command into the next.

For example, this finds lines containing "error" in a log file. On Mac or Linux:

```bash
cat app.log | grep error
```

In PowerShell:

```powershell
cat app.log | Select-String error
```

There's a real difference underneath. Bash passes plain **text** between commands, while PowerShell passes **objects** with named properties. That's why scripts for one rarely work in the other.

**A safety rule for life:** never paste a command you don't understand. Be extra careful with anything that starts with `sudo`, contains `rm -rf`, or downloads something and runs it straight away. The terminal assumes you mean what you say, and there's often no undo. If you're unsure, look up each part first.
--- quiz
? What is a terminal?
- A type of keyboard
* A window where you type commands
- A web browser
- A place to store photos
> You type a command, press Enter, and the computer carries it out.
? A tutorial shows $ python app.py. What should you type?
- $ python app.py
- $
* python app.py
- app.py $
> The $ only stands for the prompt, so leave it out.
? A stranger online tells you to paste a long command to speed up your PC. What should you do?
* Find out what it does before running it
- Run it twice to be sure
- Run it as administrator
- Send it to your friends
> Commands can delete files or install harmful programs, and there's often no undo.

=== basic-commands
title: Basic Commands
line: A handful of commands that cover most of your daily work.
minutes: 8
tags: command-line
needs: introduction-to-terminal
used: Checking what is in a project folder | Reading a file quickly without opening an app | Checking which version of Python you have
--- simple
You only need a few commands to start:

| Command | What it does |
|---|---|
| `pwd` | Shows which folder you're in |
| `ls` | Lists what's in the folder |
| `cd` | Moves to another folder |
| `mkdir` | Makes a new folder |
| `cat` | Shows what's inside a file |
| `clear` | Cleans up the screen |

These work in PowerShell on Windows, and on Mac and Linux.

The names are short versions of words. `pwd` is "print working directory", `ls` is "list" and `cd` is "change directory".

Try `pwd`, then `ls`. You can't break anything with those two. They only look.
--- understand
**A short practice session.** Type these one at a time:

```
pwd
mkdir practice
cd practice
echo "my first note" > note.txt
ls
cat note.txt
```

You made a folder, went inside, created a file and read it back. The `>` sign means "put the output in this file". Careful: it **replaces** anything already there. Use `>>` to add to the end instead.

**Getting help**

| System | Command |
|---|---|
| Mac, Linux | `man ls` (press q to leave) |
| PowerShell | `Get-Help ls` |
| Many programs | `git --help` |

**Checking versions.** Most programs tell you their version like this:

```
python --version
git --version
```

If you see "command not found" or "is not recognized", the program either isn't installed or the terminal can't find it.

**Reading error messages.** Start with the last line. It usually says what went wrong. Then check your spelling, because small typing mistakes cause most early errors.

**How this connects to AI:** `pip install numpy` is a command like any other: the program `pip`, the action `install`, and what to install.
--- deep
**Options change behaviour.** On Mac and Linux:

```bash
ls -la      # l = details, a = include hidden files
ls *.csv    # only files ending in .csv
```

The `*` is a **wildcard** meaning "anything". Files whose names start with a dot, such as `.env` and `.gitignore`, are hidden by default on Mac and Linux. In PowerShell, use `ls -Force` to include hidden items.

PowerShell's `ls`, `cat` and `rm` are **aliases**, or nicknames, for its own commands such as `Get-ChildItem` and `Get-Content`. That's why the simple forms work, but Linux options such as `ls -la` don't.

**Exit codes.** When a command finishes, it leaves a number behind. **0** means success, and anything else means a problem. Automated systems depend on this to know whether to carry on.

```bash
python train.py && python evaluate.py
```

`&&` means "run the second only if the first succeeded". It works in bash, zsh and PowerShell 7, but not in the older Windows PowerShell 5.1.

**Environment variables** are named values that programs can read. They're the usual place for secret keys, so that keys stay out of your code:

```bash
export API_KEY="..."       # Mac, Linux
```

```powershell
$env:API_KEY = "..."       # PowerShell
```

Both last only until you close that terminal.
--- quiz
? Which command shows the folder you're in?
- cd
- ls
- mkdir
* pwd
> pwd means "print working directory", and the working directory is the folder you're in.
? What does ls do?
* Lists the files and folders here
- Deletes everything
- Logs you out
- Makes a new folder
> It only looks, so it's always safe to run.
? You type pyhton --version and get an error. What should you check first?
- Your internet speed
* Your spelling
- Your battery
- Your screen size
> It should be python. Typing mistakes cause most early errors.

=== file-navigation
title: File Navigation
line: Move between folders without touching the mouse.
minutes: 8
tags: command-line
needs: basic-commands, directory-structure
used: Going to a project folder before running it | Opening the current folder in VS Code | Finding one file in a large project
--- simple
In the terminal, you're always standing inside one folder. `cd` lets you walk to another.

| Type | To go |
|---|---|
| `cd Documents` | Into the Documents folder |
| `cd ..` | Up one folder |
| `cd ~` | To your home folder |

Think of a house. You're always in one room. To get somewhere else, you walk through doors. `pwd` tells you which room you're in, and `ls` shows the doors.

When you feel lost, type `pwd`, then `ls`.
--- understand
**You can go several steps at once:**

```
cd Documents/projects/ascend
cd ../..
```

The second line goes up two folders.

**Folder names with spaces** need quotes, or the terminal reads them as separate words:

```
cd "My Projects"
```

This is one reason developers avoid spaces in names.

**Let Tab do the typing.** Type the first few letters of a name and press **Tab**. The terminal fills in the rest. This is faster and prevents spelling mistakes.

**Changing drives on Windows**

```
cd D:\data
```

In PowerShell this works directly. In the older Command Prompt, you need `cd /d D:\data`.

**Handy ways to open things**

| Command | What it does |
|---|---|
| `explorer .` | Opens this folder in File Explorer (Windows) |
| `open .` | Opens this folder in Finder (Mac) |
| `code .` | Opens this folder in VS Code |

The dot means "this folder".

**How this connects to AI:** many errors such as "can't open file train.py" only mean you're in the wrong folder. Check with `pwd` first.
--- deep
**Jumping back.** On Mac and Linux, `cd -` returns you to the previous folder. PowerShell 7 supports it too. `pushd` and `popd` work in all of them: `pushd` goes to a folder and remembers where you were, and `popd` takes you back.

**Finding files.** On Mac or Linux:

```bash
find . -name "*.csv"
```

In PowerShell:

```powershell
Get-ChildItem -Recurse -Filter *.csv
```

**Searching inside files:**

```bash
grep -r "learning_rate" .
```

```powershell
Get-ChildItem -Recurse -Filter *.py | Select-String "learning_rate"
```

Many developers install **ripgrep** (`rg`), which is very fast and skips files that Git ignores.

**Why scripts shouldn't rely on your location.** Every process has its own working directory, inherited from whatever started it. A scheduled job may start somewhere you don't expect, and then `data/train.csv` points to nothing. Professional scripts either set their folder at the start or build full paths.

This also explains a small puzzle. If a script runs `cd`, your terminal doesn't move when the script ends, because the script ran in its own process with its own working directory.
--- quiz
? Which command takes you up one folder?
- cd ~
* cd ..
- cd up
- ls ..
> Two dots always mean the parent folder.
? What does pressing Tab do while you type a folder name?
- Closes the terminal
- Deletes the folder
* Completes the name for you
- Opens a new browser tab
> It saves typing and avoids spelling mistakes.
? How do you enter a folder called My Files?
* cd "My Files"
- cd My Files.exe
- cd MyFiles
- mkdir My Files
> Quotes keep the two words together as one name.

=== creating-and-managing-files
title: Creating & Managing Files
card: Managing Files
line: Make, copy, move and delete files, carefully.
minutes: 8
tags: command-line
needs: file-navigation
used: Setting up folders for a new project | Making a copy before you change something | Renaming a file in one second
--- simple
You can do everything you do in a file window by typing.

| Job | Command |
|---|---|
| Make a folder | `mkdir photos` |
| Copy a file | `cp a.txt b.txt` |
| Move or rename | `mv a.txt c.txt` |
| Delete a file | `rm a.txt` |

**Be careful with `rm`.** It doesn't use the Recycle Bin. The file is gone straight away, like putting paper through a shredder.

Before you delete, type `ls` and make sure you're in the right folder and have the right name.
--- understand
**Making an empty file** is different on each system:

| System | Command |
|---|---|
| Mac, Linux | `touch notes.txt` |
| PowerShell | `New-Item notes.txt` |

**Moving and renaming are the same command.** If the second part is a folder, the file moves into it. If it's a new name, the file is renamed:

```
mv report.txt archive      (moves it, if archive is a folder)
mv report.txt final.txt    (renames it)
```

**Working with whole folders** needs an option that means "and everything inside":

```
cp -r project project-backup
rm -r old-project
```

Both work in PowerShell, Mac and Linux.

**Set up a project in a few lines:**

```
mkdir my-project
cd my-project
mkdir data
mkdir code
```

**Three safety habits**

1. Run `pwd` before you delete.
2. Use `ls *.txt` before `rm *.txt`, so you see exactly what will go.
3. Make a copy before any big change.

**How this connects to AI:** you'll create many versions of data and results. A clear folder for each experiment keeps you from mixing them up.
--- deep
**cp and mv overwrite without asking.** If `b.txt` already exists, `cp a.txt b.txt` replaces its contents. On Mac and Linux, `-i` makes the command ask first:

```bash
cp -i a.txt b.txt
rm -i *.log
```

In PowerShell, `mv` refuses to replace an existing file unless you add `-Force`, but `cp` does overwrite. PowerShell also has `-WhatIf`, which shows what would happen without doing it:

```powershell
rm *.log -WhatIf
```

**The command to fear** is `rm -rf`. The `r` means everything inside, and the `f` means don't ask. People have destroyed whole projects with one stray space. Compare:

```bash
rm -rf build/*      # deletes what's inside the build folder
rm -rf build /*     # deletes build, then tries to delete everything on the computer
```

**Better than careful deleting is being able to recover.** Use Git for code, which you'll learn in Module 3. Keep original data somewhere you can't easily change. You can also mark a file as read-only:

```bash
chmod a-w data/raw.csv
```

**Links** are another useful tool. A **symbolic link** is a small pointer to a file elsewhere. With a 50 GB dataset used by three projects, you can keep one copy and link to it from each:

```bash
ln -s /data/images ./images
```
--- quiz
? What happens to a file deleted with rm?
- It goes to the Recycle Bin
- It's hidden for a week
- It's renamed
* It's removed straight away, with no bin
> The terminal doesn't use the bin, so check twice before you press Enter.
? How do you rename old.txt to new.txt?
* mv old.txt new.txt
- rm old.txt new.txt
- mkdir new.txt
- cat old.txt new.txt
> mv moves a file, and moving it to a new name in the same place renames it.
? You want to delete all .log files. What should you run first?
- rm -rf .
- clear
* ls *.log
- mkdir logs
> It shows exactly which files match, so there are no surprises when you delete them.

=== command-line-shortcuts
title: Command Line Shortcuts
card: Terminal Shortcuts
line: Small tricks that make the terminal feel fast.
minutes: 6
tags: command-line
needs: basic-commands
used: Stopping a program that won't end | Repeating yesterday's long command | Fixing a typo without typing the line again
--- simple
Four keys will save you the most time:

| Key | What it does |
|---|---|
| **Up arrow** | Brings back your last command |
| **Tab** | Finishes a name for you |
| **Ctrl + C** | Stops the running command |
| **Ctrl + L** | Clears the screen |

The one to remember is **Ctrl + C**. If something is stuck or runs forever, it stops it. Think of it as the emergency brake.

Notice that in the terminal, Ctrl + C usually means **stop**, not copy.
--- understand
**Moving along a line**

| Key | What it does |
|---|---|
| Home or Ctrl + A | Start of the line (Ctrl + A on Mac and Linux) |
| End or Ctrl + E | End of the line (Ctrl + E on Mac and Linux) |
| Ctrl + Left or Right | Jump one word (Windows, most Linux) |
| Ctrl + U | Clear what you typed before the cursor (Mac, Linux) |
| Esc | Clear the line (PowerShell) |

**Searching your history.** Press **Ctrl + R** and type part of an old command. It finds the latest match. Press Ctrl + R again for an older one, and Enter to run it. This works in PowerShell, bash and zsh.

You can also list past commands with `history`.

**Copy and paste**

| System | Copy | Paste |
|---|---|---|
| Windows Terminal | Select text, then Ctrl + C | Ctrl + V |
| Mac | Command + C | Command + V |
| Most Linux terminals | Ctrl + Shift + C | Ctrl + Shift + V |

In Windows Terminal, Ctrl + C copies if text is selected, and stops the program if it isn't.

**How this connects to AI:** training can run for hours. Ctrl + C stops it, but work that wasn't saved is lost, so good training code saves its progress regularly.
--- deep
**Make your own shortcuts.** An **alias** gives a long command a short name. In bash or zsh, add a line to your settings file (`~/.bashrc` or `~/.zshrc`):

```bash
alias gs="git status"
```

In PowerShell, use a function in your profile. Type `notepad $PROFILE` to open it:

```powershell
function gs { git status }
```

Open a new terminal to use it.

**What Ctrl + C really does.** On Mac and Linux it sends a signal called **SIGINT**, which politely asks a program to stop. Python turns it into a `KeyboardInterrupt`, so you can catch it and save your work:

```python
try:
    train()
except KeyboardInterrupt:
    save_checkpoint()
    print("Stopped, progress saved.")
```

A program can ignore that signal. `kill -9` can't be ignored, but the program gets no chance to save, so use it last.

**Closing the window usually stops your program too.** For long jobs on a remote server, use **tmux**. It keeps your session running after you disconnect, and you can return to it later:

```bash
tmux new -s training      # start
# press Ctrl + B, then D to leave it running
tmux attach -t training   # come back
```

**Secrets and history.** Commands you type are often saved to a file on your computer. Avoid typing passwords or keys directly into a command, because they can stay there for months.
--- quiz
? A command is running forever. What should you press?
- Ctrl + S
* Ctrl + C
- Ctrl + P
- Enter
> Ctrl + C asks the running program to stop.
? How do you get your last command back?
- Restart the computer
- Press Delete
- Type it again from memory
* Press the Up arrow
> Keep pressing Up to go further back through your history.
? What does Ctrl + R let you do?
* Search your past commands
- Restart the computer
- Rename a file
- Rotate the screen
> Type part of an old command, and the terminal finds the latest match.
