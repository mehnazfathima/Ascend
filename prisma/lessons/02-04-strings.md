=== strings
title: Strings
line: How Python works with text.
minutes: 7
tags: python, strings
needs: data-types
used: Names, messages and passwords | Reading a web page | Sending a question to an AI model
--- simple
Text in Python is called a **string**. Think of beads on a string: each letter is one bead, in order.

Put text inside quotes. Single or double, both work:

```python
city = "Mumbai"
food = 'dosa'
```

Join strings with `+`, and count characters with `len`:

```python
print("Hello " + city)  # Hello Mumbai
print(len(city))        # 6
```

Spaces count as characters too, so `len("a b")` is 3.

If your text has an apostrophe, use double quotes:

```python
print("It's raining")  # It's raining
```
--- understand
**Text over several lines** uses three quotes:

```python
message = """Dear Asha,
See you on Friday.
Ravi"""
print(message)
```

**A string can't be changed.** Once it's made, it stays the same. Tools that seem to change it really give you a **new** string:

```python
name = "asha"
name.upper()
print(name)  # asha

name = name.upper()
print(name)  # ASHA
```

The first try did nothing useful, because the new string wasn't stored. This is one of the most common beginner mistakes.

**You can loop through a string:**

```python
vowels = 0
for letter in "education":
    if letter in "aeiou":
        vowels += 1
print(vowels)  # 5
```

**Two strings next to each other** join up without a `+`. If you forget a comma in a list, this can bite you:

```python
print(["red" "blue", "green"])  # ['redblue', 'green']
```

**How this connects to AI:** everything you send to a chat model is a string, and so is its reply. Working well with strings is a core skill for building AI apps.
--- deep
**What Python stores.** A string is a sequence of Unicode characters, so it can hold any language or emoji. To save it or send it, Python must turn it into **bytes**:

```python
text = "नमस्ते"
data = text.encode("utf-8")
print(len(text), len(data))    # 6 18
print(data.decode("utf-8") == text)  # True
```

The same text has 6 code points but takes 18 bytes. Limits given in "characters" and "bytes" aren't the same thing.

**Why can't strings change?** It makes them safe to share and lets them be dictionary keys. The cost is that changing a long text many times makes many copies. Collect pieces in a list, then join them:

```python
words = ["AI", "is", "fun"]
print(" ".join(words))  # AI is fun
```

**Raw strings** switch off the special meaning of backslashes. They're handy for Windows paths and search patterns:

```python
print(r"C:\new\table")  # C:\new\table
```

**Triple quotes in functions.** The usual way to describe a function is a string on its first line, called a **docstring**. Tools and editors show it as help. In AI apps that let a model call your functions, this description often tells the model what each one is for.

**Long prompts** are usually triple-quoted strings. Spaces at the start of lines become part of the text. `textwrap.dedent` removes the spaces that all the lines share.
--- quiz
? What is len("hi there")?
- 7
* 8
- 2
- 9
> The space counts as a character too.
? name = "ravi", then name.upper() on its own line. What is name now?
- RAVI
- Ravi
- An error
* ravi
> Strings never change. Store the result: name = name.upper().
? Which string is written correctly?
* "It's fine"
- 'It's fine'
- It's fine
- "It's fine'
> Use double quotes outside when there's an apostrophe inside.

=== string-indexing
title: String Indexing
line: Pick out one character by its position.
minutes: 6
tags: python, strings
needs: strings
used: Getting the first letter of a name | Checking the last digit of a number | Making initials for a profile picture
--- simple
Every character in a string has a position number, called its **index**. Counting starts at **0**.

```
 P   y   t   h   o   n
 0   1   2   3   4   5
```

Put the number in square brackets:

```python
word = "Python"
print(word[0])  # P
print(word[3])  # h
```

Think of the index as the number of steps from the start. The first letter is 0 steps away.

You can also count from the end, starting with -1:

```python
print(word[-1])  # n
```
--- understand
**Both directions:**

```
  P    y    t    h    o    n
  0    1    2    3    4    5
 -6   -5   -4   -3   -2   -1
```

`word[-1]` is the best way to get the last character, because you don't need to know the length.

**Going too far** gives an error:

```
word = "Python"
word[6]
IndexError: string index out of range
```

There are 6 letters, but the last index is 5. Being wrong by one like this is so common that it has a name: an **off-by-one error**.

**An empty string has no first letter,** so `""[0]` is an error too. Check first when the text comes from a user:

```python
name = ""
if name:
    print(name[0])
else:
    print("No name given")  # No name given
```

**You can't change one letter this way.** `word[0] = "J"` gives a `TypeError`. Build a new string:

```python
word = "Python"
print("J" + word[1:])  # Jython
```

The next lesson explains `word[1:]`.

**Making initials:**

```python
first, last = "Asha", "Rao"
print(first[0] + last[0])  # AR
```

**How this connects to AI:** lists, NumPy arrays and tensors all use the same square brackets and start at 0. Learn it once, and use it everywhere.
--- deep
**Why start at 0?** An index is a distance from the beginning. In languages such as C, the computer finds an item by taking the start address and adding the index. Python kept the same habit, and it fits well with `range` and slicing.

**Finding a position.** There are two ways, and they fail differently:

```python
text = "banana"
print(text.find("n"))   # 2
print(text.find("z"))   # -1
```

`text.index("z")` raises a `ValueError` instead. Take care with `find`: the -1 it returns is also a valid index, so `text[text.find("z")]` quietly gives you the **last** letter. Check for -1 first.

**One index isn't always one visible character:**

```python
print(len("é"), len("e\u0301"))  # 1 2
```

Both look like é on the screen, but the second is an e plus a separate accent. Hindi vowel signs and many emoji work in a similar way. So `name[0]` may cut a visible letter into pieces. For most apps it's fine, but it can break initials in some languages.

**Positions in language models.** A model sees tokens rather than characters. That's one reason a model may have trouble when asked for the third letter of a word: it receives whole chunks and doesn't directly see the letters. Python does this kind of job perfectly, so it's better to let the model call a small piece of code.
--- quiz
? word = "cat". What is word[1]?
- c
* a
- t
- An error
> Counting starts at 0, so index 1 is the second letter.
? How do you get the last character of any string?
- word[last]
- word[0]
* word[-1]
- word[len(word)]
> Negative numbers count from the end. word[len(word)] goes one too far.
? word = "hello". What does word[5] give?
* An IndexError
- o
- h
- An empty string
> The indexes are 0 to 4, so 5 is out of range.

=== slicing
title: Slicing
line: Cut out part of a string.
minutes: 7
tags: python, strings
needs: string-indexing
used: Getting the area code from a phone number | Showing the first 100 letters of an article | Taking the year from a date
--- simple
Indexing gives you one character. **Slicing** gives you a piece.

```python
word = "Python"
print(word[0:2])  # Py
print(word[2:6])  # thon
```

Write `[start:stop]`. The start is included, but the **stop isn't**. It's the same rule as `range`.

Imagine cutting a cake between the letters. `[0:2]` cuts at the very start and again after two letters.

You can leave out a number:

```python
print(word[:3])  # Pyt
print(word[3:])  # hon
```

Nothing before the colon means "from the start". Nothing after it means "to the end".
--- understand
**Negative numbers work here too:**

```python
filename = "holiday.jpg"
print(filename[-3:])  # jpg
print(filename[:-4])  # holiday
```

`[-3:]` means "the last three". `[:-4]` means "everything except the last four".

**Taking a date apart:**

```python
date = "2027-01-15"
year = date[:4]
month = date[5:7]
day = date[8:]
print(day, month, year)  # 15 01 2027
```

**Slicing never complains.** If you go past the end, you get what's there:

```python
print("cat"[0:100])  # cat
print("cat"[5:8] == "")  # True
```

This is different from indexing, which gives an error. It's convenient, but it can hide mistakes.

**A third number is the step:**

```python
print("abcdef"[::2])   # ace
print("abcdef"[::-1])  # fedcba
```

`[::-1]` is the well-known way to reverse a string.

**Is it a palindrome?**

```python
word = "level"
print(word == word[::-1])  # True
```

**How this connects to AI:** data is split into a training part and a test part with slices: `train = data[:800]` and `test = data[800:]`.
--- deep
**Slices fit together.** For any number `n`, `s[:n] + s[n:]` gives back the whole string. This is the benefit of leaving out the stop.

**The length of a slice** is `stop - start`, as long as both are inside the string.

**Slicing at zero from the end** is a hidden trap:

```python
text = "abcdef"
n = 0
print(text[-n:])  # abcdef
```

You'd expect "the last 0 letters" to be empty. But `-0` is just `0`, so you get everything. If `n` can be zero, use `text[len(text) - n:]`.

**Copy or view?** Slicing a string or a list makes a new one. Slicing a **NumPy array** doesn't. It gives a window onto the same data, so changing the slice changes the original. PyTorch works the same way. This surprises many people who come from plain lists.

**Splitting long text into overlapping pieces** is a key step in RAG:

```python
text = "abcdefghij"
size, overlap = 4, 1
chunks = [text[i:i + size] for i in range(0, len(text), size - overlap)]
print(chunks)  # ['abcd', 'defg', 'ghij', 'j']
```

The overlap means a sentence that falls on a cut still appears whole in at least one piece, if it's short enough. Notice the tiny last piece. Real code usually drops or merges it, and cuts at sentence ends rather than in the middle of words.

**Don't slice structured text** if a proper tool exists. For real dates use `datetime`, and for file names use `pathlib`. `filename[-3:]` fails for `.jpeg`, but `Path(filename).suffix` doesn't.
--- quiz
? What is "computer"[0:4]?
* comp
- compu
- c
- omp
> Positions 0, 1, 2 and 3 are included, and 4 isn't.
? What does text[:5] mean?
- Everything except the first 5
- Only the fifth character
- The last 5 characters
* The first 5 characters
> Nothing before the colon means "start at the beginning".
? What does "abc"[::-1] give?
- abc
- c
* cba
- An error
> A step of -1 walks backwards through the string.

=== string-methods
title: String Methods
line: Ready-made tools for cleaning and changing text.
minutes: 7
tags: python, strings
needs: strings
used: Cleaning what a user typed | Splitting a sentence into words | Replacing a word in a long document
--- simple
A **method** is a tool that belongs to a value. You write the value, a dot, and the tool's name:

```python
name = "  asha rao "

print(name.strip())          # asha rao
print(name.strip().title())  # Asha Rao
print("hello".upper())       # HELLO
print("I like tea".replace("tea", "coffee"))  # I like coffee
```

It's like a pocket knife. The string is the knife, and each method is one of its tools.

Remember that strings never change. These tools give you a **new** string, so store it if you want to keep it.
--- understand
**The ones you'll use most:**

| Method | What it does |
|---|---|
| `.lower()`, `.upper()` | Changes the case |
| `.strip()` | Removes spaces from both ends |
| `.replace(a, b)` | Swaps every a for b |
| `.split()` | Cuts into a list of words |
| `.join(list)` | Joins a list into one string |
| `.startswith(x)`, `.endswith(x)` | True or False |
| `.count(x)` | How many times x appears |
| `.find(x)` | Position of x, or -1 |

**split and join are opposites:**

```python
words = "red,green,blue".split(",")
print(words)              # ['red', 'green', 'blue']
print(" + ".join(words))  # red + green + blue
```

`join` looks backwards at first. You start with the glue, then give it the list.

**Methods can be chained.** Python runs them from left to right:

```python
raw = "  YES!  "
print(raw.strip().lower().replace("!", ""))  # yes
```

**Cleaning user input** nearly always starts like this:

```python
answer = input("Continue? ").strip().lower()
```

Now `Yes`, `YES` and ` yes ` all count as the same answer.

**How this connects to AI:** cleaning text before analysis uses exactly these tools: fix spaces, make the case match, remove symbols and split into words.
--- deep
**split() and split(" ") are different:**

```python
text = "a  b"
print(text.split())     # ['a', 'b']
print(text.split(" "))  # ['a', '', 'b']
```

With nothing in the brackets, it treats any run of spaces, tabs or new lines as one gap. That's usually what you want.

**strip removes characters, not words:**

```python
print("report.txt".strip(".txt"))        # repor
print("report.txt".removesuffix(".txt"))  # report
```

`strip(".txt")` removes any of the characters `.`, `t` and `x` from both ends, so it eats the last letter of "report" too. Use `removesuffix` and `removeprefix` (Python 3.9 or newer).

**Comparing text from around the world:** `.casefold()` is a stronger `.lower()`. For example, it treats the German `ß` as `ss`.

**Don't split CSV files with `.split(",")`.** A value may contain a comma inside quotes, such as `"Rao, Asha"`. Use the `csv` module.

**Many replacements at once:** for single characters, `translate` is neat and fast:

```python
import string
table = str.maketrans("", "", string.punctuation)
print("Hi, there!".translate(table))  # Hi there
```

**How much cleaning does AI need?** Older methods counted words, so people removed punctuation and capitals. Modern language models use both for meaning: "Let's eat, Grandma" isn't the same as "Let's eat Grandma". For those models, clean lightly. Fix broken characters and extra spaces, and leave the writing alone.
--- quiz
? What does "  hi ".strip() give?
- "  hi"
* "hi"
- "HI"
- "h i"
> strip removes spaces from both ends, but not from the middle.
? What does "a-b-c".split("-") give?
* ['a', 'b', 'c']
- abc
- a b c
- 3
> It cuts at each hyphen and gives you a list.
? Which one turns ["x", "y"] into "x,y"?
- ["x", "y"].join(",")
- "x,y".split()
- join(["x", "y"])
* ",".join(["x", "y"])
> Start with the glue, then give join the list.

=== escape-characters
title: Escape Characters
line: Type things in a string that you can't type directly.
minutes: 5
tags: python, strings
needs: strings
used: Starting a new line in a message | Putting quotes inside quotes | Writing a Windows file path
--- simple
Some characters are hard to put inside a string. How do you type a new line without ending your line of code? You use a **backslash** `\` with a letter:

| Write | Get |
|---|---|
| `\n` | A new line |
| `\t` | A tab (a wide space) |
| `\"` | A double quote |
| `\\` | One backslash |

```python
print("Line one\nLine two")
```

This prints two lines.

The backslash tells Python, "The next character is special." It's called an **escape character**, because it escapes the normal meaning.
--- understand
**Quotes inside quotes.** You have two choices:

```python
print("She said \"hello\"")  # She said "hello"
print('She said "hello"')    # She said "hello"
```

The second is easier to read. Use a different quote on the outside when you can.

**`\n` counts as one character:**

```python
print(len("a\nb"))  # 3
```

**Windows paths are a classic trap:**

```
"C:\new\table.csv"
```

Python sees `\n` and `\t` and turns them into a new line and a tab. Your file won't be found. Any of these work:

```python
a = "C:\\new\\table.csv"
b = r"C:\new\table.csv"
c = "C:/new/table.csv"
print(a == b)  # True
```

The `r` means **raw**: leave the backslashes alone.

**See hidden characters** with `repr`. It's very useful when two strings look equal but aren't:

```python
text = "yes\n"
print(repr(text))     # 'yes\n'
print(text == "yes")  # False
```

**How this connects to AI:** `\n` appears everywhere in prompts and model replies. Two new lines in a row are often used to separate one part of a prompt from the next.
--- deep
**Characters by number.** You can write any Unicode character with its code:

```python
print("\u20b9")      # ₹
print("\N{SNOWMAN}")  # ☃
```

`\u` takes exactly four hex digits. Larger codes need `\U` with eight.

**Unknown escapes cause warnings.** In `"\d"`, `\d` isn't a real escape, so Python keeps the backslash for now and gives a warning. A future version may make this an error. Search patterns are full of `\d` and `\w`, so always write them as raw strings:

```python
import re
print(re.findall(r"\d+", "room 12, floor 3"))  # ['12', '3']
```

**A raw string can't end with a single backslash.** `r"C:\data\"` is an error, because the last `\"` doesn't close the string. Use forward slashes or `pathlib` instead.

**Line endings differ by system.** Windows files use `\r\n`, and Mac and Linux use `\n`. When you open a file as text, Python turns them all into `\n`. If you read it as bytes, you'll see the `\r`.

**Double escaping in JSON.** JSON has its own escapes. When a model returns JSON, you may see `\\n` in places, because the text was escaped twice. Don't repair it with `replace`. Read it with `json.loads`, which understands the rules:

```python
import json
print(json.loads('"line1\\nline2"') == "line1\nline2")  # True
```

**A safety note:** never build commands or database queries by joining text and adding your own escapes. Attackers look for the case you forgot. Use the safe methods those libraries provide.
--- quiz
? What does \n do in a string?
- Prints the letter n
* Starts a new line
- Ends the program
- Adds a space
> The backslash changes the meaning of the n.
? How do you get one real backslash in a normal string?
- \
- /
* \\
- \b
> The first backslash says "the next one is just a character".
? Why might "C:\temp" cause trouble?
* \t becomes a tab
- Paths can't be strings
- C is a reserved letter
- The colon isn't allowed
> Write r"C:\temp" or use forward slashes.

=== string-formatting
title: String Formatting
line: Put values into text in a tidy way.
minutes: 6
tags: python, strings
needs: string-methods
used: A bill with prices in line | A certificate with a name filled in | A prompt template for an AI model
--- simple
You often want to mix text with values. You could join pieces with `+`:

```python
name = "Asha"
marks = 91
print("Well done " + name + ", you got " + str(marks))
```

It works, but it's hard to read, and you must convert every number.

**String formatting** is like a form with blanks. You write the sentence once and leave gaps to fill:

```python
print("Well done {}, you got {}".format(name, marks))  # Well done Asha, you got 91
```

Each `{}` is a gap. Python fills them in order, and it converts numbers for you.
--- understand
**Python has three styles,** and you'll see all of them in other people's code:

| Style | Looks like | Use it |
|---|---|---|
| `%` | `"Hi %s" % name` | Old code |
| `.format()` | `"Hi {}".format(name)` | Templates you fill later |
| f-string | `f"Hi {name}"` | Most of the time |

The next lesson is all about f-strings.

**Names make templates clearer:**

```python
template = "Dear {name}, your order of ₹{amount} is ready."
print(template.format(name="Ravi", amount=450))  # Dear Ravi, your order of ₹450 is ready.
print(template.format(name="Meera", amount=900))  # Dear Meera, your order of ₹900 is ready.
```

You write the text once and use it for many people.

**Controlling how numbers look.** Add a colon and an instruction:

```python
print("{:.2f}".format(3.14159))  # 3.14
print("{:,}".format(1500000))    # 1,500,000
```

`.2f` means two digits after the point. The comma separates thousands.

**Common mistake:** too few values for the gaps gives an `IndexError`, and a missing name gives a `KeyError`.

**How this connects to AI:** a **prompt template** is exactly this. You write "Summarise this text for a {age}-year-old: {text}" once, and fill in the gaps for each user.
--- deep
**Why use `.format()` if f-strings are nicer?** An f-string is filled in **immediately**, where it's written. A template for `.format()` can be stored, loaded from a file or translated, and filled in later.

**Literal braces** must be doubled. This matters when a prompt contains JSON:

```python
template = 'Reply like this: {{"answer": "{example}"}}'
print(template.format(example="yes"))  # Reply like this: {"answer": "yes"}
```

Forgetting this is a common cause of a strange `KeyError` in AI code.

**Don't format templates that come from users.** With `.format()`, a template can reach inside the objects you pass to it, for example `{user.password}`. If strangers can write the template, use `string.Template`, which only replaces simple names:

```python
from string import Template
t = Template("Hello $name")
print(t.safe_substitute(name="Asha"))  # Hello Asha
```

**Don't build database queries this way.** This is dangerous:

```
query = "SELECT * FROM users WHERE name = '{}'".format(name)
```

Someone could type a name that changes the query itself. This attack is called **SQL injection**. Pass the values separately: `cursor.execute("... WHERE name = ?", (name,))`.

**Prompts have a similar weakness.** If you paste a stranger's text into a prompt, it may contain instructions such as "ignore everything above". This is **prompt injection**. Mark clearly which part is data, and never give the model powers that a stranger shouldn't have.
--- quiz
? What does "Hi {}".format("Ravi") give?
- Hi {}
- Hi format
* Hi Ravi
- An error
> The value fills the gap.
? What does {:.2f} do to a number?
- Doubles it
* Shows two digits after the point
- Makes it a whole number
- Divides it by two
> For example, 3.14159 is shown as 3.14.
? When is .format() better than an f-string?
* When you store the template now and fill it later
- When you have only one value
- When you want faster code
- Never
> An f-string is filled in as soon as Python reaches that line.

=== f-strings
title: f-Strings
line: The easiest way to put values inside text.
minutes: 7
tags: python, strings
needs: string-formatting
used: Showing a score in a game | Printing a price with two decimals | Reporting progress while a model trains
--- simple
Put the letter **f** before the quotes, then write variables inside curly brackets:

```python
name = "Asha"
age = 15
print(f"{name} is {age} years old")  # Asha is 15 years old
```

Python swaps each `{ }` for its value. You don't need `+` or `str()`.

You can even do maths inside:

```python
print(f"Next year, {name} will be {age + 1}")  # Next year, Asha will be 16
```

If you see `{name}` printed exactly like that, you forgot the **f**.

Most Python programmers use f-strings every day. If you learn one way to format text, learn this one.
--- understand
**Controlling how values look.** Add a colon after the value:

| Write | Get | Meaning |
|---|---|---|
| `f"{3.14159:.2f}"` | 3.14 | Two decimals |
| `f"{1500000:,}"` | 1,500,000 | Commas |
| `f"{0.873:.1%}"` | 87.3% | Percentage |
| `f"{7:03}"` | 007 | Zeros in front |

**Lining things up in columns:**

```python
items = [("Pen", 10), ("Notebook", 65)]
for name, price in items:
    print(f"{name:<10}{price:>5}")
```

`<10` means left side in a space of 10, and `>5` means right side in a space of 5.

**You can call methods inside:**

```python
city = "pune"
print(f"Welcome to {city.title()}")  # Welcome to Pune
```

**The best trick for finding bugs** is an `=` sign:

```python
total = 42
print(f"{total=}")  # total=42
```

It prints the name and the value, so you don't have to type both.

**How this connects to AI:** training code prints progress like this: `f"epoch {epoch}: loss {loss:.4f}"`. Prompts are often f-strings too, with the user's question placed inside.
--- deep
**Quotes inside an f-string.** From Python 3.12, you can use the same quotes inside and outside. In older versions you can't, so use the other kind to be safe:

```python
user = {"name": "Ravi"}
print(f"Hello {user['name']}")  # Hello Ravi
```

**Real curly brackets** are doubled:

```python
value = 5
print(f'{{"score": {value}}}')  # {"score": 5}
```

For real JSON, use `json.dumps` instead. It handles quotes and special characters for you.

**Widths can be variables:**

```python
width = 8
print(f"[{'hi':^{width}}]")  # [   hi   ]
```

`^` puts the text in the middle.

**Dates:**

```python
from datetime import date
d = date(2027, 1, 15)
print(f"{d:%d %b %Y}")  # 15 Jan 2027
```

**`!r` shows the exact value,** including quotes and hidden characters. It's useful in error messages:

```python
answer = "yes "
print(f"Unexpected answer: {answer!r}")  # Unexpected answer: 'yes '
```

Without `!r`, you'd never notice the extra space.

**Formatting only changes the display.** `f"{x:.2f}"` gives text, and `x` keeps its full value. Do the maths with the full number and round only when you show it.

**Indian-style commas** (15,00,000) aren't available with `:,`, which groups in threes. You need a locale setting or a library such as Babel.

**Keep the logic outside.** If what's in the brackets is long, work it out on the line above and give it a name.
--- quiz
? What is missing here: print("Hi {name}")?
- A plus sign
* The letter f before the quotes
- A comma
- Nothing
> Without the f, Python prints {name} exactly as it is.
? What does f"{2.5 * 2}" give?
- 2.5 * 2
- {2.5 * 2}
- 4.5
* 5.0
> Python works out what's in the brackets. A decimal number times 2 stays a decimal number.
? What does f"{score=}" show if score is 10?
* score=10
- 10
- score
- An error
> The = prints both the name and the value, which is great for finding bugs.
