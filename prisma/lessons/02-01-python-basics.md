=== introduction-to-python
title: Introduction to Python
card: What is Python?
line: A language that reads almost like English, and runs most of modern AI.
minutes: 7
tags: python
needs: first-python-program
used: Training AI models | Analysing sales data | Automating boring computer jobs
--- simple
**Python** is a programming language: a way to write instructions that a computer can follow.

It's popular with beginners because it's easy to read. This is a complete program:

```python
age = 15
if age >= 13:
    print("You're a teenager")
```

Even if you've never coded, you can probably guess what it does.

Python was created by **Guido van Rossum** and first released in 1991. The name doesn't come from the snake. It comes from a British comedy show, *Monty Python's Flying Circus*.
--- understand
**What people use Python for**

| Area | Example |
|---|---|
| **AI and machine learning** | Teaching a model to recognise faces |
| **Data analysis** | Finding which product sells best |
| **Websites** | The part that runs on the server |
| **Automation** | Renaming 500 files in a second |

**Why beginners like it**

- You write fewer lines than in many other languages.
- **Spaces matter.** Lines that belong together are pushed in by four spaces, so code looks tidy.
- It comes with many ready-made tools, and you can add more for free.

**What it isn't best at**

- Plain Python is slower than languages such as C or Rust.
- It isn't the usual choice for phone apps.

**How this connects to AI:** nearly every major AI library is used through Python. That includes PyTorch, scikit-learn and Hugging Face. Learn Python once, and all of them open up to you.
--- deep
If Python is slow, why does AI depend on it? Because Python rarely does the heavy work itself. Libraries such as NumPy and PyTorch do the maths in fast compiled code, often on a GPU. Python is the **glue** that says what should happen.

Two terms describe how Python behaves:

- **Dynamically typed:** you don't declare that a variable holds a number. Python works it out while running. This is quick to write, but some mistakes only show up when that line runs.
- **Strongly typed:** Python won't quietly mix types that don't fit. `"5" + 5` gives an error instead of guessing.

There's also more than one Python. The standard version, the one from python.org, is called **CPython**. It has a lock known as the **GIL**, which normally lets only one thread run Python code at a time. Newer versions offer an optional build without it. For now, remember that heavy work is usually sped up with libraries or several processes, not threads.

Python has its own short set of design ideas. Type `import this` in Python to read them. They explain why most Python programmers care so much about readable code.
--- quiz
? Where does the name Python come from?
- The snake
* A British comedy show
- The inventor's surname
- A city
> Guido van Rossum named it after Monty Python's Flying Circus.
? How does Python know which lines belong together?
- By their colour
- By numbers at the start
- By full stops
* By the spaces at the start of the line
> This is called indentation. The usual amount is four spaces.
? Python is slower than C. Why does AI still use it?
* Fast libraries do the heavy maths underneath
- AI doesn't need speed
- C can't do maths
- Python runs only on GPUs
> Python gives the orders, and compiled libraries do the hard work.

=== running-python
title: Running Python
line: Three ways to run your code, and when to use each.
minutes: 8
tags: python
needs: introduction-to-python
used: Testing one line quickly | Running a finished program | Exploring data in a notebook
--- simple
There are three common ways to run Python.

1. **A file.** Write your code in a file such as `hello.py` and run the whole thing. Use this for real programs.
2. **The prompt.** Type `python` in the terminal, and Python runs one line at a time. Use this for quick tests.
3. **A notebook.** Write code in small boxes and see each result below it. Use this to explore data.

It's like cooking. A file is a full recipe. The prompt is tasting one ingredient. A notebook is cooking step by step and tasting as you go.

For most of this module, use a file in VS Code.
--- understand
**Running a file.** From the terminal:

```
python hello.py
```

On Mac and Linux, type `python3` instead. Make sure you're in the folder that holds the file.

**Using the prompt.** Type `python` and press Enter. You'll see `>>>`, which means Python is waiting:

```
>>> 2 + 3
5
>>> "ha" * 3
'hahaha'
```

The prompt shows results by itself. In a file, you must use `print`, or you'll see nothing. This surprises many beginners.

Type `exit()` to leave.

**If you get stuck:**

| You see | It means |
|---|---|
| `>>>` | Python is ready |
| `...` | Python is waiting for you to finish something |
| `PS C:\>` or `$` | You're in the terminal, not in Python |

Typing `python hello.py` at the `>>>` prompt gives an error, because that's a terminal command.

**How this connects to AI:** people often test ideas in a notebook first. When something works, they move it into a file so it can run by itself.
--- deep
**Order matters in notebooks.** You can run the boxes, called cells, in any order, and Python remembers everything you've run. So you can delete a cell and still be using a variable it made. Your notebook works today and breaks tomorrow. Before you share one, choose **Restart and Run All** to prove that it works from the top.

**Useful ways to start Python:**

```
python -i hello.py          run the file, then stay at the prompt
python -c "print(2 ** 10)"  run one line of code
python -m http.server       run a module as a program
```

`-i` is great for finding mistakes. After your program ends, you can look at its variables.

`-m` means "find this module and run it". The last example starts a small web server in the current folder. You'll also use it in `python -m pip` and `python -m venv`.

**What happens to your code:** Python first turns it into bytecode, then runs that. When you import your own files, the bytecode is saved in a folder called `__pycache__` so that the next start is quicker. You can delete that folder at any time, and you shouldn't put it in Git.
--- quiz
? You want to test one line of code quickly. What is the simplest way?
- Build a website
* Use the Python prompt
- Restart the computer
- Create a new user account
> Type python in the terminal, then type your line.
? Your file contains only 2 + 3. You run it and see nothing. Why?
- Python can't add
- The file is too short
* A file shows results only if you use print
- The answer was sent by email
> The prompt shows results by itself, but a file needs print(2 + 3).
? What does >>> mean?
* Python is ready for your next line
- There's an error
- The program has ended
- You should type >>> as well
> It's the Python prompt. Type your code after it.

=== variables
title: Variables
line: A name for something you want to remember.
minutes: 8
tags: python
needs: running-python
used: Keeping a player's score | Remembering a user's name | Storing a price before adding tax
--- simple
A **variable** is a name that holds a value, so you can use it later.

```python
name = "Asha"
age = 15

print(name)
print(age)
```

Think of a jar with a label. The label is the name, and whatever is inside is the value.

The `=` sign means "put this value under this name". It isn't the "equals" from maths.

You can change the value whenever you like:

```python
score = 10
score = 25
print(score)  # 25
```

The old value is gone, and the jar now holds 25.
--- understand
**Rules for names**

- Use letters, numbers and underscores: `total_price`.
- Don't start with a number: `2nd_player` isn't allowed.
- No spaces or hyphens.
- Capital letters matter: `Age` and `age` are different.
- Don't use Python's own words, such as `if` or `for`.

**Good names explain themselves:**

```python
x = 499                 # what is this?
price_in_rupees = 499   # now it's clear
```

Python programmers write names in small letters with underscores. This style is called **snake_case**.

**Using the old value to make a new one:**

```python
score = 10
score = score + 5
print(score)  # 15
```

Python works out the right side first, then stores the answer under the name on the left.

**A common mistake** is using a name before creating it, which gives a `NameError`. Check your spelling and the order of your lines.

**How this connects to AI:** you'll see names like `learning_rate` and `batch_size` everywhere. They're ordinary variables holding settings for a model.
--- deep
The jar picture is useful, but it isn't exactly right. In Python, a variable is a **label attached to an object**, and one object can have several labels:

```python
a = [1, 2, 3]
b = a
b.append(4)
print(a)  # [1, 2, 3, 4]
```

We changed `b`, and `a` changed too, because both names point to the same list. To get a separate list, copy it with `b = a.copy()`.

This doesn't cause surprises with numbers and text, because those objects can't be changed. `score = score + 5` makes a new number and moves the label to it.

**Handy forms:**

```python
x, y = 10, 20       # two at once
x, y = y, x         # swap them
print(x, y)  # 20 10
```

**Constants.** Python has no way to lock a variable. Programmers write the name in capitals to say "please don't change this":

```python
MAX_PLAYERS = 4
```

**Type hints** can record what you expect. Python doesn't enforce them, but your editor can use them to warn you:

```python
age: int = 15
```

One thing to avoid is naming a variable `list`, `str`, `sum` or `input`. It's allowed, but it hides the built-in tool with that name, and later code fails in confusing ways.
--- quiz
? What does age = 15 do?
- Checks whether age is 15
* Stores 15 under the name age
- Prints 15
- Adds 15 to age
> A single = stores a value. Checking uses two: ==.
? Which variable name is allowed?
- 2nd_place
- my name
- total-price
* total_price
> Names can't start with a number or contain spaces or hyphens.
? x = 5, then x = x + 2. What is x?
- 5
- 2
* 7
- 52
> Python works out 5 + 2 first, then stores the result in x.

=== data-types
title: Data Types
line: Numbers, text, and yes or no: Python treats each one differently.
minutes: 8
tags: python
needs: variables
used: Storing a price as a decimal number | Storing a phone number as text | Recording whether a user is logged in
--- simple
Every value in Python has a **type**. The type tells Python what it can do with it.

| Type | Holds | Example |
|---|---|---|
| `int` | Whole numbers | `15` |
| `float` | Decimal numbers | `3.5` |
| `str` | Text | `"hello"` |
| `bool` | Yes or no | `True`, `False` |

Text always goes inside quotes. This makes a big difference:

```python
print(5 + 5)      # 10
print("5" + "5")  # 55
```

With numbers, `+` adds. With text, `+` joins.
--- understand
**Ask Python for the type:**

```python
print(type(15))       # <class 'int'>
print(type(3.5))      # <class 'float'>
print(type("hello"))  # <class 'str'>
print(type(True))     # <class 'bool'>
```

**Is a phone number a number?** No. You'd never add two phone numbers, and a number would lose the zero at the start. Store it as text. A good test: if you wouldn't do maths with it, use `str`.

**There's also `None`,** which means "nothing here yet":

```python
winner = None
```

It isn't the same as `0` or `""`. Zero is a number, while `None` means there's no value at all.

**Types that hold many values** come later in this module: lists, tuples, sets and dictionaries.

**A common error:**

```
TypeError: can only concatenate str (not "int") to str
```

It means you tried to join text and a number. The lesson on type conversion shows how to fix it.

**How this connects to AI:** models work only with numbers. Much of the work in an AI project is turning text, dates and yes/no answers into numbers.
--- deep
**Floats aren't exact.** They're stored in binary with limited space:

```python
print(0.1 + 0.2)         # 0.30000000000000004
print(0.1 + 0.2 == 0.3)  # False
```

Don't compare floats with `==`. Check whether they're close enough:

```python
import math
print(math.isclose(0.1 + 0.2, 0.3))  # True
```

For money, use whole paise or the `decimal` module.

**Ints have no size limit** in Python, so `2 ** 100` gives the exact answer. Many other languages would overflow.

**Bools are secretly numbers.** `True` counts as 1 and `False` as 0, which gives a neat way to count:

```python
marks = [80, 35, 60, 20]
passed = [m >= 40 for m in marks]
print(sum(passed))  # 2
```

**Mutable or immutable?** An important difference between types is whether the object itself can change. `int`, `float`, `str`, `bool` and `tuple` are **immutable**. `list`, `dict` and `set` are **mutable**. This decides whether two names sharing one object can surprise you.

**Checking a type in code:** prefer `isinstance(x, int)` to `type(x) == int`, because it also understands related types. Be aware that `isinstance(True, int)` is `True`.
--- quiz
? What type is "42"?
- int
- float
* str
- bool
> It's inside quotes, so it's text, even though it looks like a number.
? What does print("3" + "4") show?
* 34
- 7
- 12
- An error
> Both are text, so + joins them instead of adding.
? Which type suits a phone number best?
- int
- float
- bool
* str
> You don't do maths with phone numbers, and an int would lose a zero at the start.

=== type-conversion
title: Type Conversion
line: Turning text into numbers, and numbers into text.
minutes: 7
tags: python
needs: data-types
used: Doing maths with a number the user typed | Adding a price to a message | Cleaning a column of numbers stored as text
--- simple
Sometimes a value has the wrong type for the job. **Type conversion** changes it.

| Use | To get |
|---|---|
| `int("15")` | The whole number 15 |
| `float("3.5")` | The decimal number 3.5 |
| `str(15)` | The text "15" |

```python
age = "15"
next_year = int(age) + 1
print(next_year)  # 16
```

Without `int`, Python would see text plus a number and stop with an error.

It's like changing rupees into dollars before you shop in America. The money is yours, but it has to be in a form the shop accepts.
--- understand
**Where you need it most.** `input()` always gives you text, even when someone types a number:

```python
price = float(input("Price? "))
print(price * 2)
```

**Surprises to know about:**

```python
print(int(3.9))        # 3
print(round(3.9))      # 4
print(int(float("3.9")))  # 3
```

- `int` cuts off the decimal part. It doesn't round.
- `int("3.9")` fails, because the text isn't a whole number. Use `float` first.

**When it can't work,** Python gives a `ValueError`:

```
int("hello")
ValueError: invalid literal for int() with base 10: 'hello'
```

**Converting to bool.** Empty things become `False`, and almost everything else becomes `True`:

```python
print(bool(0))        # False
print(bool(""))       # False
print(bool("False"))  # True
```

Look at the last line. The text "False" isn't empty, so it counts as `True`.

**How this connects to AI:** real data is messy. A price column may contain `"1,200"` or `"N/A"`, and you must convert it before a model can use it.
--- deep
**Automatic conversion.** Python converts by itself only when it's safe. Mixing an int and a float gives a float:

```python
print(2 + 1.5)  # 3.5
print(10 / 5)   # 2.0
```

It won't convert text for you, because it can't know whether you want to add or join.

**Rounding can surprise you.** Python rounds halves to the nearest **even** number:

```python
print(round(2.5))  # 2
print(round(3.5))  # 4
```

This is called banker's rounding. Over many values, it avoids always pushing totals upwards.

**Cleaning messy numbers:**

```python
raw = " ₹1,200 "
clean = raw.strip().replace("₹", "").replace(",", "")
print(int(clean))  # 1200
```

**Handling bad input.** Converting and catching the error is usually better than checking first:

```python
def to_int(text, default=None):
    try:
        return int(text)
    except ValueError:
        return default

print(to_int("42"))     # 42
print(to_int("hello"))  # None
```

You might think of `.isdigit()` as a check, but it says no to `"-5"` and yes to some characters that `int` can't read, such as `"²"`. Trying the conversion is the reliable test.
--- quiz
? What does int("7") + 3 give?
- 73
* 10
- An error
- "10"
> int turns the text "7" into the number 7, so Python can add.
? What does int(8.9) give?
* 8
- 9
- 8.9
- An error
> int cuts off the decimal part. Use round if you want 9.
? Why does this fail: "Score: " + 10?
- 10 is too small
- The quotes are wrong
* Text and a number can't be joined directly
- Score isn't a Python word
> Convert the number first: "Score: " + str(10).

=== input-and-output
title: Input & Output
line: Ask the user something, and show them an answer.
minutes: 8
tags: python
needs: type-conversion
used: A quiz that asks questions | A calculator that takes two numbers | Showing progress while a long job runs
--- simple
Programs talk to people in two ways:

- `print()` **shows** something.
- `input()` **asks** for something.

```python
name = input("What's your name? ")
print("Nice to meet you,", name)
```

`input` shows your question and waits. When the person presses Enter, whatever they typed goes into the variable.

Put a space at the end of your question, before the closing quote. Otherwise the answer sticks to it.

Remember: `input` always gives you **text**. For a number, convert it:

```python
age = int(input("How old are you? "))
print("Next year you'll be", age + 1)
```
--- understand
**print can take several things.** It puts a space between them:

```python
print("Total:", 250, "rupees")
```

**You can change what goes between, and at the end:**

```python
print("2027", "01", "15", sep="-")
print("Loading", end="...")
print("done")
```

This shows:

```
2027-01-15
Loading...done
```

Normally `print` moves to a new line when it finishes. `end` changes that.

**An empty print** gives a blank line:

```python
print()
```

**A small complete program:**

```python
price = float(input("Price: "))
count = int(input("How many? "))
total = price * count
print("You pay", total)
```

Input, process, output: the same three steps as every computer.

**Common mistake:** forgetting to convert. If `count` is the text `"3"`, then `count * 2` gives `"33"`, not 6.

**How this connects to AI:** a simple chatbot is a loop around these two. It reads your message with `input`, sends it to a model, and prints the reply.
--- deep
**Neat output with f-strings.** You'll learn these fully in the Strings section:

```python
total = 1234.5
print(f"You pay ₹{total:,.2f}")  # You pay ₹1,234.50
```

**Updating one line in place.** `\r` returns to the start of the line, so the next text writes over it:

```python
import time
for i in range(1, 4):
    print(f"\rStep {i} of 3", end="", flush=True)
    time.sleep(0.2)
print()
```

`flush=True` shows the text straight away. Python often holds output back for a moment and sends it in groups, which is called **buffering**.

**Two output channels.** Programs have a normal one, **stdout**, and one for errors, **stderr**:

```python
import sys
print("Something went wrong", file=sys.stderr)
```

This lets people save a program's results to a file and still see errors on the screen.

**Beyond input().** Real tools usually don't stop to ask questions, because then they can't run by themselves. They take values from the command line:

```
python train.py --epochs 10
```

The built-in `argparse` module reads those. You'll see this in most AI training scripts.

For passwords, use `getpass.getpass()` instead of `input`, so the typing isn't shown on screen.
--- quiz
? What type does input() always give you?
- int
- bool
- Whatever the user typed
* str
> Even if someone types 25, you get the text "25". Use int() to convert it.
? What does print("a", "b", sep="-") show?
- a b
* a-b
- ab
- a, b
> sep sets what goes between the values.
? A user types 4, and your code does count * 2 without converting. What do you get?
* 44
- 8
- 42
- An error
> count is the text "4", and multiplying text repeats it.
