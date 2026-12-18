=== what-is-an-operating-system
title: What is an Operating System?
card: What is an OS?
line: The manager that lets your apps and your hardware work together.
minutes: 8
tags: operating-systems
needs: hardware-vs-software
used: Switching between music and a browser without either stopping | Asking permission before an app uses your camera | Plugging in a USB drive and seeing your files
--- simple
An **operating system**, or **OS**, is the main software that runs a computer. Windows, macOS, Linux, Android and iOS are all operating systems.

Think of a hotel manager. Guests don't go into the kitchen or fix the lights themselves. They ask, and the manager arranges it. Apps are the guests. When an app wants to save a file or play a sound, it asks the OS.

The OS also gives you the things you see every day: the home screen, windows, folders and settings.

Without an OS, every app would need to know how to control every kind of screen, disk and keyboard on its own.
--- understand
The OS has five main jobs:

| Job | What it does | When you notice it |
|---|---|---|
| **Running programs** | Shares the CPU between apps | Music plays while you type |
| **Managing memory** | Gives each app its own space | One app crashes, the others survive |
| **Managing files** | Organises data into files and folders | You find yesterday's document |
| **Managing devices** | Talks to hardware through drivers | A new mouse just works |
| **Security** | Controls who can do what | Passwords and permission pop-ups |

A running program is called a **process**. On Windows you can see them all in Task Manager, and on a Mac in Activity Monitor.

You can use the OS in two ways:

- a **graphical interface (GUI)**, with windows and icons
- a **command line (CLI)**, by typing commands

**How this connects to AI:** your AI tools run on top of an OS, and the install steps often differ between systems. Knowing your OS saves you a lot of time when you set things up.
--- deep
The core of an OS is the **kernel**. It runs with full access to the hardware. Ordinary apps run in a restricted mode called **user space**, and must ask the kernel for anything sensitive. Such a request is a **system call**.

This separation is why a broken app normally can't take down the whole computer. It's also why a faulty driver can, since many drivers run inside the kernel.

How can dozens of programs run on 8 cores? The **scheduler** gives each one a tiny slice of time, often a few thousandths of a second, then switches to the next. It's so quick that everything seems to run together.

Each process also gets **virtual memory**. It believes it has a private block of memory, and the OS maps that to real RAM behind the scenes. One process can't read another's memory by accident.

These ideas return later in the course:

- **Containers**, such as Docker, package an app with everything it needs but share the host's kernel. That makes them lighter than a full virtual machine.
- Python's **multiprocessing** starts several processes so that heavy work can use more than one core.
--- quiz
? Which of these is an operating system?
- Google Chrome
- Microsoft Word
* Android
- Instagram
> Android runs the whole device and manages its hardware. The others are apps that run on top of an operating system.
? An app wants to save a photo. What normally happens?
* The app asks the OS, and the OS writes it to storage
- The app writes to the disk chip by itself
- The screen saves it
- The keyboard saves it
> Apps go through the operating system to use the hardware.
? One app freezes, but your music keeps playing. Why?
- Music doesn't use the computer
- The music is in ROM
- Both apps are the same process
* The OS runs each app separately and keeps giving the others their turn
> Apps are kept apart and share the CPU, so a problem in one normally doesn't stop the others.

=== types-of-operating-systems
title: Types of Operating Systems
card: Types of OS
line: Different systems for laptops, phones, servers and machines.
minutes: 8
tags: operating-systems
needs: what-is-an-operating-system
used: Windows on an office computer | Android on a phone and a TV | Linux on the server behind a website
--- simple
Different devices need different operating systems.

- **Computers:** Windows, macOS and Linux.
- **Phones and tablets:** Android and iOS.
- **Servers:** mostly Linux, and some Windows.
- **Small devices:** simple systems inside things like cars, TVs and medical machines.

Think of clothes. You wouldn't wear a raincoat to bed or pyjamas in the rain. A phone needs a system that saves battery and works by touch. A server needs one that runs for months without stopping.
--- understand
**The main systems you'll meet**

| OS | Found on | Known for |
|---|---|---|
| **Windows** | Most office and home PCs | Wide choice of software and games |
| **macOS** | Apple computers | Works closely with Apple devices |
| **Linux** | Servers, developers' machines | Free, open and very flexible |
| **Android** | Many phone brands | Open to many makers |
| **iOS** | iPhones | Tight control and long support |

**Open source or not?** The code of Linux is public, so anyone can read it and improve it. The code of Windows is private. macOS is a mix: some lower parts are public, and the rest is private.

Textbooks also group systems by how they work:

- **Batch:** runs a queue of jobs one after another.
- **Multitasking:** runs many programs at once, like your laptop.
- **Multi-user:** lets many people use one computer, like a server.
- **Real-time:** must react within a fixed time, like a car's airbag.

**How this connects to AI:** you can learn AI on Windows, macOS or Linux. Most AI servers run Linux, so a little Linux knowledge helps a lot later.
--- deep
Most systems today belong to one of two families.

- **Unix-like:** Linux, macOS, iOS and Android share ideas from Unix, created around 1970 at Bell Labs. They have one folder tree starting at `/`, small tools that work together, and similar commands.
- **Windows NT:** modern Windows has its own design, with drive letters such as `C:` and different system tools.

This is why a command from a Linux tutorial often works on a Mac but fails in Windows. Microsoft's answer is **WSL**, the Windows Subsystem for Linux. It runs a real Linux environment inside Windows, and many developers use it.

**Real-time** systems are worth understanding properly. Real-time doesn't mean fast. It means **predictable**. An airbag controller must respond before its deadline every time. A normal laptop might usually be quicker, but it makes no promise.

This matters for AI in robots and cars. The AI model that recognises a pedestrian can take a variable amount of time. Engineers often pair it with a simpler real-time controller that can always brake in time, even if the model is slow.
--- quiz
? Which system runs most web servers?
- iOS
* Linux
- Android
- macOS
> Linux is free, stable and flexible, so it's the usual choice for servers.
? What does "open source" mean?
- The program only works online
- The program is always free of bugs
* Anyone can read the program's code
- The program has no owner
> Open source means the code is public. It can still have owners, rules and bugs.
? A car's airbag needs which kind of system?
* Real-time
- Batch
- One with a large screen
- One with many games
> It must react within a fixed time, every time. That's what real-time means.

=== windows-basics
title: Windows Basics
line: Find your way around, and learn the shortcuts developers use most.
minutes: 8
tags: operating-systems
needs: types-of-operating-systems
used: Finding a lost download | Closing a frozen program | Copying a file's full path into your code
--- simple
Windows is the most common system on PCs. Here are the parts you'll use most:

- **Desktop:** the main screen.
- **Taskbar:** the bar at the bottom with your open apps.
- **Start menu:** press the Windows key, then type the name of any app to find it.
- **File Explorer:** shows your files and folders. Press **Windows + E** to open it.
- **Settings:** change how the computer works. Press **Windows + I**.

The most useful habit is this: press the Windows key and start typing. It's usually faster than looking for an icon.
--- understand
**Shortcuts worth learning**

| Keys | What they do |
|---|---|
| Ctrl + C, Ctrl + V | Copy, paste |
| Ctrl + Z | Undo |
| Ctrl + S | Save |
| Alt + Tab | Switch between open apps |
| Windows + V | Show things you copied earlier (turn it on the first time) |
| Windows + Shift + S | Take a screenshot of part of the screen |
| Ctrl + Shift + Esc | Open Task Manager |

**Where your files live.** Your personal folders are in `C:\Users\YourName`. Inside are Desktop, Documents and Downloads. A full address like this is called a **path**.

**Show file extensions.** Windows hides the ending of file names, such as `.txt` or `.py`. Developers need to see them. In File Explorer on Windows 11, choose **View > Show > File name extensions**.

**A program is frozen?** Open Task Manager, select it and choose **End task**. You'll lose any unsaved work in that program.

**How this connects to AI:** you'll often give Python the path of a data file. Right-click a file and choose **Copy as path** to get it without typing.
--- deep
Three Windows details cause trouble for new programmers.

**1. Backslashes in paths.** Windows writes paths with `\`, but in Python a backslash inside quotes can start a special code. `"C:\new\table.csv"` breaks, because `\n` means new line and `\t` means tab. Any of these work:

```python
path = r"C:\new\table.csv"     # r means "take this literally"
path = "C:/new/table.csv"      # forward slashes work too
```

**2. The PATH variable.** When you type `python` in a terminal, Windows looks through a list of folders to find that program. The list is called **PATH**. If you see "python is not recognized", the program may be installed but its folder isn't on the list.

**3. Administrator rights.** Some changes affect the whole computer, so Windows asks for permission first. This is **User Account Control**. Don't run everything as administrator to avoid the question. If you run a harmful script with those rights, it can damage the whole system.

It also helps to know that Windows normally treats `Data.csv` and `data.csv` as the same file, while Linux treats them as two. Code that works on your laptop can fail on a Linux server for this reason alone. Using lower-case file names everywhere avoids it.
--- quiz
? What is usually the fastest way to open an app on Windows?
- Restart the computer
- Look through every folder
* Press the Windows key and type its name
- Open Task Manager
> Start searches as you type, so you rarely need to hunt for icons.
? A program is frozen. Which tool helps you close it?
- File Explorer
* Task Manager
- The clipboard
- Settings > Wallpaper
> Press Ctrl + Shift + Esc, select the program and choose End task.
? Why should a developer turn on file name extensions?
- It makes files smaller
- It makes the computer faster
- It protects files from viruses
* To see what type of file each one really is
> With endings visible, you can tell notes.txt from notes.py straight away.

=== linux-basics
title: Linux Basics
line: The free system that quietly runs much of the internet.
minutes: 9
tags: operating-systems
needs: types-of-operating-systems
used: The servers behind most websites | Android phones, which use the Linux kernel | Cloud machines rented to train AI models
--- simple
**Linux** is a free operating system that anyone can use, study and change.

It comes in many versions called **distributions**, or distros. They share the same core but look and feel different. Think of ice cream: the base is the same, and the flavours vary. **Ubuntu** is a popular flavour for beginners.

You may have used Linux today without knowing. Most websites run on Linux servers, and Android phones are built on its core.

You don't need to replace Windows to learn it. You can try Linux safely inside Windows, or on a rented cloud computer.
--- understand
**A few ideas explain most of Linux**

- **One folder tree.** Everything starts at `/`, called the root. There are no drive letters. Your own files are in `/home/yourname`, often shortened to `~`.
- **Package managers.** Instead of downloading installers from websites, you type a command, and Linux fetches the software from a trusted list.
- **The terminal.** Linux has windows and icons too, but servers usually don't. You control them by typing.
- **Capital letters matter.** `Report.txt` and `report.txt` are two different files.

On Ubuntu, installing Git looks like this:

```bash
sudo apt update
sudo apt install git
```

`sudo` means "do this as the administrator". Use it only when you understand the command, because Linux will trust you and do it.

**How this connects to AI:** most cloud GPU machines and AI servers run Linux. When you put an AI app online, it will very likely run there.
--- deep
Strictly speaking, **Linux is the kernel**, first released by Linus Torvalds in 1991. A distribution adds everything else: tools, a package manager and often a desktop. Every one of the 500 fastest listed supercomputers has run Linux since 2017.

**Permissions** are the part beginners get stuck on. Each file has three sets of rights: for its **owner**, its **group** and **everyone else**. Each set can allow reading (r), writing (w) and executing (x).

```
-rwxr-xr--  1 asha team  512 Jan 10 run.sh
```

Here the owner can do everything, the group can read and run it, and others can only read it. "Permission denied" when you run your own script often just means it isn't marked as executable. This fixes it:

```bash
chmod +x run.sh
```

Avoid the common advice to use `chmod 777`, which lets everyone do everything. It hides the real problem and opens a security hole.

To try Linux on Windows, use **WSL**. Open PowerShell as administrator, run `wsl --install`, and restart. You get a real Ubuntu terminal next to your normal apps.
--- quiz
? What is a Linux distribution?
* A version of Linux with its own set of tools and look
- A folder for downloads
- A type of computer chip
- A paid upgrade for Windows
> Ubuntu and others share the same core, but each adds its own tools and style.
? On Linux, are Notes.txt and notes.txt the same file?
- Yes, always
- Only on Sundays
* No, capital letters make them different
- Only if they're in the same folder
> Linux treats capital and small letters as different, so both can exist side by side.
? What does sudo do?
- Deletes a file
* Runs a command with administrator rights
- Opens a browser
- Shows your files
> It gives one command full power, so use it only when you understand what the command does.

=== macos-overview
title: macOS Overview
line: Apple's system for Macs, and why many developers like it.
minutes: 7
tags: operating-systems
needs: types-of-operating-systems
used: A designer editing video on a MacBook | Building an iPhone app | Running a small AI model on a laptop with no internet
--- simple
**macOS** is the operating system on Apple computers, such as the MacBook.

The main parts are:

- **Dock:** the row of apps at the bottom.
- **Finder:** shows your files, like File Explorer on Windows.
- **Menu bar:** the strip along the top. It changes with the app you're using.
- **Spotlight:** press **Command + Space** and type to find anything.

If you're moving from Windows, remember one thing: most shortcuts use **Command** instead of Ctrl. Copy is Command + C, and paste is Command + V.

Don't have a Mac? That's fine. You don't need one for this course.
--- understand
**Windows and Mac side by side**

| Task | Windows | macOS |
|---|---|---|
| Copy, paste | Ctrl + C, Ctrl + V | Command + C, Command + V |
| Find an app | Windows key | Command + Space |
| Browse files | File Explorer | Finder |
| Switch apps | Alt + Tab | Command + Tab |
| Close a frozen app | Task Manager | Command + Option + Esc |
| Type commands | PowerShell | Terminal |

On a Mac, closing a window with the red button often leaves the app running. Use **Command + Q** to quit it fully.

Developers often like macOS because it belongs to the Unix family, like Linux. Many commands from Linux tutorials work without changes. Building iPhone apps also normally needs a Mac.

**How this connects to AI:** Macs with Apple's own chips can run many small and medium AI models well. Training large models is still usually done on cloud machines with NVIDIA GPUs.
--- deep
Since 2020, Apple has moved its computers from Intel processors to its own chips, named M1, M2 and so on. Two effects matter to developers.

**A different processor type.** Apple's chips use the **ARM** design, while most Windows PCs use **x86**. Programs are built for one or the other. Macs can translate many older x86 apps using a tool called **Rosetta**, but it's better to choose the "Apple silicon" version when you download something.

**Unified memory.** The CPU and GPU share one pool of memory. On a typical PC, the graphics card has its own separate memory, perhaps 8 GB. A Mac with 32 GB can let the GPU use a large part of that, so it can load models that wouldn't fit on many graphics cards. It's often slower than a strong NVIDIA card, but the model fits.

In PyTorch, you choose where to run the maths:

```python
import torch

if torch.cuda.is_available():
    device = "cuda"   # NVIDIA GPU
elif torch.backends.mps.is_available():
    device = "mps"    # Apple GPU
else:
    device = "cpu"
```

Many developers also install **Homebrew**, a popular package manager for macOS, so they can install tools with commands such as `brew install git`.
--- quiz
? Which key do most Mac shortcuts use instead of Ctrl?
- Shift
- Tab
* Command
- Esc
> Copy is Command + C and paste is Command + V.
? What is Finder?
* The app for browsing files on a Mac
- A web browser
- A lost phone service
- A search engine
> Finder does the job that File Explorer does on Windows.
? Why do many Linux commands also work on a Mac?
- Apple owns Linux
- Macs have no graphical interface
- Macs run Windows inside
* Both belong to the Unix family
> They share ideas and many of the same basic tools, so commands often match.
