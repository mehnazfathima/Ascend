=== arithmetic-operators
title: Arithmetic Operators
line: Python as a calculator, plus two operators you may not know.
minutes: 7
tags: python, operators
needs: input-and-output
used: Adding tax to a bill | Splitting people into teams | Checking whether a number is even
--- simple
An **operator** is a sign that does something with values. These do maths:

| Sign | Does | Example | Answer |
|---|---|---|---|
| `+` | Add | `7 + 2` | 9 |
| `-` | Subtract | `7 - 2` | 5 |
| `*` | Multiply | `7 * 2` | 14 |
| `/` | Divide | `7 / 2` | 3.5 |
| `//` | Divide, whole part only | `7 // 2` | 3 |
| `%` | What's left over | `7 % 2` | 1 |
| `**` | Power | `7 ** 2` | 49 |

For `//` and `%`, think of sharing 7 sweets between 2 friends. Each gets **3** (`//`), and **1** is left over (`%`).
--- understand
**`/` always gives a decimal number,** even when it divides evenly:

```python
print(10 / 2)   # 5.0
print(10 // 2)  # 5
```

**`%` is more useful than it looks.** It's called **modulo**.

Is a number even? An even number leaves nothing over when divided by 2:

```python
number = 14
print(number % 2 == 0)  # True
```

Turn minutes into hours and minutes:

```python
total = 135
print(total // 60, "hours", total % 60, "minutes")  # 2 hours 15 minutes
```

**Dividing by zero** stops your program with a `ZeroDivisionError`. If a user gives you the number, check it first.

**Some of these work on text too:**

```python
print("ab" + "cd")  # abcd
print("ha" * 3)     # hahaha
```

**How this connects to AI:** a single artificial neuron is mostly `*` and `+`. It multiplies each input by a weight and adds the results.
--- deep
**Negative numbers have a catch.** `//` rounds **down**, towards the smaller number. It doesn't simply cut off the decimals:

```python
print(7 // 2)    # 3
print(-7 // 2)   # -4
print(-7 % 2)    # 1
print(int(-3.5)) # -3
```

Python keeps this rule true: `a == (a // b) * b + a % b`. The result of `%` has the same sign as `b`. That's handy for things that go round in a circle:

```python
days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
print(days[(0 - 1) % 7])  # Sun
```

C and JavaScript behave differently here, so be careful when copying code from them.

**Both answers at once:**

```python
hours, minutes = divmod(135, 60)
print(hours, minutes)  # 2 15
```

**Modulo in AI.** Training loops often report only now and then. `if step % 100 == 0` is true every 100th step.

**The `@` operator** multiplies matrices. Plain numbers don't use it, but NumPy and PyTorch do: `output = inputs @ weights`. You'll meet it in the maths module.
--- quiz
? What is 17 % 5?
- 3
* 2
- 3.4
- 85
> 5 goes into 17 three times, which makes 15, and 2 is left over.
? What does 8 / 2 give in Python?
- 4
- 8
- 2
* 4.0
> The single slash always gives a float. Use // to get 4.
? How can you check that n is even?
* n % 2 == 0
- n / 2 == 0
- n ** 2 == 0
- n + 2 == 0
> An even number leaves nothing over when you divide it by 2.

=== comparison-operators
title: Comparison Operators
line: Ask a question about two values, and get True or False.
minutes: 7
tags: python, operators
needs: arithmetic-operators
used: Checking whether a user is old enough | Checking a password | Finding the highest score
--- simple
A **comparison** asks a yes or no question. The answer is always `True` or `False`.

| Sign | Asks |
|---|---|
| `==` | Are they equal? |
| `!=` | Are they different? |
| `>` | Is the left one bigger? |
| `<` | Is the left one smaller? |
| `>=` | Bigger or equal? |
| `<=` | Smaller or equal? |

```python
age = 16
print(age >= 18)  # False
print(age == 16)  # True
```

Be careful with these two:

- One `=` **stores** a value.
- Two `==` **asks** whether values are equal.

Mixing them up is probably the most common beginner mistake in any language.
--- understand
**Text can be compared too.** It must match exactly, including capitals and spaces:

```python
print("Asha" == "asha")  # False
print("yes" == "yes ")   # False
```

When you check what someone typed, tidy it first:

```python
answer = " YES "
print(answer.strip().lower() == "yes")  # True
```

**Types matter.** A number and text are never equal:

```python
print(5 == "5")  # False
```

This is a classic bug with `input()`, which gives you text.

**Asking if something is in a range.** Python lets you write it as you would in maths:

```python
marks = 75
print(60 <= marks < 80)  # True
```

**Bigger and smaller with text** follows dictionary order, more or less:

```python
print("apple" < "banana")  # True
```

But comparing text with a number using `<` gives a `TypeError`.

**How this connects to AI:** a model often answers with a probability such as 0.83. A comparison turns that into a decision: `is_spam = score > 0.5`. That cut-off is called a **threshold**.
--- deep
**Text order is really number order.** Python compares the Unicode number of each character, and all capital letters come before small ones:

```python
print("Zebra" < "apple")  # True
print("10" < "9")         # True
```

The second line catches many people. As text, `"1"` comes before `"9"`, so `"10"` comes first. If you sort numbers stored as text, the order comes out wrong.

**Comparing lists** goes item by item and stops at the first difference:

```python
print([1, 2, 9] < [1, 3, 0])  # True
```

This gives an easy way to sort by two things: compare `(marks, name)` pairs.

**Decimals:** avoid `==` with floats. Use `math.isclose(a, b)`.

**One value that isn't equal to itself:**

```python
nan = float("nan")
print(nan == nan)  # False
```

`nan` means "not a number", and it often marks missing values in data. To find it, use `math.isnan(x)`, not `==`. In training, a loss that becomes `nan` is a well-known warning sign, often caused by a learning rate that is too high.

**Chained comparisons** such as `60 <= marks < 80` mean `60 <= marks and marks < 80`, but `marks` is worked out only once. Avoid confusing chains like `a < b > c`. They're legal and hard to read.
--- quiz
? Which one checks whether x is 10?
- x = 10
* x == 10
- x != 10
- x := 10
> Two equals signs ask a question. One stores a value.
? What is "Cat" == "cat"?
- True
- An error
* False
- "cat"
> Capital letters matter, so these are different pieces of text.
? A user types 7. Why might answer == 7 be False?
* input gives the text "7", not the number 7
- 7 is an odd number
- Python can't compare numbers
- The screen is too small
> Convert first: int(answer) == 7.

=== logical-operators
title: Logical Operators
line: Join questions together with and, or, not.
minutes: 7
tags: python, operators
needs: comparison-operators
used: Letting someone in only with a ticket and an ID | Free delivery for members or large orders | Showing a login page when the user isn't signed in
--- simple
Sometimes one question isn't enough. Three words let you combine them:

- **and:** both must be true.
- **or:** at least one must be true.
- **not:** turns the answer around.

```python
has_ticket = True
has_id = False

print(has_ticket and has_id)  # False
print(has_ticket or has_id)   # True
print(not has_id)             # True
```

Think of going to the cinema. "You need a ticket **and** an ID" is strict. "Pay by cash **or** card" is easy, because either will do.
--- understand
**All the combinations:**

| A | B | A and B | A or B |
|---|---|---|---|
| True | True | True | True |
| True | False | False | True |
| False | True | False | True |
| False | False | False | False |

**With comparisons:**

```python
age = 20
member = False
total = 1500

print(age >= 18 and total > 1000)  # True
print(member or total > 1000)      # True
```

**The mistake nearly everyone makes:**

```python
colour = "green"
print(colour == "red" or "blue")  # blue
```

You'd expect `False`. Python reads it as `(colour == "red") or ("blue")`, and non-empty text counts as true. Write the full question each time:

```python
print(colour == "red" or colour == "blue")  # False
```

Or, more simply, `colour in ("red", "blue")`.

**Use brackets when you mix `and` and `or`.** Python does `and` first, but brackets make it clear to everyone.

**How this connects to AI:** cleaning data is full of these. "Keep rows where age is over 0 **and** under 120" removes impossible values before training.
--- deep
**Python stops as soon as it knows the answer.** This is called **short-circuiting**:

- In `A and B`, if A is false, B is never looked at.
- In `A or B`, if A is true, B is never looked at.

That lets the first part protect the second:

```python
people = 0
total = 100
print(people > 0 and total / people > 10)  # False
```

There's no division by zero, because Python never gets that far. Swap the two parts, and it crashes.

**`and` and `or` return one of the values, not always True or False:**

```python
name = ""
print(name or "Guest")  # Guest
```

This is a common way to give a default. But be careful when `0` is a real answer:

```python
discount = 0
print(discount or 10)  # 10
```

Zero counts as false, so the real value is lost. Here, use `10 if discount is None else discount`.

**Simplifying `not`** (De Morgan's laws):

- `not (A and B)` is the same as `(not A) or (not B)`
- `not (A or B)` is the same as `(not A) and (not B)`

**In pandas and NumPy,** `and` and `or` don't work on whole columns. Use `&` and `|` with brackets: `df[(df.age > 0) & (df.age < 120)]`. Forgetting the brackets is a very common error.
--- quiz
? When is A and B true?
- When A is true
- When either is true
- When both are false
* Only when both are true
> With and, one False is enough to make the whole thing False.
? What is not (5 > 3)?
* False
- True
- 5
- An error
> 5 > 3 is True, and not turns it around.
? You want to accept "y" or "yes". Which is correct?
- answer == "y" or "yes"
- answer = "y" or "yes"
* answer == "y" or answer == "yes"
- answer == "y" and answer == "yes"
> Each side of or needs its own complete question.

=== assignment-operators
title: Assignment Operators
line: Shorter ways to update a variable.
minutes: 6
tags: python, operators
needs: arithmetic-operators
used: Adding points to a score | Counting how many times something happens | Adding up a shopping bill
--- simple
You already know `=`, which stores a value. Often you want to change a value using itself:

```python
score = 10
score = score + 5
```

Python has a shorter way to write the same thing:

```python
score = 10
score += 5
print(score)  # 15
```

Read `+=` as "add this to it".

The others work the same way:

| Short | Same as |
|---|---|
| `x += 3` | `x = x + 3` |
| `x -= 3` | `x = x - 3` |
| `x *= 3` | `x = x * 3` |
| `x /= 3` | `x = x / 3` |
--- understand
**Two patterns you'll use all the time**

Counting:

```python
count = 0
for word in ["cat", "dog", "cat"]:
    if word == "cat":
        count += 1
print(count)  # 2
```

Adding up:

```python
total = 0
for price in [50, 120, 30]:
    total += price
print(total)  # 200
```

In both, you must create the variable **before** the loop. `total += price` needs an old value to add to, or you'll get a `NameError`.

**It works with text too:**

```python
message = "Hello"
message += " there"
print(message)  # Hello there
```

**Other versions** exist for `//`, `%` and `**`, such as `x **= 2`.

**There's no `++` in Python.** Some languages use `x++` to add one. Here, write `x += 1`.

**Watch the order of the signs.** `x =+ 5` isn't an error. It just sets `x` to positive 5.

**How this connects to AI:** at its heart, training a model is one line like this, repeated many times: `weight -= learning_rate * gradient`. It moves each weight slightly in a better direction.
--- deep
**For lists, `+=` isn't quite the same as writing it out.** It changes the existing list instead of making a new one:

```python
a = [1, 2]
b = a
b += [3]
print(a)  # [1, 2, 3]

a = [1, 2]
b = a
b = b + [3]
print(a)  # [1, 2]
```

In the first case, both names still share one list. In the second, `b` gets a new list. If a function uses `+=` on a list you gave it, your original list changes too.

NumPy arrays and PyTorch tensors behave in a similar way. Changing them in place saves memory but can affect other names that share the data.

**Building long text in a loop** with `+=` can be slow, because text can't be changed and Python may copy it each time. Collect the pieces and join them once:

```python
parts = []
for i in range(3):
    parts.append(str(i))
print("-".join(parts))  # 0-1-2
```

**The walrus operator, `:=`,** stores a value and uses it in the same line:

```python
text = "a long message"
if (n := len(text)) > 10:
    print(n)  # 14
```

It's handy for avoiding repeated work, but use it only where it makes the code easier to read.
--- quiz
? x = 8, then x -= 3. What is x?
* 5
- 11
- 3
- -3
> x -= 3 means x = x - 3.
? How do you add one to count in Python?
- count++
- count =+ 1
* count += 1
- add count 1
> Python has no ++. And =+ 1 would just set count to 1.
? Why must total = 0 come before a loop that uses total += price?
- Loops run only with zeros
* += needs an old value to add to
- It makes the loop faster
- It isn't needed
> Without it, total doesn't exist yet, and you get a NameError.

=== identity-operators
title: Identity Operators
line: Are these two things equal, or are they the very same thing?
minutes: 6
tags: python, operators
needs: comparison-operators
used: Checking whether a value is missing | Finding out why two lists change together | Checking whether a function returned anything
--- simple
Imagine two identical red pens. They look the same, but they're two separate pens.

Python has two different questions for this:

- `==` asks: do they **look the same**?
- `is` asks: are they **the same object**?

```python
pen1 = ["red"]
pen2 = ["red"]

print(pen1 == pen2)  # True
print(pen1 is pen2)  # False
```

There's also `is not`, which asks the opposite.

Most of the time you want `==`. The main use for `is` is checking for `None`:

```python
winner = None
print(winner is None)  # True
```
--- understand
**When two names point to one object,** `is` gives `True`:

```python
a = [1, 2]
b = a          # another name for the same list
c = [1, 2]     # a new list that looks the same

print(a is b)  # True
print(a is c)  # False
print(a == c)  # True
```

So changing `b` also changes `a`, but never `c`.

**A simple rule**

| You want to check | Use |
|---|---|
| Whether values are equal | `==` |
| Whether something is `None` | `is None` or `is not None` |

**Why check for None?** Many tools return `None` to say "nothing found":

```python
phone_book = {"Asha": "98765"}
number = phone_book.get("Ravi")

if number is None:
    print("No number saved")  # No number saved
```

**Don't use `is` for numbers or text.** It sometimes seems to work, and then it fails later. Newer versions of Python warn you about it.

**How this connects to AI:** datasets and settings are full of missing values. `if value is None` separates "nothing was given" from "the value is 0", and those mean very different things.
--- deep
Each object has an identity number. `a is b` is true when `id(a) == id(b)`.

**Why `is` seems to work for small numbers.** Standard Python keeps one shared copy of each whole number from -5 to 256, and it reuses some short text too. So `is` may give `True` for 100 and `False` for 1000. It's an internal shortcut to save memory, not a promise, and it can change between versions.

**Why `is None` is better than `== None`.** There's only ever one `None` object, so `is` is exact. `==` can be redefined by a class. In NumPy and pandas, `data == None` compares every item separately and gives back a whole array, which isn't what you want in an `if`.

**A famous trap: default values that are shared.**

```python
def add_item(item, basket=[]):
    basket.append(item)
    return basket

print(add_item("pen"))   # ['pen']
print(add_item("book"))  # ['pen', 'book']
```

The default list is created once and reused on every call. The standard fix uses `is None`:

```python
def add_item(item, basket=None):
    if basket is None:
        basket = []
    basket.append(item)
    return basket

print(add_item("pen"))   # ['pen']
print(add_item("book"))  # ['book']
```
--- quiz
? What does is check?
- Whether two values look the same
- Whether a number is whole
* Whether two names point to the same object
- Whether a variable is text
> Use == to ask whether the values are equal.
? What is the best way to check for None?
- x == 0
- x = None
- x == "None"
* x is None
> There's only one None in Python, so is gives an exact answer.
? a = [1, 2] and b = [1, 2]. What is a is b?
- True
* False
- An error
- [1, 2]
> They look equal, but they're two separate lists.

=== membership-operators
title: Membership Operators
line: Is this inside that?
minutes: 6
tags: python, operators
needs: comparison-operators
used: Checking whether a username is taken | Finding a word in a message | Checking for an allowed file type
--- simple
The word `in` asks whether something is inside something else:

```python
fruits = ["apple", "mango", "banana"]

print("mango" in fruits)      # True
print("grape" in fruits)      # False
print("grape" not in fruits)  # True
```

It's like looking at a guest list at the door: is this name on it?

It works on text as well:

```python
print("cat" in "a black cat")  # True
```

Python code often reads like a sentence, and `in` is one of the best examples.
--- understand
**What `in` looks at depends on the type:**

| Type | `in` checks |
|---|---|
| List, tuple, set | The items |
| Text | Any piece of the text |
| Dictionary | The **keys**, not the values |

```python
ages = {"Asha": 15, "Ravi": 16}
print("Asha" in ages)       # True
print(15 in ages)           # False
print(15 in ages.values())  # True
```

**Replace long questions.** Instead of this:

```python
answer = "yes"
if answer == "y" or answer == "yes" or answer == "ok":
    print("Great")
```

write this:

```python
if answer in ("y", "yes", "ok"):
    print("Great")
```

**Be careful with text.** `in` finds pieces inside other words, and capitals matter:

```python
print("art" in "party")  # True
print("Cat" in "a cat")  # False
```

**Don't confuse it with the `in` of a for loop.** `for x in items` goes through the items. `x in items` by itself asks a question.

**How this connects to AI:** before language models, simple filters worked like this: `if "free money" in message`. They break easily, which is one reason machine learning took over.
--- deep
**Speed depends on the type.** To search a list, Python checks items one by one. To search a set or dictionary, it jumps almost straight to the place:

| Type | Time for a million items |
|---|---|
| List, tuple | Up to a million checks |
| Set, dictionary | About one check |

If you test membership many times, make a set first:

```python
banned = ["spam1", "spam2", "spam3"]
banned_set = set(banned)
print("spam2" in banned_set)  # True
```

With a small list, the difference doesn't matter. With 100,000 names checked against 100,000 others, it can be the difference between under a second and many minutes.

This speed comes from **hashing**: Python turns a value into a number that says where to look. Only values that can't change can be hashed, so a list can't go inside a set.

**Finding whole words.** To match "art" but not "party", split the text first:

```python
print("art" in "modern art class".split())  # True
print("art" in "party time".split())        # False
```

For harder patterns, use the `re` module.

**A quiet pitfall:** the empty text is inside every text, so `"" in "hello"` is `True`. If a search box is left empty, your filter may match everything.
--- quiz
? What is "a" in "banana"?
* True
- False
- 3
- An error
> in asks whether it appears at all. To count it, use "banana".count("a").
? What does in check in a dictionary?
- The values
- Both keys and values
- The number of items
* The keys
> To look at the values, use in my_dict.values().
? Which is a shorter way to write x == 1 or x == 2?
- x in 1, 2
* x in (1, 2)
- x == (1, 2)
- x is 1 or 2
> Put the choices in a group and ask whether x is one of them.

=== operator-precedence
title: Operator Precedence
card: Order of Operations
line: Which part Python works out first.
minutes: 6
tags: python, operators
needs: logical-operators
used: Working out an average correctly | Adding tax after a discount | Writing conditions that mean what you think
--- simple
What is `2 + 3 * 4`?

Python multiplies first, so the answer is **14**, not 20. It follows the same order you learned in maths.

```python
print(2 + 3 * 4)    # 14
print((2 + 3) * 4)  # 20
```

**Brackets always go first.** If you want something done first, put it in brackets.

A simple habit: when you're not sure, add brackets. They cost nothing, and they help the next person who reads your code.
--- understand
**The order, from first to last:**

| Order | Operators |
|---|---|
| 1 | `( )` brackets |
| 2 | `**` power |
| 3 | `-x` negative sign |
| 4 | `*` `/` `//` `%` |
| 5 | `+` `-` |
| 6 | `==` `!=` `<` `>` `<=` `>=` `in` `is` |
| 7 | `not` |
| 8 | `and` |
| 9 | `or` |

When two have the same rank, Python goes from left to right:

```python
print(20 - 5 - 3)   # 12
print(100 / 10 * 2) # 20.0
```

**The average mistake:**

```python
print(80 + 90 + 100 / 3)    # 203.33333333333334
print((80 + 90 + 100) / 3)  # 90.0
```

Only the 100 was divided in the first one.

**Mixing `and` and `or`:**

```python
member = True
sunday = False
paid = False
print(member or sunday and paid)    # True
print((member or sunday) and paid)  # False
```

`and` goes before `or`, so the meaning changes completely.

**How this connects to AI:** formulas such as `(value - mean) / spread`, used to scale data, depend on their brackets. Without them, you get a wrong answer and no error.
--- deep
**Power works from right to left.** It's the main exception:

```python
print(2 ** 3 ** 2)    # 512
print((2 ** 3) ** 2)  # 64
```

Python works out `3 ** 2` first, then `2 ** 9`.

**The negative sign trap:**

```python
print(-3 ** 2)    # -9
print((-3) ** 2)  # 9
```

Power is stronger than the minus sign, so Python squares 3 and then makes it negative. If a formula squares a negative number, use brackets.

**`not` is weaker than comparisons,** so `not a == b` means `not (a == b)`. For "isn't in", write `x not in y`, which reads better than `not x in y`.

**Precedence isn't the same as order of running.** Precedence decides how things are grouped. Python still looks at the pieces from left to right, and `and`/`or` may skip the right side entirely.

**`&` and `|` are different.** They're stronger than comparisons. That's why pandas filters need brackets:

```
df[df.age > 18 & df.city == "Pune"]      wrong grouping
df[(df.age > 18) & (df.city == "Pune")]  correct
```

**For long formulas, use steps instead of clever brackets:**

```python
price, discount, tax_rate = 1000, 100, 0.18
after_discount = price - discount
tax = after_discount * tax_rate
print(after_discount + tax)  # 1062.0
```

Each name explains a step, and you can print any of them to find a mistake.
--- quiz
? What is 10 - 2 * 3?
- 24
- 12
* 4
- 16
> Multiply first: 2 * 3 is 6, and 10 - 6 is 4.
? How do you make Python add before it multiplies?
* Use brackets: (2 + 3) * 4
- Write the + in capitals
- Put add at the start
- It isn't possible
> Brackets always go first.
? You want the average of 4 and 8. Which is correct?
- 4 + 8 / 2
- 4 / 2 + 8
- 4 + (8 / 2)
* (4 + 8) / 2
> Without brackets around the sum, only the 8 is divided.

=== if-statement
title: if
line: Do something only when a condition is true.
minutes: 7
tags: python, decisions
needs: logical-operators
used: Giving a discount on big orders | Warning about a weak password | Skipping missing data
--- simple
So far, your programs ran every line. `if` lets them make a choice.

```python
temperature = 38

if temperature > 35:
    print("It's very hot")
    print("Drink some water")

print("Have a nice day")
```

Read it like English: **if** the temperature is above 35, do these things.

Two details matter:

- The line ends with a **colon** `:`.
- The lines that belong to the `if` are **pushed in by four spaces**.

The last line isn't pushed in, so it runs every time.
--- understand
**Indentation is how Python knows what belongs to the if.** Compare:

```python
score = 10

if score > 50:
    print("You won")
    print("New record")
```

Nothing prints. Now move one line:

```python
score = 10

if score > 50:
    print("You won")
print("New record")  # New record
```

The last line is outside the `if`, so it always runs. One small change gives a completely different program.

**Common errors**

| Message | Cause |
|---|---|
| `expected ':'` | You forgot the colon |
| `expected an indented block` | The next line isn't pushed in |
| `unindent does not match` | The spaces don't line up |

VS Code adds the spaces for you when you press Enter after a colon.

**You can check several things:**

```python
age = 20
has_ticket = True
if age >= 18 and has_ticket:
    print("Welcome")  # Welcome
```

**How this connects to AI:** a traditional program is a person writing many `if` rules. Machine learning was created for problems where nobody could write enough rules, such as recognising a face.
--- deep
**Truthiness.** An `if` doesn't need a comparison. Any value works. These count as false: `0`, `0.0`, `""`, `[]`, `{}`, `None` and `False`. Almost everything else counts as true.

```python
basket = []
if not basket:
    print("Your basket is empty")  # Your basket is empty
```

This is the usual Python style for "is it empty?". But if `0` is a valid value, ask exactly what you mean:

```python
discount = 0
if discount is not None:
    print("A discount was set")  # A discount was set
```

**Don't compare with True.** Write `if is_ready:` instead of `if is_ready == True:`.

**Guard clauses.** Deal with problems first and leave early. The main work then stays simple:

```python
def average(numbers):
    if not numbers:
        return None
    return sum(numbers) / len(numbers)

print(average([]))      # None
print(average([4, 8]))  # 6.0
```

**Check the edges.** Many bugs hide where a condition changes. If the rule is "free delivery from ₹500", is it `>` or `>=`? Test 499, 500 and 501. Professionals call this **boundary testing**, and it finds a surprising number of mistakes.
--- quiz
? What must come at the end of an if line?
- A full stop
* A colon
- A question mark
- A semicolon
> For example: if age > 18:
? Which lines belong to an if?
- All the lines after it
- Only lines in capitals
- Lines that start with then
* The lines pushed in beneath it
> The first line that isn't pushed in is outside the if.
? marks = 30 and the code says if marks > 40: print("Pass"). What happens?
* Nothing is printed
- It prints Pass
- It prints Fail
- There's an error
> The condition is false, so Python skips the print.

=== if-else
title: if-else
line: One thing when it's true, another when it isn't.
minutes: 7
tags: python, decisions
needs: if-statement
used: Pass or fail | Correct or wrong password | Giving a grade from marks
--- simple
`else` gives your program a second path:

```python
age = 15

if age >= 18:
    print("You can vote")
else:
    print("Not old enough yet")
```

Exactly **one** of the two runs. Never both, and never neither.

Think of a fork in the road. You have to go left or right.

When there are more than two choices, add `elif`, short for "else if":

```python
marks = 72

if marks >= 80:
    print("A")
elif marks >= 60:
    print("B")
else:
    print("C")
```

This prints B.
--- understand
**Python checks from top to bottom and stops at the first true one.** So order matters:

```python
marks = 95

if marks >= 40:
    print("Pass")
elif marks >= 80:
    print("Distinction")
```

This prints `Pass`, even with 95 marks. The first test was already true, so Python never looked at the second. Put the highest mark first.

**`else` has no condition.** It catches everything left over. Writing `else marks < 40:` is an error.

**elif or a new if?** They aren't the same:

```python
n = 15

if n % 3 == 0:
    print("Divides by 3")
if n % 5 == 0:
    print("Divides by 5")
```

Two separate `if`s can both run. With `elif`, only the first would. Use `elif` when only one answer should win.

**Short form** for simple choices:

```python
age = 15
ticket = "child" if age < 12 else "adult"
print(ticket)  # adult
```

**How this connects to AI:** a **decision tree** is a machine learning model made of if-else questions. The computer works out the questions from data, so nobody has to write them.
--- deep
**Use order to avoid repeating yourself.** Beginners often write:

```
elif marks >= 60 and marks < 80:
```

If the line above already dealt with 80 and more, `marks < 80` is always true here. Leave it out.

**When a chain only looks something up, use a dictionary:**

```python
prices = {"small": 80, "medium": 120, "large": 160}
size = "medium"
print(prices.get(size, "Unknown size"))  # 120
```

It's shorter, and adding a size doesn't add code.

**Bad input is a real case.** What should a grade program do with 150 marks, or -5? Deal with those first:

```python
def grade(marks):
    if not 0 <= marks <= 100:
        return "Invalid"
    if marks >= 80:
        return "A"
    if marks >= 60:
        return "B"
    return "C"

print(grade(150))  # Invalid
print(grade(80))   # A
```

Because each `return` leaves the function, `elif` isn't needed here.

**Keep the short form short.** `a if x else b` is good for choosing between two values. Putting one inside another is legal but hard to read.

**`else` also works with loops and with `try`,** where it has a different meaning. You'll see both later in this module.
--- quiz
? In an if-else, how many of the two parts run?
- Both
- Neither
* Exactly one
- It depends on the computer
> If the condition is true, the first part runs. Otherwise, the else part runs.
? What does elif mean?
* Otherwise, check this condition
- End the program
- Repeat the if
- Ignore the if
> It's checked only when everything above it was false.
? Your grade code gives everyone a Pass and never a Distinction. What is the likely cause?
- The computer is slow
- The marks are stored as decimals
- else is missing
* The easier condition is checked first
> Python stops at the first true condition, so put marks >= 80 before marks >= 40.

=== nested-if
title: Nested if
line: A question inside another question.
minutes: 6
tags: python, decisions
needs: if-else
used: Checking the password only if the username exists | Asking for a licence only if someone is old enough | A quiz that depends on the last answer
--- simple
An `if` can go inside another `if`. This is called **nesting**.

```python
age = 20
has_licence = False

if age >= 18:
    if has_licence:
        print("You can drive")
    else:
        print("Get a licence first")
else:
    print("You're too young to drive")
```

Think of two doors, one after the other. You reach the second only after getting through the first.

Each level is pushed in by four more spaces. That's how Python knows which `else` belongs to which `if`.
--- understand
**Nesting or `and`?** If you only care whether **both** are true, use `and`:

```python
age = 20
has_licence = True

if age >= 18 and has_licence:
    print("You can drive")  # You can drive
```

Use nesting when you want a **different message** for each problem, as in the first example.

**Follow the else.** An `else` belongs to the `if` at the same indentation:

```python
logged_in = True
admin = False

if logged_in:
    if admin:
        print("Admin page")
    else:
        print("Home page")
else:
    print("Please log in")
```

This prints `Home page`. If you moved the first `else` back by four spaces, the meaning would change.

**Too many levels are hard to read.** With three or more, ask whether you can:

- join conditions with `and`
- deal with problem cases first
- move part of it into a function

**How this connects to AI:** decision trees nest their questions in the same way. If you let one grow too deep, it starts memorising the training data instead of learning a general pattern. That's called **overfitting**.
--- deep
**Flatten with guard clauses.** Deep nesting often looks like this:

```python
def withdraw(balance, amount, active):
    if active:
        if amount > 0:
            if amount <= balance:
                return balance - amount
            else:
                return "Not enough money"
        else:
            return "Invalid amount"
    else:
        return "Account closed"
```

To understand the last line, you have to remember the first. Turn the questions around and leave early:

```python
def withdraw(balance, amount, active):
    if not active:
        return "Account closed"
    if amount <= 0:
        return "Invalid amount"
    if amount > balance:
        return "Not enough money"
    return balance - amount

print(withdraw(500, 200, True))  # 300
print(withdraw(500, 900, True))  # Not enough money
```

Both do exactly the same thing. In the second, each problem sits next to its message, and the normal case is at the bottom.

Returning text for errors and a number for success keeps this example simple. In real code, raise an exception instead, so nobody mistakes the text for a balance. You'll learn how in the section on exceptions.

**Count the paths.** Three yes/no questions can give up to eight combinations. That's why deeply nested code is hard to test. Tools can measure this and call it **cyclomatic complexity**.
--- quiz
? What is a nested if?
- An if that never runs
- An if with no colon
* An if inside another if
- Two programs joined together
> The inner question is asked only when the outer one is true.
? How does Python match an else to its if?
- By its colour
* By its indentation
- It picks the first if in the file
- By its length
> An else lines up with the if it belongs to.
? You show the same message unless both conditions are true. What is simplest?
* One if using and
- Five nested ifs
- Two separate programs
- A loop
> Nesting helps when each failed question needs its own message.

=== match-case
title: Match Case
line: A tidy way to choose between many options.
minutes: 7
tags: python, decisions
needs: if-else
used: A menu with several choices | Handling commands in a game | Reacting to different types of message
--- simple
When you compare one value with many options, a long list of `elif`s gets messy. `match` is tidier:

```python
day = "sat"

match day:
    case "sat" | "sun":
        print("Weekend")
    case "fri":
        print("Almost there")
    case _:
        print("Work day")
```

This prints `Weekend`.

- Python compares the value with each `case`, from top to bottom.
- `|` means "or".
- `_` means "anything else", like `else`.

It's like a vending machine. You press one button, and it finds the matching item.

`match` needs Python 3.10 or newer.
--- understand
**A simple menu:**

```python
choice = "2"

match choice:
    case "1":
        print("Start game")
    case "2":
        print("Load game")
    case "3":
        print("Quit")
    case _:
        print("Please choose 1, 2 or 3")
```

Only one case runs. Python doesn't continue into the next one, so there's no need for `break`, as there is in some other languages.

**Always include `case _`** unless you're sure you've covered everything. Without it, an unexpected value does nothing at all, and you may not notice.

**Add a condition with `if`:**

```python
marks = 85

match marks:
    case 100:
        print("Perfect")
    case m if m >= 80:
        print("Distinction")
    case _:
        print("Keep going")
```

This prints `Distinction`.

**Which one to use?**

| Situation | Best choice |
|---|---|
| Ranges such as `marks >= 80` | `if` / `elif` |
| One value, many exact options | `match` |
| Only looking up a value | A dictionary |

**How this connects to AI:** when an AI agent decides to use a tool, your code gets the tool's name and must run the right function. `match` suits that well.
--- deep
**`match` is more than a tidy elif.** It can look at the **shape** of data and pull pieces out. This is called **structural pattern matching**:

```python
def run(command):
    match command.split():
        case ["go", direction]:
            return f"Walking {direction}"
        case ["take", *items]:
            return f"Taking {len(items)} things"
        case _:
            return "I don't understand"

print(run("go north"))       # Walking north
print(run("take lamp key"))  # Taking 2 things
```

`direction` isn't compared with anything. It **captures** whatever is there.

**It works on dictionaries too:**

```python
event = {"type": "message", "text": "hi", "time": 5}

match event:
    case {"type": "message", "text": text}:
        print(text)  # hi
    case {"type": "error"}:
        print("Something failed")
```

Extra keys are ignored.

**The big trap: a plain name always matches.**

```
RED = "red"
match colour:
    case RED:      # doesn't compare! It stores colour in RED
        ...
```

Python treats a simple name as something to capture. If you put such a case before others, you get a `SyntaxError`, because the later ones could never run. To compare with a stored value, write the value itself or use a name with a dot, such as `Colour.RED`.

`match` and `case` are only special in this position, so old code that uses `match` as a variable name still works.
--- quiz
? What does case _: mean?
- A blank line
- An error
* Anything that didn't match above
- The number zero
> It's the "everything else" case, like else.
? What does case "y" | "yes": match?
* Either y or yes
- Both at the same time
- Only y
- The text "y|yes"
> Inside a case, | means or.
? When is if / elif a better choice than match?
- When there are many exact options
- Never
- When you use text
* When you check ranges such as marks >= 80
> match is best for one value with exact options. Ranges read better with if.
