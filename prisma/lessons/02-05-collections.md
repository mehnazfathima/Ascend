=== lists
title: Lists
line: Many values, in order, under one name.
minutes: 8
tags: python, collections
needs: for-loop, string-indexing
used: A shopping list | The marks of a whole class | A conversation with a chatbot
--- simple
A **list** holds many values in order. Use square brackets and commas:

```python
fruits = ["apple", "mango", "banana"]

print(fruits[0])    # apple
print(len(fruits))  # 3
```

Think of a shopping list on paper. You can read any line, add one, cross one out or change one:

```python
fruits.append("grape")     # add at the end
fruits[1] = "orange"       # change
fruits.remove("banana")    # take out
print(fruits)  # ['apple', 'orange', 'grape']
```

Counting starts at 0, just as with strings. Unlike a string, a list **can** be changed.
--- understand
**The tools you'll use most:**

| Code | What it does |
|---|---|
| `a.append(x)` | Adds x at the end |
| `a.insert(0, x)` | Adds x at a position |
| `a.remove(x)` | Removes the first x |
| `a.pop()` | Removes the last item and gives it to you |
| `a.sort()` | Sorts the list itself |
| `sorted(a)` | Gives a new sorted list |
| `sum(a)`, `max(a)`, `min(a)` | Total, biggest, smallest |

**Slicing works as it does with strings:**

```python
numbers = [10, 20, 30, 40]
print(numbers[1:3])  # [20, 30]
print(numbers[-1])   # 40
```

**A very common mistake:**

```python
numbers = [3, 1, 2]
numbers = numbers.sort()
print(numbers)  # None
```

`sort()` changes the list and gives back `None`. Write `numbers.sort()` on its own line, or `numbers = sorted(numbers)`.

**append or extend?**

```python
a = [1, 2]
a.append([3, 4])
print(a)  # [1, 2, [3, 4]]

b = [1, 2]
b.extend([3, 4])
print(b)  # [1, 2, 3, 4]
```

**How this connects to AI:** a chat with an AI model is stored as a list of messages. Each turn, your code appends the new message and sends the whole list, because the model itself doesn't remember earlier requests.
--- deep
**Two names, one list:**

```python
a = [1, 2]
b = a
c = a.copy()
a.append(3)
print(b)  # [1, 2, 3]
print(c)  # [1, 2]
```

**A copy is only one level deep.** Lists inside it are still shared. Use `copy.deepcopy` when you need everything separate. The same thing causes a famous bug when making a grid:

```python
grid = [[0] * 3] * 2
grid[0][0] = 9
print(grid)  # [[9, 0, 0], [9, 0, 0]]
```

Both rows are the same list. Make each row separately:

```python
grid = [[0] * 3 for _ in range(2)]
grid[0][0] = 9
print(grid)  # [[9, 0, 0], [0, 0, 0]]
```

**Sorting by your own rule:**

```python
words = ["banana", "fig", "apple"]
print(sorted(words, key=len))  # ['fig', 'apple', 'banana']
```

Python's sort is **stable**: items that tie keep their original order.

**What's quick and what's slow:**

| Action | Speed |
|---|---|
| `a[i]`, `a.append(x)`, `a.pop()` | Fast |
| `a.insert(0, x)`, `a.pop(0)` | Slow on long lists, because everything moves |
| `x in a` | Slow on long lists |

If you often remove from the front, use `collections.deque`.

**Lists and NumPy arrays** look similar, but `[1, 2] * 2` gives `[1, 2, 1, 2]`, while an array gives `[2, 4]`. For maths on many numbers, use arrays.
--- quiz
? a = [5, 6, 7]. What is a[1]?
- 5
* 6
- 7
- 1
> Counting starts at 0, so index 1 is the second item.
? How do you add "tea" to the end of a list called items?
- items.add("tea")
- items + "tea"
- append(items, "tea")
* items.append("tea")
> append belongs to the list, so it comes after the dot.
? nums = [3, 1], then nums = nums.sort(). What is nums?
* None
- [1, 3]
- [3, 1]
- An error
> sort() changes the list itself and returns None. Don't store its result.

=== tuples
title: Tuples
line: A group of values that stays as it is.
minutes: 6
tags: python, collections
needs: lists
used: A point on a map | The width and height of a photo | Returning two answers from a function
--- simple
A **tuple** is like a list that can't be changed. Use round brackets:

```python
point = (10, 20)
print(point[0])  # 10
```

Trying to change it gives an error:

```
point[0] = 99
TypeError: 'tuple' object does not support item assignment
```

Why would you want that? Some things belong together and shouldn't change by accident, such as a date of birth or a place on a map.

Think of a list as a whiteboard and a tuple as a printed page. You can read both, but only one is meant to be changed.
--- understand
**Unpacking** is the best part. You can split a tuple into variables in one line:

```python
point = (10, 20)
x, y = point
print(x)  # 10
print(y)  # 20
```

The number of names must match the number of values, or you'll get a `ValueError`.

**You've already used tuples:**

```python
a, b = 1, 2
a, b = b, a
print(a, b)  # 2 1
```

**Functions use them to give back several answers:**

```python
def min_and_max(numbers):
    return min(numbers), max(numbers)

low, high = min_and_max([4, 9, 2])
print(low, high)  # 2 9
```

**A tuple with one item needs a comma:**

```python
print(type((5)))   # <class 'int'>
print(type((5,)))  # <class 'tuple'>
```

It's the comma that makes the tuple, not the brackets.

**List or tuple?**

| Use a list | Use a tuple |
|---|---|
| Many of the same kind of thing | A fixed group with different meanings |
| It grows and shrinks | It stays the same |
| Names of students | (name, age, city) |

**How this connects to AI:** the shape of data is given as a tuple. `(1000, 28, 28)` means 1,000 images, each 28 dots high and 28 wide.
--- deep
**Tuples can be dictionary keys.** Lists can't, because a key must not change:

```python
board = {}
board[(0, 2)] = "X"
print(board[(0, 2)])  # X
```

**"Can't change" has a limit.** The tuple always holds the same objects, but an object inside it may still change:

```python
t = (1, [2, 3])
t[1].append(4)
print(t)  # (1, [2, 3, 4])
```

A tuple like this can't be a dictionary key.

**Collecting the rest with a star:**

```python
first, *middle, last = [1, 2, 3, 4, 5]
print(middle)  # [2, 3, 4]
```

**When positions get confusing, give them names.** What does `row[3]` mean? A **NamedTuple** answers that:

```python
from typing import NamedTuple

class Student(NamedTuple):
    name: str
    marks: int

s = Student("Asha", 91)
print(s.name, s.marks)  # Asha 91
print(s[1])             # 91
```

If you also want to change the values, use a **dataclass**. You'll meet it in the section on objects.

**Sorting by more than one thing** works nicely, because tuples are compared item by item:

```python
students = [("Ravi", 80), ("Asha", 91), ("Meera", 80)]
print(sorted(students, key=lambda s: (-s[1], s[0])))
# [('Asha', 91), ('Meera', 80), ('Ravi', 80)]
```

Highest marks come first, and ties go in alphabetical order.

**Shape errors** are among the most common in deep learning. When you see one, print `x.shape` before and after each step, and read the tuples.
--- quiz
? What is the main difference between a tuple and a list?
- A tuple holds only numbers
- A tuple has no order
* A tuple can't be changed
- A tuple is always longer
> Both keep their order. Only the list can be changed.
? x, y = (3, 7). What is y?
- 3
* 7
- (3, 7)
- An error
> Unpacking gives the first value to x and the second to y.
? Which one is a tuple with one item?
* (5,)
- (5)
- [5]
- {5}
> The comma makes the tuple. (5) is just the number 5.

=== sets
title: Sets
line: A collection with no repeats.
minutes: 6
tags: python, collections
needs: lists
used: Counting how many different people visited | Finding friends you share with someone | Removing repeated email addresses
--- simple
A **set** holds values with **no repeats**. If you add the same thing twice, it's kept once.

```python
visitors = {"Asha", "Ravi", "Asha"}
print(len(visitors))  # 2
```

Think of a class register. Each name appears once, however many times that person walks through the door.

The quickest way to remove repeats from a list is to turn it into a set:

```python
numbers = [1, 2, 2, 3, 3, 3]
print(len(set(numbers)))  # 3
```

A set has **no order**, so there's no first item, and `visitors[0]` gives an error.
--- understand
**Changing a set:**

```python
tags = {"python", "ai"}
tags.add("data")
tags.discard("ai")
print(sorted(tags))  # ['data', 'python']
```

`discard` doesn't mind if the item is missing. `remove` gives an error.

**Comparing groups** is where sets shine:

```python
cricket = {"Asha", "Ravi", "Meera"}
chess = {"Ravi", "John"}

print(sorted(cricket & chess))  # ['Ravi']
print(sorted(cricket | chess))  # ['Asha', 'John', 'Meera', 'Ravi']
print(sorted(cricket - chess))  # ['Asha', 'Meera']
```

| Sign | Means |
|---|---|
| `&` | In both |
| `\|` | In either |
| `-` | In the first but not the second |

**An empty set** is `set()`, not `{}`. Empty curly brackets make a dictionary:

```python
print(type({}))  # <class 'dict'>
```

**Checking with `in` is very fast,** even with a million items. If you check the same group many times, use a set.

**How this connects to AI:** the **vocabulary** of a text is the set of different words in it. Sets are also the simplest way to check that no example appears in both the training data and the test data.
--- deep
**Removing repeats but keeping the order.** A set loses the order, but a dictionary keeps it:

```python
names = ["Ravi", "Asha", "Ravi", "Meera"]
print(list(dict.fromkeys(names)))  # ['Ravi', 'Asha', 'Meera']
```

**What can go in a set?** Only values that can't change: numbers, strings and tuples of those. `{[1, 2]}` gives `TypeError: unhashable type: 'list'`. Use a tuple instead. If you need a set inside a set, use `frozenset`.

**Equal means one copy.** These three are equal to Python, so only one stays:

```python
print(len({1, 1.0, True}))  # 1
```

**Order can change between runs.** For strings, Python mixes a random number into its hashing each time it starts. This protects servers from a type of attack. So don't write code or tests that depend on the order of a set. Use `sorted()` whenever the order matters, for example when you give each word in a vocabulary a number. Otherwise, a saved model may match the wrong words the next time you run it.

**Testing for leakage:**

```python
train = {"a.jpg", "b.jpg", "c.jpg"}
test = {"c.jpg", "d.jpg"}
overlap = train & test
print(overlap)  # {'c.jpg'}
```

If `overlap` isn't empty, the model has already seen some of the test examples, so its score will look better than it really is. This is **data leakage**. Near-copies, such as the same photo in a new size, also leak, and a simple set won't find those.

**Is one group inside another?** `a <= b` is true when everything in `a` is also in `b`. It's handy for checking required fields: `{"name", "email"} <= set(form)`.
--- quiz
? What is len({1, 1, 2})?
- 3
- 1
- 4
* 2
> Repeats are kept only once, so the set is {1, 2}.
? How do you find items that are in both a and b?
* a & b
- a + b
- a - b
- a | b
> & gives what the two sets share. | gives everything in either.
? Why does my_set[0] fail?
- Sets start at 1
- The set is empty
* A set has no order, so there's no first item
- You need round brackets
> Use a list if positions matter.

=== dictionaries
title: Dictionaries
line: Look up a value by its name.
minutes: 8
tags: python, collections
needs: lists
used: Contacts on a phone | A player's profile in a game | The answer you get back from a web service
--- simple
A **dictionary** stores pairs: a **key** and its **value**.

```python
ages = {"Asha": 15, "Ravi": 16}
print(ages["Asha"])  # 15
```

In a real dictionary, you look up a word to find its meaning. Here, you look up a key to find its value. You don't need to know the position, only the key.

Add or change a pair like this:

```python
ages["Meera"] = 14   # new
ages["Asha"] = 16    # changed
print(ages)  # {'Asha': 16, 'Ravi': 16, 'Meera': 14}
```

Each key appears only once. If you use it again, the new value replaces the old.
--- understand
**A missing key** gives a `KeyError`. Use `.get()` when you aren't sure:

```python
ages = {"Asha": 15}
print(ages.get("John"))     # None
print(ages.get("John", 0))  # 0
```

The second value is what you get when the key is missing.

**Going through a dictionary:**

```python
prices = {"pen": 10, "book": 65}
for item, price in prices.items():
    print(item, "costs", price)
```

| Code | Gives |
|---|---|
| `d.keys()` | The keys |
| `d.values()` | The values |
| `d.items()` | Both, in pairs |
| `"pen" in d` | Is this key there? |
| `del d["pen"]` | Removes the pair |

**Counting things** is a classic use:

```python
counts = {}
for letter in "banana":
    counts[letter] = counts.get(letter, 0) + 1
print(counts)  # {'b': 1, 'a': 3, 'n': 2}
```

**Dictionaries inside dictionaries:**

```python
student = {"name": "Asha", "marks": {"maths": 91, "art": 78}}
print(student["marks"]["maths"])  # 91
```

**How this connects to AI:** a chat message is usually a dictionary such as `{"role": "user", "content": "Hello"}`. Model settings are often stored the same way.
--- deep
**How are lookups so fast?** Python turns the key into a number with a **hash function**, and that number says where to look. So finding one key among a million takes about the same time as finding one among ten. Keys must be **hashable**. Strings and numbers are, and so is a tuple if everything inside it is. Lists and dictionaries aren't.

Dictionaries keep the order in which you added the keys. Python has guaranteed this since version 3.7.

**Useful helpers:**

```python
from collections import Counter, defaultdict

print(Counter("banana").most_common(1))  # [('a', 3)]

groups = defaultdict(list)
for name, city in [("Asha", "Pune"), ("Ravi", "Delhi"), ("Meera", "Pune")]:
    groups[city].append(name)
print(dict(groups))  # {'Pune': ['Asha', 'Meera'], 'Delhi': ['Ravi']}
```

With `defaultdict`, even **reading** a missing key creates it, so use a plain dictionary when you only look things up.

**Joining two, with the right one winning:**

```python
defaults = {"rate": 0.01, "epochs": 10}
mine = {"epochs": 3}
print(defaults | mine)  # {'rate': 0.01, 'epochs': 3}
```

The `|` needs Python 3.9 or newer. It's a neat way to apply a user's settings over the defaults.

**Choose `[]` or `.get()` on purpose.** If a key **must** be there, use `d["key"]`, so a problem shows itself immediately. If you use `.get()` everywhere, a spelling mistake quietly becomes `None` and causes a confusing error much later.

**Don't add or remove keys while looping over a dictionary.** Python stops with a `RuntimeError`. Loop over `list(d)` instead.
--- quiz
? d = {"a": 1, "b": 2}. What is d["b"]?
- 1
- b
* 2
- "a"
> You look up the key "b" and get its value.
? What does d.get("z", 0) give if "z" isn't a key?
* 0
- An error
- None
- "z"
> The second value is the default for a missing key.
? d = {"x": 1}, then d["x"] = 5. What is d?
- {"x": 1, "x": 5}
* {"x": 5}
- {"x": 6}
- An error
> Each key appears once, so the new value replaces the old one.

=== list-comprehension
title: List Comprehension
line: Build a new list in one readable line.
minutes: 7
tags: python, collections
needs: lists, range
used: Making every name a capital letter | Keeping only the passing marks | Changing a whole column of prices
--- simple
You often make a new list from an old one. With a loop, it takes a few lines:

```python
numbers = [1, 2, 3]
doubled = []
for n in numbers:
    doubled.append(n * 2)
print(doubled)  # [2, 4, 6]
```

A **list comprehension** does it in one:

```python
doubled = [n * 2 for n in numbers]
print(doubled)  # [2, 4, 6]
```

Read it like a sentence: "n times 2, for each n in numbers."

It's like a factory line. Each item goes in, something is done to it, and the result comes out the other end.
--- understand
**Add an `if` at the end to keep only some items:**

```python
marks = [35, 78, 52, 91]
passed = [m for m in marks if m >= 50]
print(passed)  # [78, 52, 91]
```

**The three parts:**

```
[ what you want   for item in items   if condition ]
```

**More examples:**

```python
names = ["asha", "ravi"]
print([name.title() for name in names])  # ['Asha', 'Ravi']
print([len(name) for name in names])     # [4, 4]
print([n ** 2 for n in range(5)])        # [0, 1, 4, 9, 16]
```

**`if` in two places means two things:**

```python
marks = [35, 78]
print([m for m in marks if m >= 50])                        # [78]
print(["pass" if m >= 50 else "fail" for m in marks])       # ['fail', 'pass']
```

- At the **end**, `if` chooses which items to keep.
- At the **start**, `if ... else` chooses what each item becomes.

**When to use a normal loop:** when there are several steps, when you print things, or when the line gets too long to read easily.

**How this connects to AI:** preparing data is full of these, such as `[clean(text) for text in texts if text]`, which cleans every text and drops the empty ones.
--- deep
**Dictionaries and sets have them too:**

```python
words = ["hi", "hello", "hi"]
print({w: len(w) for w in words})        # {'hi': 2, 'hello': 5}
print(sorted({len(w) for w in words}))   # [2, 5]
```

**Generators use round brackets** and make items one at a time, without building a list:

```python
total = sum(n * n for n in range(1_000_000))
print(total)  # 333332833333500000
```

Here, a list would hold a million numbers at once, while a generator makes one, hands it over and moves on. Use a generator when you'll go through the items only once. After that it's empty:

```python
g = (n for n in [1, 2, 3])
print(sum(g))  # 6
print(sum(g))  # 0
```

The second result surprises people, and there's no error.

**Two loops in one.** The order is the same as in normal nested loops:

```python
grid = [[1, 2], [3, 4]]
print([n for row in grid for n in row])  # [1, 2, 3, 4]
```

More than two levels is hard to read, so use loops instead.

**Don't repeat slow work.** Here, `slow(x)` would run twice for each item you keep:

```
[slow(x) for x in items if slow(x) > 0]
```

Store it once with the walrus operator: `[y for x in items if (y := slow(x)) > 0]`.

**Don't use one just for its side effects.** `[print(x) for x in items]` builds a useless list of `None`. A `for` loop says what you mean.

**For big tables of numbers,** comprehensions still run at Python speed. `array * 2` in NumPy is usually many times faster.
--- quiz
? What does [n + 1 for n in [1, 2, 3]] give?
* [2, 3, 4]
- [1, 2, 3, 1]
- 9
- [1, 2, 3]
> One is added to each item in turn.
? Which keeps only the even numbers?
- [n % 2 for n in nums]
- [n if even for n in nums]
- [for n in nums if n % 2 == 0]
* [n for n in nums if n % 2 == 0]
> First what you want, then the loop, then the condition.
? When is a normal loop a better choice?
- When the list is short
- When you use numbers
* When there are several steps for each item
- When you want a new list
> A comprehension should be readable at a glance. If it isn't, write a loop.
