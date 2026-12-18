=== files-and-folders
title: Files & Folders
line: The simple system that keeps your work findable.
minutes: 7
tags: files
needs: storage-devices
used: Keeping each school subject in its own folder | Sharing one project folder with a teammate | Keeping original data separate from your edited copy
--- simple
A **file** holds one thing: a photo, a song, an essay, a program.

A **folder** holds files, and it can hold other folders too. You may also hear it called a **directory**. They mean the same thing.

Think of a school bag. The bag is a folder. Inside it are notebooks, which are folders for each subject. Each page is a file.

Good names save you time. Compare these:

- `final_new_FINAL2.docx`
- `history-essay-draft-2.docx`

Next month, only one of them will make sense to you.
--- understand
**What you can do with files and folders**

| Action | What happens |
|---|---|
| **Create** | Makes a new one |
| **Copy** | Makes a second one, and the first stays |
| **Move** | Puts it in a new place, and it leaves the old one |
| **Rename** | Changes only the name |
| **Delete** | Usually sends it to the Recycle Bin or Trash first |

**Naming rules that avoid trouble later**

- Use small letters, and hyphens or underscores instead of spaces: `sales-data.csv`.
- Avoid characters like `? * : / \`. Some systems don't allow them.
- Write dates as year-month-day, like `2027-01-15`. They'll sort in the right order by themselves.

**A simple project layout**

```
my-project/
  data/        files you work with
  code/        your programs
  results/     charts and output
  README.md    what this project is
```

**How this connects to AI:** AI projects collect a lot of files. Keep the original data in its own folder and never edit it. If something goes wrong, you can always start again from the original.
--- deep
A file is really two things: its **contents**, and **information about it**, called metadata. Metadata includes the name, size, dates and permissions. The **file system** keeps track of both.

The contents are stored in small blocks that may be spread across the disk. The file system keeps the list of which blocks belong to which file. Some everyday behaviour makes sense once you know this:

- **Moving a huge file within the same drive, such as C:, is usually instant.** Only its address changes. Moving it to a different drive is slow, because the contents must be copied.
- **Deleting often doesn't erase the contents straight away.** The space is marked as free and may be reused later. That's why recovery tools sometimes work, and why you should wipe a disk properly before selling a computer.

Common file systems are **NTFS** on Windows, **APFS** on macOS and **ext4** on many Linux systems. USB drives often use **exFAT**, because all three can read it.

One trap: the older **FAT32** format can't store a single file of 4 GB or more. If a USB drive has plenty of free space but refuses a large video or AI model, check its format.
--- quiz
? What is the difference between copying and moving a file?
- There's no difference
* Copying leaves the original in place, and moving doesn't
- Moving makes two files
- Copying deletes the original
> After a copy you have two files. After a move you still have one, in a new place.
? Which file name is best?
- New Document (7).txt
- stuff.txt
- final final REAL.txt
* maths-notes-2027-01-15.txt
> It says what the file is and when it's from, and the date will sort correctly.
? Why should you never edit your original data file?
* So you can start again if something goes wrong
- Editing makes the file illegal
- Files can only be opened once
- It makes the computer slower
> Work on a copy. The untouched original is your safety net.

=== file-extensions
title: File Extensions
line: The few letters that tell a computer what kind of file it is.
minutes: 7
tags: files
needs: files-and-folders
used: A photo opening in the photo app when you double-click it | Spotting a dangerous email attachment | Saving a spreadsheet as CSV so Python can read it
--- simple
A **file extension** is the ending of a file name, after the last dot. It tells the computer what kind of file it is and which app should open it.

- `holiday.jpg` is a picture.
- `song.mp3` is music.
- `essay.pdf` is a document.
- `game.py` is a Python program.

It's like a label on a jar. The label tells you what should be inside.

Changing the label doesn't change what's in the jar. If you rename `song.mp3` to `song.jpg`, it doesn't become a picture. It just won't open properly.
--- understand
**Endings you'll see in this course**

| Extension | What it is |
|---|---|
| `.txt` | Plain text |
| `.md` | Text with simple formatting (Markdown) |
| `.py` | Python program |
| `.ipynb` | Jupyter notebook |
| `.csv` | Table saved as plain text |
| `.json` | Structured data |
| `.html`, `.css`, `.js` | Parts of a web page |
| `.exe` | Windows program |

**Text or binary?** Files like `.txt`, `.csv` and `.py` are plain text, so you can open them in any text editor. Files like `.jpg` and `.exe` are **binary**. Open one in a text editor and you'll see nonsense.

**Stay safe.** A file named `invoice.pdf.exe` isn't a PDF. The last ending is the real one, so it's a program. Attackers rely on Windows hiding that last part. Don't open programs that arrive in unexpected messages.

**How this connects to AI:** data often comes as CSV or JSON. Knowing the type tells you which tool will read it.
--- deep
An extension is only a naming habit. The real type is in the contents. Many formats begin with fixed bytes called a **signature** or **magic number**:

- PNG images start with a special byte followed by the letters `PNG`.
- PDF files start with `%PDF`.
- ZIP files start with `PK`, after Phil Katz, who created the format.

Modern Office files are a nice example. A `.docx` is really a ZIP file containing several smaller files. Make a copy, rename it to `.zip`, and you can look inside.

This has a practical lesson. If your app lets people upload files, checking only the extension isn't safe, because anyone can rename a file. Check the contents too.

File types matter for AI models as well. Some model files use Python's **pickle** format, often with endings like `.pkl` or `.pt`. Loading a pickle file can run hidden code on your computer. The **safetensors** format was created to avoid this by storing only numbers. When you download models from strangers, prefer `.safetensors`.
--- quiz
? What kind of file is report.py?
- A picture
* A Python program
- A song
- A spreadsheet
> The .py ending is used for Python programs.
? You rename cat.jpg to cat.mp3. What happens to the contents?
- They become a song
- They're deleted
- They become smaller
* Nothing, only the label changed
> The extension is a label. The file still contains picture data, so a music app can't play it.
? An unexpected email has a file called photo.jpg.exe. What is it?
* A program, so don't open it
- A safe photo
- A photo album
- A broken email
> The last ending is the real one. An .exe runs as a program, and this name is trying to trick you.

=== directory-structure
title: Directory Structure
card: Folder Structure
line: How folders nest, and how to write the address of any file.
minutes: 8
tags: files
needs: files-and-folders
used: Telling Python where your data file is | Fixing a "file not found" error | Finding your way around someone else's project
--- simple
Folders sit inside other folders, like a family tree or the branches of a tree. This is the **directory structure**.

Every file has an address called a **path**. It lists the folders you go through to reach the file.

```
C:\Users\Asha\Documents\essay.docx
```

Read it from left to right, like directions: go to drive C, open Users, open Asha, open Documents, and there's the essay.

It's similar to a home address: country, city, street, house.
--- understand
The top of the tree is called the **root**. On Windows each drive has one, such as `C:`. On Linux and macOS there's a single root, written `/`.

A folder inside another is a **child** or subfolder. The folder that contains it is the **parent**.

**Two ways to write a path**

| Type | Starts from | Example |
|---|---|---|
| **Absolute** | The root | `C:\Users\Asha\project\data\sales.csv` |
| **Relative** | Where you are now | `data/sales.csv` |

Some shortcuts:

- `.` means this folder.
- `..` means the parent folder.
- `~` means your home folder.

So `../notes.txt` means "go up one folder, then find notes.txt".

**How this connects to AI:** "File not found" is one of the most common errors for beginners. Usually the file exists, but the program is looking in a different folder. Relative paths start from the folder you're **running** the program in, which may not be the folder the program is saved in.
--- deep
When you share code, relative paths are usually better. `C:\Users\Asha\...` exists only on Asha's computer, while `data/sales.csv` works for anyone who has the project folder.

But relative paths depend on the **current working directory**. You can check it in Python:

```python
from pathlib import Path

print(Path.cwd())                 # where the program is running
print(Path("data/sales.csv").exists())   # can it see the file?
```

A more reliable pattern is to build paths from the location of the script itself:

```python
from pathlib import Path

HERE = Path(__file__).parent
data_file = HERE / "data" / "sales.csv"
```

This works no matter where you run the program from. The `/` here is a feature of `pathlib`. It joins the parts using the right slash for each system, so the same code works on Windows and Linux. Note that `__file__` isn't available inside a Jupyter notebook.

If you build websites later, be careful with `..` in paths. If a visitor can type a file name and your code uses it directly, they could enter `../../secret.txt` and read files they shouldn't. This attack is called **path traversal**.
--- quiz
? What does .. mean in a path?
- Delete this folder
- The root of the drive
* The parent folder, one level up
- A hidden file
> One dot is this folder, and two dots is the folder that contains it.
? Which of these is a relative path?
* data/sales.csv
- C:\Users\Asha\sales.csv
- /home/asha/sales.csv
- D:\sales.csv
> It starts from where you are now. The others start from a root, so they're absolute.
? Your program says "file not found", but you can see the file. What is the most likely reason?
- The file is too small
- The screen is out of date
- The computer needs more RAM
* The program is looking in a different folder
> Check the folder the program is running in, then check the path you wrote.

=== file-compression
title: Compression (ZIP/RAR)
card: ZIP & RAR
line: Pack files smaller, and send a whole folder as one file.
minutes: 7
tags: files
needs: file-extensions
used: Emailing a folder of documents as one file | Downloading a dataset | Sending a photo quickly over a slow connection
--- simple
**Compression** makes files smaller, so they take less space and travel faster.

Think of packing a suitcase. You fold and squeeze the clothes to fit more in. When you arrive, you unpack and everything is still there.

A **ZIP** file does two jobs:

1. It puts many files together in one package.
2. It squeezes them to save space.

To open one, you **extract** it, which means unpacking it. On Windows, right-click the file and choose **Extract All**. On a Mac, double-click it.
--- understand
| Format | Good to know |
|---|---|
| **ZIP** | Works on Windows and macOS without extra software |
| **RAR** | Often a bit smaller, but usually made with a paid program |
| **7z** | Very good compression, made with the free 7-Zip |
| **.tar.gz** | Common on Linux |

For sharing, ZIP is the safe choice, because anyone can open it.

**Two kinds of compression**

- **Lossless:** you get back exactly the same file. ZIP, RAR and PNG work this way.
- **Lossy:** some detail is removed for good to save much more space. JPG photos and MP3 music work this way.

That's why zipping a folder of JPG photos hardly makes it smaller. They're already compressed.

**A common beginner mistake:** Windows lets you look inside a ZIP without extracting it. If you run a program from there, it often can't find its other files. Always extract first.

**How this connects to AI:** datasets usually come as ZIP or `.tar.gz` files. Check that you have room for the extracted size, which can be many times larger.
--- deep
Lossless compression works by removing **repetition**. Suppose a file contains:

```
AAAAAAAABBBB
```

You could write it as `8A4B` and lose nothing. Real methods are cleverer. ZIP usually uses **DEFLATE**, which combines two ideas: replace repeated pieces with a short note saying "same as earlier", and give common symbols shorter codes than rare ones.

This explains what compresses well. Text and CSV files have plenty of repetition, so they can shrink a lot. Random data has none, so it can't shrink at all.

You don't always need to extract a file to use it. The pandas library can read a compressed CSV directly:

```python
import pandas as pd
df = pd.read_csv("sales.csv.gz")
```

**Safety matters here.** An archive can hide harmful programs, so treat one from a stranger like any other unknown file. There are also **zip bombs**: tiny files that expand to an enormous size and fill the disk. If you build an app that accepts ZIP uploads, limit the extracted size as well as the upload size.

There's a nice link to AI too. Compressing well means predicting what comes next, and language models are trained to predict the next piece of text. Researchers often treat the two as closely related problems.
--- quiz
? What does extracting a ZIP file do?
- Deletes it
* Unpacks the files inside
- Makes it smaller again
- Sends it by email
> Extracting puts the original files back into a normal folder.
? Why does zipping JPG photos save so little space?
- Photos can't be put in a ZIP
- ZIP only works on text
* JPG files are already compressed
- Photos have no data
> Most of the repetition was already removed when the JPG was made.
? Which format throws away some detail to save space?
* MP3
- ZIP
- RAR
- PNG
> MP3 is lossy: it drops sounds you're unlikely to notice. The others keep everything.
