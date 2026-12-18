=== reading-files
title: Reading Files
line: Bring the text from a file into your program.
minutes: 7
tags: python, files
needs: strings, for-loop
used: Reading a list of names | Looking for an error in a log file | Loading text to train an AI model
--- simple
Variables disappear when your program ends. Files stay on the disk, and Python can read them.

Suppose you have a file called `notes.txt`:

```python
with open("notes.txt", encoding="utf-8") as file:
    text = file.read()

print(text)
```

- `open` opens the file.
- `read` gives you everything inside it, as one string.
- `with` closes the file for you at the end, even if something goes wrong.

It's like borrowing a library book. You open it, read it and give it back. `with` makes sure you never forget to give it back.
--- understand
**Line by line** is often more useful:

```python
with open("notes.txt", encoding="utf-8") as file:
    for line in file:
        print(line.strip())
```

Each line ends with a hidden `\n`. `strip()` removes it, along with any spaces at both ends, so you don't get empty lines in between. To keep the spaces, use `rstrip("\n")`.

**Three ways to read:**

| Code | Gives you |
|---|---|
| `file.read()` | One long string |
| `for line in file` | One line at a time |
| `file.readlines()` | A list of all lines |

**"No such file or directory"** is the error everyone meets. Python looks in the folder where you **ran** the program, which may not be the folder your code is in. Check:

1. Is the name right? Windows may hide the ending, so `notes.txt` could really be `notes.txt.txt`.
2. Which folder are you in? Print it with `import os` and `print(os.getcwd())`.

**Why `encoding="utf-8"`?** It tells Python how the letters were saved. Without it, Windows may use an older system, and you'll see strange symbols in place of `₹` or Hindi text.

**How this connects to AI:** language models learn from huge amounts of text in files. Your own projects will often start with the same step: open, read, clean.
--- deep
**Big files.** `read()` loads everything into memory, so a 20 GB file can freeze your computer. A loop over the file keeps only a small part in memory, whatever its size:

```python
longest = 0
with open("notes.txt", encoding="utf-8") as file:
    for line in file:
        longest = max(longest, len(line.rstrip("\n")))
print(longest)
```

**You can read a file only once per opening.** Python remembers its place. After `read()` reaches the end, a second `read()` gives an empty string. Use `file.seek(0)` to go back to the start.

**pathlib makes paths easier:**

```python
from pathlib import Path

path = Path("notes.txt")
if path.exists():
    print(len(path.read_text(encoding="utf-8")))
```

To find a file next to your script, wherever it's run from, use `Path(__file__).parent / "notes.txt"`. Joining with `/` works on Windows, Mac and Linux.

**When the encoding is wrong,** you get a `UnicodeDecodeError` or garbled text. Files saved by Excel on Windows often begin with a hidden mark. Use `encoding="utf-8-sig"` to remove it. Don't reach for `errors="ignore"` first, because it silently throws characters away.

**Binary files,** such as images, aren't text. Open them with `"rb"` to get raw bytes.

**Never open a pickle or model file from someone you don't trust.** Python's `pickle` format can run hidden code as it loads. Older PyTorch model files use it as well. Prefer the `safetensors` format for models from the internet.
--- quiz
? Why use with when you open a file?
- It makes the file smaller
* It closes the file for you
- It makes the text larger
- Python requires it
> The file is closed even if an error happens inside the block.
? What does file.read() give you?
- A list of words
- The number of lines
* The whole file as one string
- The file's name
> To go line by line, loop over the file instead.
? Python says "No such file or directory", but the file exists. What is the likely reason?
* You ran the program from a different folder
- The file is too small
- The file contains numbers
- Python can't read text
> Python looks in the current folder. Print os.getcwd() to see which one that is.

=== writing-files
title: Writing Files
line: Save your results so they're still there tomorrow.
minutes: 6
tags: python, files
needs: reading-files
used: Saving a report | Keeping a game's high score | Storing the answers from an AI model
--- simple
To write a file, open it with `"w"`:

```python
with open("shopping.txt", "w", encoding="utf-8") as file:
    file.write("Milk\n")
    file.write("Bread\n")
```

If the file doesn't exist, Python creates it. The `\n` starts a new line, because `write` doesn't add one for you.

**Be careful:** if the file already exists, `"w"` **erases** it first. There's no warning, and it doesn't go to the recycle bin.

It's like wiping a whiteboard clean before you write. If you want to keep what's there, use the next lesson: appending.
--- understand
**The modes:**

| Mode | What it does |
|---|---|
| `"r"` | Read (the normal one) |
| `"w"` | Write, erasing what was there |
| `"a"` | Add to the end |
| `"x"` | Create, but stop if the file already exists |

**Only text can be written.** Numbers need converting:

```python
score = 42
with open("score.txt", "w", encoding="utf-8") as file:
    file.write(f"{score}\n")
```

Writing `file.write(score)` gives a `TypeError`.

**Writing a list:**

```python
names = ["Asha", "Ravi", "Meera"]
with open("names.txt", "w", encoding="utf-8") as file:
    for name in names:
        file.write(name + "\n")
```

**`print` can write to a file too,** and it adds the new line for you:

```python
with open("log.txt", "w", encoding="utf-8") as file:
    print("Total:", 250, file=file)
```

**Protect important files.** Use `"x"` when a file must not be replaced. You'll get a `FileExistsError` instead of losing data.

**How this connects to AI:** training can take hours, so people save the model and its results to files along the way. These saved points are called **checkpoints**. If the power goes out, you continue from the last one.
--- deep
**Text may not be on the disk yet.** Python collects writes in memory and sends them in groups. Closing the file, which `with` does for you, sends the rest. If you forget to close it and the program crashes, the end of your file may be missing.

**Safe replacement.** If your program stops halfway through writing, you can be left with half a file and no old version. Write to a temporary file, then swap it in:

```python
import os

with open("settings.tmp", "w", encoding="utf-8") as file:
    file.write("volume=7\n")
os.replace("settings.tmp", "settings.txt")
```

When both are on the same disk, other programs normally see either the old file or the new one, not a half-written mix. Use this for checkpoints and settings.

**Creating the folder first:**

```python
from pathlib import Path

folder = Path("results") / "run1"
folder.mkdir(parents=True, exist_ok=True)
(folder / "notes.txt").write_text("first try\n", encoding="utf-8")
print((folder / "notes.txt").read_text(encoding="utf-8").strip())  # first try
```

`open` creates files but not folders.

**Useful names.** Put the date or the settings in the name, such as `2027-01-15_rate0.01.txt`. This order makes the files sort by date. Avoid `:` and `?`, because Windows doesn't allow them.

**Never build a path from what a stranger typed.** A name such as `../../config.txt` can climb out of your folder. Keep only the last part with `Path(name).name`, or make up the file name yourself. The same applies to names that come from an AI model.
--- quiz
? What does "w" do to a file that already exists?
* Erases it and starts again
- Adds to the end
- Asks first
- Makes a copy
> Use "a" to add to the end, or "x" to avoid replacing a file.
? Why add \n when you use file.write?
- It saves the file
- It closes the file
- It makes the text bold
* write doesn't start a new line by itself
> Without it, everything ends up on one line.
? Why does file.write(42) fail?
- 42 is too small
* write accepts only text
- The file is closed
- Numbers can't be saved
> Convert it first with str(42) or an f-string.

=== appending-files
title: Appending Files
line: Add to a file without losing what's already there.
minutes: 5
tags: python, files
needs: writing-files
used: A diary that grows each day | A log of what a program did | Recording the score of every game
--- simple
To add to the end of a file, open it with `"a"`, for **append**:

```python
with open("diary.txt", "a", encoding="utf-8") as file:
    file.write("Today I learned about files.\n")
```

Run it twice, and the line appears twice. The old text stays.

If the file doesn't exist, Python creates it.

Compare the two:

- `"w"` is a new sheet of paper every time.
- `"a"` is writing on the next line of the same notebook.
--- understand
**A simple log.** Programs often note what they did and when:

```python
from datetime import datetime

def log(message):
    time = datetime.now().strftime("%Y-%m-%d %H:%M")
    with open("app.log", "a", encoding="utf-8") as file:
        file.write(f"{time} {message}\n")

log("Program started")
log("Loaded 120 rows")
```

When something goes wrong at night, the log tells you what happened.

**A missing new line** is the usual mistake. If you leave out `\n`, the next text continues on the same line:

```
GameoverGameover
```

**Append can't change old lines.** It only adds at the end. To change something in the middle, read the file, change the text in your program and write it all back.

**Opening once or many times?** Inside a fast loop, open the file once and write many times:

```python
with open("numbers.txt", "a", encoding="utf-8") as file:
    for n in range(3):
        file.write(f"{n}\n")
```

**How this connects to AI:** during training, people append the result of each round to a file. Later, they draw a graph of it to see whether the model was still improving.
--- deep
**JSON Lines** is a format made for appending. Each line is one complete JSON object:

```python
import json

with open("results.jsonl", "a", encoding="utf-8") as file:
    for epoch, loss in [(1, 0.9), (2, 0.7)]:
        file.write(json.dumps({"epoch": epoch, "loss": loss}) + "\n")
```

In a normal JSON file, adding one item means rewriting the whole file, because of the closing bracket. With JSON Lines, you simply add a line. If a crash cuts the last line short, the others are still good. It's widely used for AI training data and for logs of model replies.

**Use the logging module for real programs.** It handles times, levels and files for you:

```
import logging
logging.basicConfig(filename="app.log", level=logging.INFO,
                    format="%(asctime)s %(levelname)s %(message)s")
logging.info("Loaded 120 rows")
logging.error("File missing")
```

Levels let you hide small details and keep the important messages.

**Logs keep growing.** A busy server can fill a disk. `RotatingFileHandler` starts a new file at a chosen size and deletes the oldest.

**Two programs, one file.** If several processes append at the same time, their lines can get mixed. Give each its own file, or use a database.

**Don't log secrets.** Passwords, API keys and private messages often end up in logs by accident. Logs get copied, emailed and kept for years. This is a common problem in AI apps, where people log every prompt. Decide what you really need, and leave the rest out.
--- quiz
? Which mode adds to the end of a file?
- "w"
- "r"
* "a"
- "x"
> a stands for append. w would erase the old text.
? You append to a file that doesn't exist. What happens?
* Python creates it
- You get an error
- Nothing is saved
- Python asks for a name
> Both a and w create the file if it's missing.
? Every new log entry appears on the same line. What did you forget?
- To close the program
- The file's name
- The "a" mode
* The \n at the end of each entry
> write never adds a new line by itself.

=== csv-files
title: CSV Files
line: Tables saved as simple text.
minutes: 7
tags: python, files, data
needs: writing-files, dictionaries
used: Opening a spreadsheet in Python | A list of customers | Data for your first machine learning project
--- simple
A **CSV** file is a table stored as text. CSV means **comma-separated values**:

```
name,age,city
Asha,15,Pune
Ravi,16,Delhi
```

Each line is a row, and commas separate the columns. Excel and Google Sheets can open and save CSV files.

Python has a tool for reading them:

```python
import csv

with open("students.csv", newline="", encoding="utf-8") as file:
    for row in csv.DictReader(file):
        print(row["name"], row["city"])
```

`DictReader` uses the first line as names, so each row becomes a dictionary.
--- understand
**Writing a CSV file:**

```python
import csv

students = [
    {"name": "Asha", "age": 15},
    {"name": "Ravi", "age": 16},
]

with open("class.csv", "w", newline="", encoding="utf-8") as file:
    writer = csv.DictWriter(file, fieldnames=["name", "age"])
    writer.writeheader()
    writer.writerows(students)
```

Always write `newline=""` with CSV files. Without it, Windows may put an empty line between rows.

**Everything you read is text.** Convert numbers before doing maths:

```python
import csv

with open("class.csv", newline="", encoding="utf-8") as file:
    ages = [int(row["age"]) for row in csv.DictReader(file)]
print(sum(ages) / len(ages))  # 15.5
```

**Why not use `line.split(",")`?** Because a value can contain a comma:

```
name,address
Asha,"12 Park Road, Pune"
```

`split` would cut the address in two. The `csv` module understands the quotes.

**For bigger jobs, use pandas.** One line reads a whole table and works out which columns are numbers: `pd.read_csv("students.csv")`. You'll learn it in a later module.

**How this connects to AI:** many datasets for beginners come as CSV files. Each row is an example, and one column is usually the answer you want the model to predict.
--- deep
**CSV has no strict rules.** That causes real problems:

| Problem | What to do |
|---|---|
| Semicolons instead of commas, common in parts of Europe | `delimiter=";"` |
| Strange symbols before the first column name | `encoding="utf-8-sig"` |
| Missing values written as `""`, `NA` or `-` | Choose one rule when loading |
| Dates such as 03/04/2027 | Find out whether the day or the month comes first |

**Excel can change your data.** When you open a CSV, it may turn `007` into 7 and long ID numbers into `1.23E+15`. Then saving makes the damage permanent. Keep the original file untouched, and work on a copy. In pandas, read such columns as text: `pd.read_csv(path, dtype={"id": str})`.

**Check before you trust:**

```python
import csv

with open("class.csv", newline="", encoding="utf-8") as file:
    rows = list(csv.DictReader(file))

print(len(rows))        # 2
print(rows[0].keys())   # dict_keys(['name', 'age'])
bad = [r for r in rows if not r["age"].isdecimal()]
print(len(bad))         # 0
```

Five minutes here can save you days with a model trained on broken rows.

**When CSV isn't enough.** It's slow for large tables and forgets the types. **Parquet** stores data by column, keeps the types and is much smaller. Many large AI datasets use it.

**Formula injection.** If a cell begins with `=`, `+`, `-` or `@`, a spreadsheet may run it as a formula. If your app exports text that users typed, treat these cells carefully, for example by putting a `'` in front.
--- quiz
? What separates the columns in a normal CSV file?
- Spaces
- Full stops
* Commas
- New lines
> CSV means comma-separated values. New lines separate the rows.
? You read an age from a CSV file with the csv module. What type is it?
* Text
- A whole number
- A decimal number
- True or False
> Everything comes in as text, so use int() before doing maths.
? Why is line.split(",") risky for CSV files?
- It's too slow
* A value in quotes may contain a comma
- split doesn't work on text
- CSV files have no lines
> The csv module knows how to handle quotes correctly.

=== json-basics
title: JSON Basics
line: The format that programs use to talk to each other.
minutes: 7
tags: python, files, data
needs: dictionaries, reading-files
used: Saving the settings of an app | Getting the weather from a web service | Sending messages to an AI model
--- simple
**JSON** is a way to write data as text. It looks very much like Python dictionaries and lists:

```
{
  "name": "Asha",
  "age": 15,
  "hobbies": ["chess", "music"]
}
```

Programs in different languages can all read it. It's like a common language that everyone at a meeting can speak.

Python can turn JSON into a dictionary and back:

```python
import json

text = '{"name": "Asha", "age": 15}'
person = json.loads(text)
print(person["name"])  # Asha

print(json.dumps(person))  # {"name": "Asha", "age": 15}
```
--- understand
**Four functions to know.** The ones with an **s** work with **strings**:

| Function | Does |
|---|---|
| `json.loads(text)` | Text to Python |
| `json.dumps(data)` | Python to text |
| `json.load(file)` | File to Python |
| `json.dump(data, file)` | Python to file |

**Saving and loading settings:**

```python
import json

settings = {"volume": 7, "dark_mode": True}

with open("settings.json", "w", encoding="utf-8") as file:
    json.dump(settings, file, indent=2)

with open("settings.json", encoding="utf-8") as file:
    print(json.load(file))  # {'volume': 7, 'dark_mode': True}
```

`indent=2` makes the file easy for people to read.

**JSON isn't quite Python:**

| JSON | Python |
|---|---|
| `true`, `false` | `True`, `False` |
| `null` | `None` |
| Double quotes only | Either kind |
| No comma after the last item | A comma is allowed |

Broken JSON gives a `JSONDecodeError`, which tells you the line and column.

**How this connects to AI:** when your program talks to an AI model over the internet, both the question and the answer travel as JSON.
--- deep
**Some things change on the way.** JSON has fewer types than Python:

```python
import json

data = {1: "one", "point": (2, 3)}
back = json.loads(json.dumps(data))
print(back)  # {'1': 'one', 'point': [2, 3]}
```

Number keys became text, and the tuple became a list. Dates and sets cause a `TypeError`. A simple answer is to turn dates into text with `.isoformat()`.

**Languages other than English:**

```python
import json
print(json.dumps({"city": "पुणे"}))                      # {"city": "पुणे"}
print(json.dumps({"city": "पुणे"}, ensure_ascii=False))  # {"city": "पुणे"}
```

Both are correct, but the second is readable.

**Nested data from the web** may have missing parts. Reach for it step by step:

```python
reply = {"user": {"name": "Asha"}}
city = reply.get("user", {}).get("address", {}).get("city", "unknown")
print(city)  # unknown
```

**JSON from a language model** needs care. The model may add a sentence before it, forget a bracket or use a wrong type. In order of preference:

1. Use the service's structured output feature, if it has one. It makes the reply follow a schema you give.
2. Check the result with a library such as Pydantic. Correct shape doesn't mean correct facts.
3. If it fails, try again and include the error message.

**Never use `eval` to read JSON.** It runs whatever code is in the text. `json.loads` only reads data.
--- quiz
? Which function turns JSON text into Python data?
- json.dumps
* json.loads
- json.text
- json.open
> The s stands for string: load from a string.
? How does JSON write Python's None?
- None
- 0
- empty
* null
> In the same way, True becomes true and False becomes false.
? Why do so many programs use JSON?
* Almost every language can read and write it
- It's secret
- It works only in Python
- It's the smallest format possible
> That makes it a good way for different programs to share data.
