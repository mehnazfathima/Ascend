=== while-loop
title: While Loop
line: Keep going as long as something is true.
minutes: 7
tags: python, loops
needs: if-else
used: Asking again until the password is right | A game that runs until you lose | Trying a download again after it fails
--- simple
A **loop** repeats code so you don't have to write it many times. A `while` loop repeats **as long as** its condition is true.

```python
count = 3

while count > 0:
    print(count)
    count -= 1

print("Go!")
```

This prints 3, 2, 1, Go!

It's like stirring tea while there's still sugar at the bottom. You check, stir, then check again.

Notice `count -= 1`. Something inside the loop must change, or it will never end.
--- understand
**What happens, step by step:**

1. Python checks the condition.
2. If it's true, the pushed-in lines run.
3. Python goes back to step 1.
4. When it's false, the loop ends and the program continues below.

If the condition is false at the start, the loop doesn't run at all.

**Infinite loops.** If nothing changes, the loop never stops:

```
count = 3
while count > 0:
    print(count)      # 3, 3, 3, 3 ...
```

Press **Ctrl + C** in the terminal to stop it. Everyone does this at least once.

**Asking until the answer is right:**

```python
answer = input("Type yes to continue: ")
while answer != "yes":
    answer = input("Please type yes: ")
print("Thanks")
```

You don't know how many tries it will take, and that's exactly when `while` is the right choice.

**while or for?**

| Situation | Use |
|---|---|
| Repeat until something happens | `while` |
| Go through items, or repeat a known number of times | `for` |

**How this connects to AI:** an AI agent is often a `while` loop. It thinks, uses a tool, looks at the result, and repeats until the task is done.
--- deep
**`while True` with `break`** avoids asking the same question in two places:

```python
while True:
    text = input("Enter a number: ")
    if text.isdecimal():
        break
    print("That isn't a whole number")
print("You chose", int(text))
```

The loop looks endless, but `break` leaves it as soon as the answer is good.

**Always have a limit when you depend on something outside your program.** A server may never come back, and a loop without a limit would wait forever:

```python
attempts = 0
done = False
while not done and attempts < 3:
    attempts += 1
    done = attempts == 2    # pretend the second try works
print(attempts, done)  # 2 True
```

Real retry code also waits a little longer after each failure. This is called **exponential backoff**. AI services often refuse requests when you send too many, so you'll need it.

**Don't use `==` or `!=` with decimals as a stop condition:**

```python
x = 0.0
steps = 0
while x < 1.0:
    x += 0.1
    steps += 1
print(steps)  # 11
```

You'd expect 10 steps. Tiny rounding errors leave `x` just under 1.0 after ten, so it runs once more. With `while x != 1.0`, it would never stop. Count with whole numbers instead.

**For AI agents,** a step limit also limits the cost. Without it, a confused agent can keep calling a paid model all night.
--- quiz
? When does a while loop stop?
- After 10 times
* When its condition becomes false
- When the screen is full
- It never stops
> Python checks the condition before each round.
? A loop says while x < 5 but x never changes. What happens?
- It runs once
- Python fixes it
- It's skipped
* It runs forever if x starts below 5
> Something inside must move the condition towards false. Press Ctrl + C to stop it.
? Which job suits a while loop best?
* Asking until the user types a valid answer
- Printing the items in a list
- Adding two numbers
- Storing a name
> You don't know in advance how many tries it will take.

=== for-loop
title: For Loop
line: Do the same thing for every item.
minutes: 7
tags: python, loops
needs: while-loop
used: Sending a message to every friend | Adding up a bill | Checking every row in a table
--- simple
A `for` loop takes the items in a group **one at a time** and does something with each.

```python
friends = ["Asha", "Ravi", "Meera"]

for friend in friends:
    print("Hello", friend)
```

This prints three greetings.

Read it like English: **for** each friend **in** the list of friends, print a greeting.

Think of a teacher taking the register. The teacher reads one name, waits for an answer, and moves to the next. When the names run out, it's over.

You don't need to count or stop it yourself. The loop ends when there are no items left.
--- understand
**The name after `for` is up to you.** Pick one that describes a single item: `for student in students`.

**You can loop over many things:**

```python
for letter in "Hi!":
    print(letter)
```

This prints each character on its own line.

**Common patterns**

Add up:

```python
prices = [120, 80, 50]
total = 0
for price in prices:
    total += price
print(total)  # 250
```

Find the biggest:

```python
marks = [67, 91, 78]
best = marks[0]
for mark in marks:
    if mark > best:
        best = mark
print(best)  # 91
```

Collect some of them:

```python
marks = [67, 91, 78]
high = []
for mark in marks:
    if mark > 70:
        high.append(mark)
print(high)  # [91, 78]
```

Python has `sum()` and `max()` for the first two, but writing them yourself teaches you how loops work.

**Indentation decides what repeats.** Push `print(total)` in, and it prints after every item.

**How this connects to AI:** training a model is a `for` loop over the data, repeated several times. One full pass through all the data is called an **epoch**.
--- deep
**Need the position too?** Use `enumerate`:

```python
names = ["Asha", "Ravi"]
for number, name in enumerate(names, start=1):
    print(number, name)
```

It's clearer than keeping your own counter.

**Two lists side by side?** Use `zip`:

```python
names = ["Asha", "Ravi"]
marks = [91, 78]
for name, mark in zip(names, marks):
    print(name, mark)
```

`zip` stops at the shorter list without warning. If the lengths should match, write `zip(names, marks, strict=True)` (Python 3.10 or newer) to get an error when they don't.

**Never remove items from a list while looping over it:**

```python
numbers = [2, 4, 6, 7]
for n in numbers:
    if n % 2 == 0:
        numbers.remove(n)
print(numbers)  # [4, 7]
```

The 4 was missed. After 2 is removed, everything moves one place to the left, and the loop steps over the next item. Build a new list instead:

```python
numbers = [2, 4, 6, 7]
numbers = [n for n in numbers if n % 2 != 0]
print(numbers)  # [7]
```

**What can you loop over?** Anything **iterable**, which means it can hand out items one by one. Files give lines, and dictionaries give keys. Some iterables create items only when asked, so you can go through a 50 GB file without loading it all. AI data loaders depend on this.
--- quiz
? How many times does this run: for x in [5, 6, 7]?
- 5
- 7
* 3
- 18
> It runs once for each item, and there are three items.
? In for name in names, what is name?
* One item at a time from names
- The whole list
- The number of items
- A special Python word
> It holds a new item in each round, and you can choose what to call it.
? You print the total inside the loop by mistake. What do you see?
- Nothing
- An error
- Only the first price
* A running total after every item
> Lines pushed in beneath the for run in every round.

=== range
title: Range
line: Count from one number to another, without typing them all.
minutes: 6
tags: python, loops
needs: for-loop
used: Repeating something 10 times | Printing a times table | Counting down to a launch
--- simple
`range` makes a run of numbers for a loop.

```python
for i in range(5):
    print(i)
```

This prints 0, 1, 2, 3, 4.

Two things surprise beginners:

- It starts at **0**, not 1.
- It stops **before** the last number, so 5 isn't included.

You still get exactly 5 numbers.

To start somewhere else, give two numbers:

```python
for i in range(1, 6):
    print(i)
```

Now you get 1, 2, 3, 4, 5.
--- understand
**Three ways to use it:**

| Write | Get |
|---|---|
| `range(4)` | 0, 1, 2, 3 |
| `range(2, 6)` | 2, 3, 4, 5 |
| `range(0, 10, 2)` | 0, 2, 4, 6, 8 |

The third number is the **step**. Make it negative to count down:

```python
for i in range(3, 0, -1):
    print(i)
print("Lift off!")
```

**See what a range holds** by turning it into a list:

```python
print(list(range(1, 6)))  # [1, 2, 3, 4, 5]
```

**A times table:**

```python
for i in range(1, 4):
    print(7, "x", i, "=", 7 * i)
```

**Only want to repeat?** If you don't use the number, many people name it `_`:

```python
for _ in range(3):
    print("Knock")
```

**Don't use range when you only need the items.** Write `for name in names`, not `for i in range(len(names))`. It's shorter, and there's less to get wrong.

**How this connects to AI:** training code almost always starts with a line such as `for epoch in range(10)`, meaning "go through the data 10 times".
--- deep
**Why stop before the end?** It makes things fit together neatly:

- `range(n)` gives exactly `n` numbers.
- `range(0, 5)` and `range(5, 10)` join up with no gap and no repeat.
- The positions in a list of length `n` are exactly `range(n)`.

Slicing follows the same rule.

**A range takes almost no memory.** It stores only the start, stop and step, then works out each number when needed. `range(1_000_000_000)` is created immediately. Turning it into a list would need many gigabytes.

Checking membership is quick for the same reason, because Python can calculate the answer:

```python
print(999_999 in range(0, 1_000_000, 3))  # True
```

**Splitting data into batches** is a classic use:

```python
data = list(range(10))
size = 4
for start in range(0, len(data), size):
    print(data[start:start + size])
```

This prints `[0, 1, 2, 3]`, then `[4, 5, 6, 7]`, then `[8, 9]`. The last batch is smaller, and slicing past the end causes no error. Models are trained on batches just like these.

**Only whole numbers are allowed.** `range(0, 1, 0.1)` is an error. Use whole numbers and divide:

```python
print([i / 10 for i in range(4)])  # [0.0, 0.1, 0.2, 0.3]
```

With NumPy, `np.linspace(0, 1, 11)` is the usual tool.
--- quiz
? What does range(3) give?
- 1, 2, 3
* 0, 1, 2
- 0, 1, 2, 3
- 3
> It starts at 0 and stops before 3.
? Which one gives 1 to 10?
- range(10)
- range(1, 10)
- range(0, 10)
* range(1, 11)
> The last number isn't included, so stop at 11.
? What does range(10, 0, -2) do?
* Counts down: 10, 8, 6, 4, 2
- Counts up in twos
- Gives an error
- Gives only 10
> The third number is the step, and a negative step goes down. Zero isn't included.

=== nested-loops
title: Nested Loops
line: A loop inside a loop, for rows and columns.
minutes: 7
tags: python, loops
needs: range
used: Going through a chessboard square by square | Building a full times table | Looking at every dot in a photo
--- simple
A loop can contain another loop. For **each** round of the outer loop, the inner loop runs **completely**.

```python
for day in ["Mon", "Tue"]:
    for meal in ["breakfast", "dinner"]:
        print(day, meal)
```

This prints:

```
Mon breakfast
Mon dinner
Tue breakfast
Tue dinner
```

Think of a clock. The minute hand goes all the way round before the hour hand moves one step.

To find how many times the inside runs, multiply: 2 days × 2 meals = 4.
--- understand
**Drawing with loops:**

```python
for row in range(3):
    for column in range(4):
        print("*", end=" ")
    print()
```

This prints 3 rows of 4 stars. The empty `print()` belongs to the outer loop, so it starts a new line after each row.

**Going through a grid.** A grid is often a list of lists:

```python
grid = [
    [1, 2, 3],
    [4, 5, 6],
]
total = 0
for row in grid:
    for number in row:
        total += number
print(total)  # 21
```

**The work grows quickly.** With 10 items in each loop, the inside runs 100 times. With 1,000 in each, it runs a million times. If your program becomes slow, look at nested loops first.

**Use clear names.** `row` and `column` are much easier to follow than `i` and `j`.

**How this connects to AI:** a photo is a grid of dots, so visiting each one needs a loop inside a loop. A 12-megapixel photo has 12 million dots. Plain Python is too slow for that, which is why image libraries do it in fast compiled code.
--- deep
**Big O in one minute.** Programmers describe how work grows with size:

| Pattern | Name | 1,000 items |
|---|---|---|
| One loop | O(n) | 1,000 steps |
| Loop inside a loop | O(n²) | 1,000,000 steps |
| Three levels | O(n³) | 1,000,000,000 steps |

**Often the inner loop can go.** This finds names in both lists by comparing every pair:

```python
a = ["Asha", "Ravi", "Meera"]
b = ["Ravi", "Meera", "John"]

both = []
for x in a:
    for y in b:
        if x == y:
            both.append(x)
print(both)  # ['Ravi', 'Meera']
```

A set does it with one loop:

```python
a = ["Asha", "Ravi", "Meera"]
b = ["Ravi", "Meera", "John"]
in_b = set(b)
print([x for x in a if x in in_b])  # ['Ravi', 'Meera']
```

With 100,000 names in each list, that's about 100 thousand steps instead of 10 billion.

**Looping over all pairs** is clearer with `itertools.product`:

```python
from itertools import product
for rate, size in product([0.1, 0.01], [16, 32]):
    print(rate, size)
```

This is how a simple **grid search** works in machine learning: try every mix of settings and keep the best. The number of mixes multiplies quickly, so people often try random mixes instead.

**Leaving both loops:** `break` ends only the inner one. The cleanest way out of both is to put them in a function and use `return`.
--- quiz
? The outer loop runs 3 times and the inner loop runs 5 times. How often does the inside run?
- 8
- 5
* 15
- 3
> Multiply: 3 × 5 = 15.
? In nested loops, which one finishes all its rounds first?
* The inner loop, for each step of the outer one
- The outer loop
- Both at the same time
- Neither
> It's like the minute hand going all the way round for each hour.
? A nested loop over 10,000 items each is slow. Why?
- Python can't count that high
* The inside runs 100 million times
- The screen can't keep up
- Lists can't hold 10,000 items
> 10,000 × 10,000 is 100 million. Look for a way to avoid the inner loop.

=== break
title: Break
line: Leave a loop early.
minutes: 5
tags: python, loops
needs: for-loop
used: Stopping a search once you find the item | Leaving a game when the player types quit | Stopping training when a model no longer improves
--- simple
`break` stops a loop **immediately**. Python jumps to the first line after the loop.

```python
for name in ["Asha", "Ravi", "Meera"]:
    print("Checking", name)
    if name == "Ravi":
        print("Found!")
        break
```

This checks Asha and Ravi, and never looks at Meera.

Think of looking for your keys. Once you find them, you stop looking. There's no reason to check the other rooms.
--- understand
**With `while True`,** `break` is how you get out:

```python
while True:
    text = input("Say something (or quit): ")
    if text == "quit":
        break
    print("You said", text)
print("Bye")
```

This shape is used in many programs that talk to a user.

**`break` ends only the closest loop.** In nested loops, the outer one continues:

```python
for row in range(2):
    for column in range(5):
        if column == 2:
            break
        print(row, column)
```

This prints `0 0`, `0 1`, `1 0` and `1 1`.

**The order of lines matters.** Anything after `break` in the same block never runs. If you want to count or save something, do it first.

**Outside a loop,** `break` is an error: `'break' outside loop`. An `if` alone isn't a loop.

**How this connects to AI:** if a model stops improving on test data, training longer can make it worse. Stopping at that moment is called **early stopping**, and in code it's an `if` with a `break`.
--- deep
**`else` on a loop** is an unusual Python feature. The `else` part runs only if the loop finished **without** `break`:

```python
for name in ["Asha", "Meera"]:
    if name == "Ravi":
        print("Found")
        break
else:
    print("Not in the list")  # Not in the list
```

It saves you from keeping a `found = False` variable. Many people find the word `else` confusing here, so read it as "no break". Add a comment when you use it.

**Often a built-in tool is clearer than a loop with break:**

```python
names = ["Asha", "Ravi", "Meera"]
print("Ravi" in names)               # True
print(any(len(n) > 4 for n in names))  # True
print(next((n for n in names if n.startswith("M")), None))  # Meera
```

`any` stops at the first match, so it's as quick as `break`. `next` gives the first match, or the default you chose.

**Early stopping, with patience.** Results jump around, so people wait for several bad rounds before stopping:

```python
losses = [0.9, 0.7, 0.6, 0.61, 0.62, 0.63]
best, bad_rounds = float("inf"), 0
for epoch, loss in enumerate(losses):
    if loss < best:
        best, bad_rounds = loss, 0
    else:
        bad_rounds += 1
        if bad_rounds == 2:
            break
print(epoch, best)  # 4 0.6
```

Keep a copy of the best model as you go. The last one isn't the best one.
--- quiz
? What does break do?
- Pauses for a second
- Skips one item
* Ends the loop straight away
- Restarts the loop
> Python continues with the first line after the loop.
? In nested loops, what does break in the inner loop end?
* Only the inner loop
- Both loops
- The whole program
- Only the outer loop
> It ends the closest loop, and the outer one moves to its next round.
? for n in [1, 2, 3, 4]: if n == 3, break, otherwise print n. What is printed?
- 1 2 3
- 3
- 1 2 4
* 1 2
> When n is 3, the loop ends before printing.

=== continue
title: Continue
line: Skip this one, and go on to the next.
minutes: 5
tags: python, loops
needs: break
used: Skipping empty lines in a file | Ignoring cancelled orders | Passing over photos that won't open
--- simple
`continue` skips the rest of **this round** and moves to the next one. The loop doesn't end.

```python
for number in range(1, 6):
    if number == 3:
        continue
    print(number)
```

This prints 1, 2, 4, 5. Only 3 is missing.

Compare the two:

- **break:** stop the whole loop.
- **continue:** skip this item only.

When you're listening to music, `break` is turning the player off. `continue` is pressing "next song".
--- understand
**It's great for skipping bad data at the start:**

```python
orders = [250, 0, 400, -1, 100]
total = 0
for amount in orders:
    if amount <= 0:
        continue
    total += amount
print(total)  # 750
```

**It keeps your code flat.** Without `continue`, each check would push the main work further in. With it, you deal with the odd cases first, and the normal work stays at the left.

**Be careful in a while loop.** This one never ends:

```
n = 0
while n < 5:
    if n == 3:
        continue      # jumps back before n changes
    n += 1
```

When `n` is 3, `continue` skips `n += 1`, so `n` stays 3 forever. Change the variable **before** the `continue`:

```python
n = 0
while n < 5:
    n += 1
    if n == 3:
        continue
    print(n)
```

A `for` loop doesn't have this problem, because it moves on by itself.

**How this connects to AI:** real datasets contain broken files and empty rows. A line like `if not text: continue` keeps one bad example from stopping the whole job.
--- deep
**Don't skip in silence.** If half your data is bad, you want to know. Count what you skip:

```python
rows = ["12", "", "abc", "7"]
good, skipped = [], 0
for row in rows:
    if not row.isdecimal():
        skipped += 1
        continue
    good.append(int(row))
print(good, "skipped:", skipped)  # [12, 7] skipped: 2
```

Quietly dropping data is a real source of wrong results in machine learning. Suppose the rows with missing income belong mostly to one group of people. Skipping them removes that group from your model, and nothing tells you.

**With try and except,** `continue` lets a long job survive a single failure:

```python
values = ["10", "x", "20"]
numbers = []
for v in values:
    try:
        n = int(v)
    except ValueError:
        print("Skipping", v)  # Skipping x
        continue
    numbers.append(n)
print(numbers)  # [10, 20]
```

Keep the `try` part small, so it catches only the error you expect.

**Sometimes a filter is clearer.** If the loop only builds a list, one line does it:

```python
orders = [250, 0, 400]
print([a for a in orders if a > 0])  # [250, 400]
```

**When not to use it.** If skipping takes one condition and the work is one line, a plain `if` is easier to read. `continue` helps most when there are several checks before a longer piece of work.
--- quiz
? What does continue do?
- Ends the loop
* Skips to the next round
- Restarts from the first item
- Ends the program
> The rest of this round is skipped, and the loop carries on.
? for n in [1, 2, 3]: if n == 2, continue, then print n. What is printed?
- 1
- 2
* 1 3
- 1 2 3
> Only the round where n is 2 gets skipped.
? Why can continue cause an endless while loop?
* It may skip the line that changes the variable
- It always runs twice
- while loops don't allow it
- It deletes the condition
> Change the variable before the continue, or use a for loop.

=== pass
title: Pass
line: A placeholder that does nothing, on purpose.
minutes: 4
tags: python, loops
needs: if-statement
used: Planning a program before writing the details | Leaving a function to finish tomorrow | Ignoring an error you expect
--- simple
Sometimes Python needs a line of code, but you have nothing to write yet. `pass` fills the gap. It does nothing.

```python
age = 20

if age >= 18:
    pass    # I'll write this part later
else:
    print("Too young")
```

Without `pass`, Python would show an error, because an `if` can't be empty.

It's like putting a "reserved" sign on a table. Nobody is sitting there yet, but the place is kept.
--- understand
**Planning with `pass`.** Write the shape of your program first, then fill it in:

```python
def load_data():
    pass

def clean_data():
    pass

def show_results():
    pass

load_data()
clean_data()
show_results()
```

This runs without errors, though it does nothing. You can now write and test one part at a time.

**A comment isn't enough.** Python ignores comments, so this is still an error:

```
if age >= 18:
    # do something later
```

**The three words that get mixed up:**

| Word | Effect |
|---|---|
| `pass` | Does nothing, and the next line runs |
| `continue` | Skips to the next round of the loop |
| `break` | Ends the loop |

See the difference:

```python
for n in [1, 2]:
    if n == 1:
        pass
    print(n)
```

This prints both 1 and 2. With `continue`, it would print only 2.

**How this connects to AI:** AI projects have clear stages, such as load, clean, train and test. Writing them as empty functions first gives you a map of the work.
--- deep
**A function with only `pass` returns `None`.** If you forget to finish it, your program may fail much later, somewhere else. For unfinished work, it's often better to fail clearly:

```python
def clean_data(rows):
    raise NotImplementedError("clean_data isn't written yet")

try:
    clean_data([])
except NotImplementedError as e:
    print(e)  # clean_data isn't written yet
```

**The most dangerous use of `pass`:**

```
try:
    save_file()
except:
    pass
```

This hides **every** error, including typing mistakes in your own code. Your user loses a file, and nobody finds out why. If you really want to ignore something, name exactly what it is:

```python
import os

try:
    os.remove("temp-file-that-may-not-exist.txt")
except FileNotFoundError:
    pass    # already gone, which is fine
```

**An alternative for that case** says what it does:

```python
from contextlib import suppress
import os

with suppress(FileNotFoundError):
    os.remove("temp-file-that-may-not-exist.txt")
```

**You'll also see `...`,** three dots, used as a placeholder. It's a real Python value called `Ellipsis`, and a line with only a value does nothing. People often use it in type descriptions, while `pass` is more common in everyday code.

**`pass` is fine for simple custom exceptions,** where the name is all you need. You'll meet that later in this module.
--- quiz
? What does pass do?
- Ends the loop
- Skips to the next item
* Nothing at all
- Checks a password
> It only fills a place where Python needs some code.
? Why not just write a comment inside an empty if?
- Comments are slow
- Comments are only for functions
- It works fine
* Python ignores comments, so the if is still empty
> Python needs at least one real line there, and pass counts as one.
? Why is except: pass a bad habit?
* It hides every error, even ones you need to see
- It makes the file bigger
- It's slower than print
- It works only on Windows
> Name the exact error you expect, and let the others show themselves.
