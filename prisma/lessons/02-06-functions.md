=== python-functions
title: Functions
line: Give a name to some steps, and use them whenever you like.
minutes: 8
tags: python, functions
needs: for-loop
used: Working out a bill in many places | Cleaning every message the same way | Asking an AI model a question from anywhere in your code
--- simple
A **function** is a set of steps with a name. You write it once and use it as often as you like.

```python
def greet():
    print("Hello!")
    print("Welcome to Ascend")

greet()
greet()
```

- `def` means "define". It teaches Python the steps.
- `greet()` **calls** the function, which means "do it now".

Think of a recipe card. Writing the card doesn't cook anything. The food gets made only when someone follows it.

You've been calling functions all along: `print()`, `len()` and `input()` are functions that other people wrote.
--- understand
**Why bother?**

- **No repeating.** Fix a mistake in one place, and it's fixed everywhere.
- **Easier to read.** `send_welcome_email()` explains itself.
- **Easier to test.** You can check one small piece at a time.

**Define it before you call it.** Python reads from top to bottom:

```
greet()
def greet():
    print("Hello!")

NameError: name 'greet' is not defined
```

**Don't forget the brackets.** Without them, nothing runs:

```python
def greet():
    print("Hello!")

greet      # does nothing
greet()    # Hello!
```

**Good names start with a verb:** `calculate_total`, `load_data`, `is_valid`.

**When should you make one?** When you copy and paste the same lines a second or third time, or when you feel the need for a comment such as "now work out the tax".

**How this connects to AI:** AI projects are built from functions such as `load_data()`, `train()` and `evaluate()`. AI agents use them too: a "tool" you give to a model is usually just a function with a clear description.
--- deep
**One job each.** If you need the word "and" to describe a function, it may be two functions. `load_and_clean_and_save` is hard to test and hard to reuse.

**Separate the calculation from the printing.** A function that gives back a value can be used anywhere. One that prints can only show text on a screen. You'll see this in the lesson on `return`.

**Functions are values too.** You can store one under another name or give it to another function:

```python
def shout(text):
    return text.upper() + "!"

def whisper(text):
    return text.lower() + "..."

styles = {"loud": shout, "quiet": whisper}
print(styles["loud"]("hello"))  # HELLO!
```

Notice that `shout` has no brackets in the dictionary. We store the function and don't call it yet. An agent picks its tools in much the same way: the model replies with a name, and your code looks it up and runs it.

**Describe what it does with a docstring:**

```python
def area(width, height):
    """Return the area of a rectangle in square metres."""
    return width * height

print(area.__doc__)  # Return the area of a rectangle in square metres.
```

Your editor shows this text when you hover over the function.

**Pure functions** use only their inputs and change nothing outside. Give them the same input, and you get the same output. They're the easiest to test, so keep as much of your program as you can in this form.
--- quiz
? What does def do?
- Runs a function
* Creates a function
- Deletes a function
- Prints a function
> def teaches Python the steps. Nothing runs until you call the function.
? How do you run a function called greet?
- def greet
- greet
- run greet
* greet()
> The brackets tell Python to do it now.
? You copied the same five lines into three places. What is the best next step?
* Put them in a function and call it three times
- Copy them again to be safe
- Delete two of the copies
- Make the lines shorter
> Then a change or a fix is needed in only one place.

=== parameters
title: Parameters
line: Give a function the information it needs.
minutes: 7
tags: python, functions
needs: python-functions
used: Greeting each person by name | Working out tax for any price | Choosing how long an AI answer should be
--- simple
A function is more useful when you can give it information. **Parameters** are names for what it needs:

```python
def greet(name):
    print("Hello", name)

greet("Asha")  # Hello Asha
greet("Ravi")  # Hello Ravi
```

Think of a juice machine. The steps are always the same, but the juice depends on the fruit you put in.

You can have more than one, with commas between them:

```python
def add(a, b):
    print(a + b)

add(3, 4)  # 7
```
--- understand
**Two words that people mix up:**

- **Parameter:** the name in the `def` line (`name`).
- **Argument:** the real value you send (`"Asha"`).

**Order matters.** Python matches them by position:

```python
def describe(name, city):
    print(name, "lives in", city)

describe("Asha", "Pune")  # Asha lives in Pune
describe("Pune", "Asha")  # Pune lives in Asha
```

**The number must match.** Otherwise you get a `TypeError`, and the message tells you what's wrong:

```
describe("Asha")
TypeError: describe() missing 1 required positional argument: 'city'
```

**Parameters exist only inside the function.** You can't use `name` outside it.

**Use parameters instead of fixed values:**

```python
def add_tax(price, rate):
    print(price + price * rate / 100)

add_tax(1000, 18)  # 1180.0
add_tax(1000, 5)   # 1050.0
```

With 18 written inside the function, it would work for only one tax rate.

**How this connects to AI:** a model's weights are also called **parameters**. It's a different use of the word. "A model with 7 billion parameters" has 7 billion adjustable numbers, not a very long `def` line.
--- deep
**What exactly is passed?** Python gives the function another label for the same object. If the function **changes** that object, the caller sees it. If it only points its own name at something new, the caller doesn't:

```python
def change(items):
    items.append("new")

def replace(items):
    items = ["different"]

a = ["old"]
change(a)
print(a)  # ['old', 'new']
replace(a)
print(a)  # ['old', 'new']
```

Unless changing the input is the whole point, work on a copy and return the result.

**Type hints** show what you expect:

```python
def add_tax(price: float, rate: float) -> float:
    return price + price * rate / 100

print(add_tax(1000, 5))  # 1050.0
```

Python doesn't check them when it runs, but editors and tools such as `mypy` do. Several AI libraries read them to describe your function to a model, so good hints make a tool easier for the model to use correctly.

**Too many parameters** are a warning sign. With seven, callers will mix them up. Group related values into one object, such as a dataclass called `TrainingConfig`.

**Check inputs at the edge.** When values come from outside your program, test them first and fail with a clear message:

```python
def average(numbers):
    if not numbers:
        raise ValueError("average needs at least one number")
    return sum(numbers) / len(numbers)

print(average([2, 4]))  # 3.0
```

Without the check, the user would see `division by zero`, which doesn't explain the real problem.
--- quiz
? In def greet(name), what is name?
- An argument
* A parameter
- A function
- A loop
> It's the name in the def line. The real value you send is the argument.
? def show(a, b): print(a - b). What does show(10, 3) print?
* 7
- -7
- 13
- 103
> The first value goes to a and the second goes to b.
? A function has two required parameters, but you give it one value. What happens?
- Python uses 0 for the other
- It runs twice
* You get a TypeError
- Nothing
> The message names the missing argument, so read it carefully.

=== return-statement
title: Return Statement
line: How a function gives you an answer.
minutes: 7
tags: python, functions
needs: parameters
used: Getting a total back to use later | Checking whether a password is strong | Getting a reply from an AI model
--- simple
Some functions only do something. Others give you an answer, using **return**:

```python
def add(a, b):
    return a + b

total = add(3, 4)
print(total)      # 7
print(total * 2)  # 14
```

Imagine asking a friend to check a price in a shop. `print` is the friend shouting the price in the street. `return` is the friend coming back and handing you a note. You can use the note later.

`return` also **ends** the function. Lines after it don't run.
--- understand
**print or return?** This is one of the biggest sources of confusion for beginners:

```python
def double_print(n):
    print(n * 2)

def double_return(n):
    return n * 2

x = double_print(5)   # shows 10
y = double_return(5)  # shows nothing
print(x)  # None
print(y)  # 10
```

`double_print` showed the number but gave nothing back, so `x` is `None`. If you see an unexpected `None`, look for a missing `return`.

**Return several values** with commas:

```python
def min_max(numbers):
    return min(numbers), max(numbers)

low, high = min_max([4, 9, 2])
print(low, high)  # 2 9
```

**Return early:**

```python
def ticket_price(age):
    if age < 5:
        return 0
    if age < 18:
        return 100
    return 200

print(ticket_price(3), ticket_price(15), ticket_price(40))  # 0 100 200
```

**Returning True or False:**

```python
def is_even(n):
    return n % 2 == 0

print(is_even(8))  # True
```

You don't need `if ... return True else return False`. The comparison already is the answer.

**How this connects to AI:** you can think of a trained model as one large function. Text or a picture goes in, and a prediction is returned.
--- deep
**Every function returns something.** With no `return`, or with an empty one, the result is `None`.

**Watch for a path with no return:**

```python
def grade(marks):
    if marks >= 80:
        return "A"
    elif marks >= 60:
        return "B"

print(grade(40))  # None
```

Nobody planned for marks below 60. Type checkers are good at finding this: if you write `-> str`, they warn that the function may return `None`.

**Keep the result type the same.** A function that returns a list when it finds something and `None` when it doesn't makes every caller check first. Returning an empty list is kinder, because a loop over it simply does nothing.

When "not found" is a normal result, returning `None` is fine. When something has really gone wrong, raise an exception.

**A return inside a loop ends everything:**

```python
def first_big(numbers):
    for n in numbers:
        if n > 10:
            return n
    return None

print(first_big([3, 12, 50]))  # 12
```

A very common bug is pushing the final `return` in too far, so the loop ends after its first item.

**`yield` is a relative of return.** It gives back one value and pauses, then continues from the same place when you ask for the next:

```python
def batches(data, size):
    for i in range(0, len(data), size):
        yield data[i:i + size]

print(list(batches([1, 2, 3, 4, 5], 2)))  # [[1, 2], [3, 4], [5]]
```

This is called a **generator**. It's how programs handle data that's too large for memory, and how a chat app shows a reply word by word.
--- quiz
? What does return do?
- Prints a value on the screen
- Starts the function again
- Deletes the function
* Gives a value back and ends the function
> You can store that value or use it in a calculation.
? A function only prints its result. What do you get from x = my_function()?
- The printed text
* x is None
- x is 0
- An error
> Printing shows a value, but it doesn't give it back.
? What happens to lines placed right after a return, in the same block?
* They never run
- They run first
- They run twice
- They run only on Mondays
> The function ends at return.

=== default-arguments
title: Default Arguments
line: A value to use when nobody gives one.
minutes: 6
tags: python, functions
needs: parameters
used: A standard greeting you can change | A usual tax rate | Normal settings for an AI model
--- simple
You can give a parameter a **default**: a value Python uses if you don't send one.

```python
def greet(name, greeting="Hello"):
    print(greeting, name)

greet("Asha")             # Hello Asha
greet("Ravi", "Namaste")  # Namaste Ravi
```

It's like ordering tea at your usual shop. If you say nothing, you get it the normal way. If you want less sugar, you say so.

Defaults make a function easy to use in the common case and still flexible when you need it.
--- understand
**Required ones come first.** This isn't allowed:

```
def greet(greeting="Hello", name):
SyntaxError
```

Python would have no clear way to match the values.

**You've used defaults already.** `print` has `end="\n"` and `sep=" "`. `round(x)` rounds to a whole number unless you give a number of digits. In the documentation, the part after `=` is the default.

**Choose defaults that suit most people:**

```python
def total(price, count=1, tax=18):
    amount = price * count
    return amount + amount * tax / 100

print(total(100))        # 118.0
print(total(100, 2))     # 236.0
print(total(100, 2, 0))  # 200.0
```

**What if you want to change only the tax?** Write its name: `total(100, tax=5)`. The next lesson explains how.

**How this connects to AI:** AI libraries have functions with dozens of settings, and nearly all have defaults. You can train your first model by setting only two or three. Later, learning what the others do is how you improve it. Don't assume a default is right for your problem.
--- deep
**The famous trap: never use a list or dictionary as a default.**

```python
def add_mark(mark, marks=[]):
    marks.append(mark)
    return marks

print(add_mark(80))  # [80]
print(add_mark(90))  # [80, 90]
```

The second call should give `[90]`. But the default is created **once**, when Python reads the `def` line, and every call shares it. Use `None`:

```python
def add_mark(mark, marks=None):
    if marks is None:
        marks = []
    marks.append(mark)
    return marks

print(add_mark(80))  # [80]
print(add_mark(90))  # [90]
```

**The same rule catches times and random values.** `def log(text, when=datetime.now())` records the moment the program started, for every message. Use `None` here too and work it out inside.

**When `None` is a real value,** you need another way to know that nothing was sent. A private object does the job:

```python
MISSING = object()

def update(name=MISSING):
    if name is MISSING:
        return "no change"
    return f"set to {name}"

print(update())      # no change
print(update(None))  # set to None
```

**Changing a default can break other people's code.** Everyone who relied on the old value gets new behaviour without any error. This really happens when libraries are upgraded, and it's one reason an experiment can give different results a year later. For work that must be repeatable, write the important settings out in full and record your library versions.
--- quiz
? def greet(name="friend"). What happens when you call greet()?
* name is "friend"
- You get an error
- name is None
- Nothing runs
> Python uses the default because you sent no value.
? Which line is allowed?
- def f(a=1, b):
- def f(a=, b):
* def f(a, b=1):
- def f(1, b):
> Parameters without a default must come before those with one.
? Why is def f(items=[]) risky?
- Lists can't be parameters
* Every call shares the same list
- The list is always full
- It makes the code slow
> Use items=None and create a new list inside the function.

=== keyword-arguments
title: Keyword Arguments
line: Say which value is which.
minutes: 6
tags: python, functions
needs: default-arguments
used: Changing one setting and leaving the rest | Making a long call easy to read | Setting the options of an AI model
--- simple
Usually, Python matches values to parameters by their **order**. You can also use their **names**:

```python
def describe(name, age, city):
    print(name, age, city)

describe("Asha", 15, "Pune")                 # Asha 15 Pune
describe(city="Pune", name="Asha", age=15)  # Asha 15 Pune
```

With names, the order doesn't matter. These are called **keyword arguments**.

Think of a form. On a form with labels, it doesn't matter which box you fill in first. Without labels, you'd have to follow the exact order.
--- understand
**Change only what you need.** This works well with defaults:

```python
def order(item, size="medium", sugar=True, ice=True):
    print(item, size, sugar, ice)

order("lemonade")             # lemonade medium True True
order("lemonade", ice=False)  # lemonade medium True False
```

You skipped `size` and `sugar`, which you couldn't do by position.

**Names explain the code.** Compare:

```
resize(photo, 800, 600, True, False)
resize(photo, width=800, height=600, keep_shape=True, sharpen=False)
```

You can understand the second without opening the documentation.

**Rules**

- Values by position come first: `order(size="large", "tea")` is an error.
- Don't give the same one twice. `order("tea", item="coffee")` is an error.
- The name must match exactly. If you misspell it, you get `unexpected keyword argument`.

**A useful habit:** pass the one or two obvious values by position, and name the rest. Always name `True`, `False` and plain numbers whose meaning isn't clear.

**How this connects to AI:** calls to AI libraries look like this: `model.fit(x, y, epochs=10, batch_size=32)`. Reading these names is a good way to learn which settings exist.
--- deep
**Forcing people to use names.** Everything after a bare `*` must be passed by name:

```python
def delete_files(folder, *, dry_run=True):
    return f"{folder} dry_run={dry_run}"

print(delete_files("old", dry_run=False))  # old dry_run=False
```

`delete_files("old", False)` is now an error. That's a good idea for dangerous options, where a lone `False` is easy to misread. scikit-learn does this with most of its settings.

**Forcing people to use positions.** Parameters before a `/` can't be passed by name. You'll see it in Python's own help, for example in `len(obj, /)`.

**A dictionary can supply the names,** using two stars:

```python
def train(rate, epochs, batch=32):
    return f"rate={rate} epochs={epochs} batch={batch}"

settings = {"rate": 0.01, "epochs": 5}
print(train(**settings))            # rate=0.01 epochs=5 batch=32
print(train(**settings, batch=64))  # rate=0.01 epochs=5 batch=64
```

This is how experiments are often run. The settings live in a file, the file becomes a dictionary, and the dictionary is passed to the function. You can then store the exact settings next to each result.

**Names become a promise.** Once others write `rate=0.01`, renaming that parameter breaks their code. Think about public names for a minute before you release them.

**This is also how models call tools.** The model returns a tool name and a set of named arguments as JSON. Your code turns that into a dictionary and calls the function with `**`. Check the values first: a model can send a missing name, an extra one or the wrong type, so treat them like input from a stranger.
--- quiz
? Which call uses keyword arguments?
- greet("Asha", 15)
* greet(name="Asha", age=15)
- greet["Asha"]
- greet "Asha"
> Each value is sent with the name of its parameter.
? def tea(size="small", sugar=True). How do you change only the sugar?
* tea(sugar=False)
- tea(False)
- tea(, False)
- tea(sugar False)
> Naming sugar lets you skip size, which keeps its default.
? Why is this an error: order(size="large", "tea")?
- Tea isn't a size
- The names are too long
- There are too many values
* A value without a name must come before the named ones
> Write order("tea", size="large") instead.

=== args-and-kwargs
title: *args & **kwargs
card: *args and **kwargs
line: Accept as many values as people want to send.
minutes: 7
tags: python, functions
needs: keyword-arguments, tuples, dictionaries
used: Adding up any number of prices | Passing settings on to another function | Reading code in AI libraries
--- simple
Sometimes you don't know how many values will come. Put a star before the parameter:

```python
def total(*prices):
    return sum(prices)

print(total(10, 20))          # 30
print(total(10, 20, 30, 40))  # 100
```

`*prices` collects all the values into one group, a tuple.

With **two** stars, you collect **named** values into a dictionary:

```python
def show(**details):
    print(details)

show(name="Asha", city="Pune")  # {'name': 'Asha', 'city': 'Pune'}
```

Think of a bag. One star collects loose items, and two stars collect items with labels.
--- understand
**Why args and kwargs?** They're short for "arguments" and "keyword arguments". The names are only a habit. The **stars** do the work. If a clearer name fits, such as `*prices`, use it.

**Together with normal parameters:**

```python
def report(title, *scores, **options):
    print(title)
    print(scores)
    print(options)

report("Maths", 80, 91, colour="blue")
```

This prints:

```
Maths
(80, 91)
{'colour': 'blue'}
```

The order is always: normal ones, then `*args`, then `**kwargs`.

**Stars also work the other way.** In a **call**, they open the bag:

```python
def add(a, b, c):
    return a + b + c

numbers = [1, 2, 3]
print(add(*numbers))  # 6

named = {"a": 1, "b": 2, "c": 3}
print(add(**named))   # 6
```

So in a `def` line, stars **collect**. In a call, they **spread out**.

**You already know functions like this.** `print` accepts any number of values.

**How this connects to AI:** open the code of almost any AI library and you'll find `**kwargs`. It's often there to pass settings on to another function inside.
--- deep
**Passing everything on** is the most important use. A wrapper can work around any function without knowing its parameters:

```python
import functools

def log_calls(func):
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        print("calling", func.__name__)
        return func(*args, **kwargs)
    return wrapper

@log_calls
def add(a, b):
    return a + b

print(add(2, b=3))
```

This prints `calling add` and then `5`. A function that wraps another like this is called a **decorator**, and `@log_calls` is a short way to apply it. Decorators are used to time functions, try again after failures, save results and register tools for AI agents.

**The cost of `**kwargs`.** It can swallow mistakes:

```python
def train(**kwargs):
    rate = kwargs.get("learning_rate", 0.001)
    return rate

print(train(learning_rat=0.5))  # 0.001
```

There's a spelling mistake, no error, and the model trains with the wrong setting. Normal parameters would have caught it at once. So use `**kwargs` to pass things on, not to avoid listing what you accept.

**Joining with stars** works outside functions too:

```python
a, b = [1, 2], [3, 4]
print([*a, *b])  # [1, 2, 3, 4]

base = {"rate": 0.01, "epochs": 10}
print({**base, "epochs": 3})  # {'rate': 0.01, 'epochs': 3}
```

When a key appears twice, the last one wins.
--- quiz
? What does *args collect values into?
* A tuple
- A dictionary
- A string
- A number
> One star gives a tuple of values. Two stars give a dictionary of named values.
? def f(**kw). What is kw after f(a=1, b=2)?
- (1, 2)
- [a, b]
* {"a": 1, "b": 2}
- 3
> The names become the keys.
? nums = [1, 2]. What does add(*nums) do?
- Multiplies the numbers
* The same as add(1, 2)
- The same as add([1, 2])
- Gives an error every time
> In a call, the star spreads the list out into separate values.

=== lambda-functions
title: Lambda Functions
line: A tiny function in one line, with no name.
minutes: 6
tags: python, functions
needs: return-statement
used: Sorting students by marks | Sorting products by price | Changing a column in a data table
--- simple
A **lambda** is a very small function written in one line. These two do the same thing:

```python
def double(n):
    return n * 2

double2 = lambda n: n * 2

print(double(5))   # 10
print(double2(5))  # 10
```

Before the colon is what goes in. After it is what comes out. You don't write `return`.

Why use one? Sometimes you need a function for just a moment. It's like a sticky note: good for something quick, but not for a whole chapter.
--- understand
**The most common use is sorting.** `sorted` can take a `key`, a function that says what to sort by:

```python
students = [("Asha", 91), ("Ravi", 78), ("Meera", 85)]

by_marks = sorted(students, key=lambda s: s[1])
print(by_marks)  # [('Ravi', 78), ('Meera', 85), ('Asha', 91)]
```

Read it as "for each student `s`, look at `s[1]`". Add `reverse=True` to put the highest first.

**It works with `max` and `min` too:**

```python
prices = {"pen": 10, "book": 65, "bag": 900}
print(max(prices, key=lambda item: prices[item]))  # bag
```

**What a lambda can't do:** it holds **one expression** only. It can't contain loops, several lines or a normal `if` block. The short form works:

```python
label = lambda m: "pass" if m >= 40 else "fail"
print(label(35))  # fail
```

**lambda or def?**

| Use lambda | Use def |
|---|---|
| Short, used once, passed to another function | Everything else |

If you're giving it a name, as in the first example, write a `def` instead.

**How this connects to AI:** you'll see lambdas in data work, such as `df["price"].apply(lambda p: p * 1.18)`. The word "lambda" comes from lambda calculus, a system of mathematical logic from the 1930s.
--- deep
**Sorting by several things.** Return a tuple:

```python
students = [("Ravi", 80), ("Asha", 91), ("Meera", 80)]
print(sorted(students, key=lambda s: (-s[1], s[0])))
# [('Asha', 91), ('Meera', 80), ('Ravi', 80)]
```

The minus sign puts high marks first, while names stay in alphabetical order. It works only for numbers.

**Ready-made alternatives** are often clearer:

```python
from operator import itemgetter
students = [("Asha", 91), ("Ravi", 78)]
print(sorted(students, key=itemgetter(1)))  # [('Ravi', 78), ('Asha', 91)]
print(sorted(["b", "A"], key=str.lower))    # ['A', 'b']
```

In the last line, `str.lower` is already a function, so `lambda s: s.lower()` adds nothing.

**map and filter** are older tools that take a function:

```python
nums = [1, 2, 3, 4]
print(list(map(lambda n: n * 2, nums)))        # [2, 4, 6, 8]
print(list(filter(lambda n: n % 2 == 0, nums)))  # [2, 4]
```

Most Python programmers prefer comprehensions: `[n * 2 for n in nums]`.

**The loop trap:**

```python
functions = [lambda: i for i in range(3)]
print([f() for f in functions])  # [2, 2, 2]
```

Each lambda looks up `i` when it's **called**, and by then the loop has finished. Save the value with a default:

```python
functions = [lambda i=i: i for i in range(3)]
print([f() for f in functions])  # [0, 1, 2]
```

**Speed in pandas:** `apply` with a lambda runs Python code for each row. `df["price"] * 1.18` does the whole column at once, and it's often far faster on large tables.

**When errors happen,** a lambda shows up only as `<lambda>` in the message. A named function is easier to find.
--- quiz
? What does (lambda x: x + 1)(4) give?
- 4
- x + 1
* 5
- An error
> x is 4, and the lambda gives back x + 1.
? What is a good use for a lambda?
* A short sorting rule passed to sorted
- A function with ten lines
- Storing a user's name
- Repeating something 100 times
> Lambdas suit short functions that you need only once.
? What does sorted(words, key=lambda w: len(w)) do?
- Sorts alphabetically
- Counts the words
- Removes short words
* Sorts from shortest to longest
> The key function says what to compare, and here that's the length.

=== recursion
title: Recursion
line: A function that calls itself to solve a smaller piece.
minutes: 8
tags: python, functions
needs: return-statement
used: Looking through folders inside folders | Solving a puzzle or a maze | Reading comments that have replies to replies
--- simple
**Recursion** is when a function calls **itself**.

```python
def countdown(n):
    if n == 0:
        print("Go!")
        return
    print(n)
    countdown(n - 1)

countdown(3)
```

This prints 3, 2, 1, Go!

Think of a set of nesting dolls. You open one and find a smaller one. You keep opening until you reach the smallest, which doesn't open.

Every recursive function needs two parts:

1. **A stopping point,** called the **base case**. Here, it's `n == 0`.
2. **A smaller step.** Here, it's `n - 1`.

Without a stopping point, it would go on until Python gives up.
--- understand
**Factorial** is the classic example. 4! means 4 × 3 × 2 × 1. You can see that it's 4 × 3!, which is the same problem, only smaller:

```python
def factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n - 1)

print(factorial(4))  # 24
```

**Follow it step by step:**

```
factorial(4)
= 4 * factorial(3)
= 4 * (3 * factorial(2))
= 4 * (3 * (2 * factorial(1)))
= 4 * (3 * (2 * 1))
= 24
```

Each call waits for the one inside it to finish.

**If you forget the stopping point,** you'll see `RecursionError: maximum recursion depth exceeded`.

**Loop or recursion?** For a countdown or a factorial, a loop is simpler and faster. Recursion wins when the data itself is **nested**:

```python
def add_all(items):
    total = 0
    for item in items:
        if isinstance(item, list):
            total += add_all(item)
        else:
            total += item
    return total

print(add_all([1, [2, 3], [4, [5]]]))  # 15
```

It works for lists inside lists inside lists, without knowing the depth in advance. A plain loop would struggle with that.

**How this connects to AI:** decision trees are built with recursion. Split the data into two groups, then do the same to each group, until the groups are good enough.
--- deep
**The call stack.** Each call that hasn't finished takes some memory, including its own copy of the variables. Python limits the depth to about 1,000 calls by default. You can raise the limit, but if you need thousands of levels, a loop with your own list is safer:

```python
def add_all(items):
    total = 0
    waiting = list(items)
    while waiting:
        item = waiting.pop()
        if isinstance(item, list):
            waiting.extend(item)
        else:
            total += item
    return total

print(add_all([1, [2, 3], [4, [5]]]))  # 15
```

Some languages reuse the same space when the recursive call is the last step. Python doesn't.

**Repeated work can explode:**

```python
def fib(n):
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)

print(fib(10))  # 55
```

This is fine for 10, but `fib(40)` makes over 300 million calls, because it works out the same values again and again. Remember the answers, and it becomes instant:

```python
from functools import cache

@cache
def fib(n):
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)

print(fib(80))  # 23416728348467685
```

Saving results like this is called **memoization**. It's the first step towards **dynamic programming**.

**Cutting a problem in half** makes recursion shallow. Merge sort does this, so sorting a million items needs only about 20 levels.

**Check for circles.** Folders with shortcuts, or web pages that link to each other, can lead back to where you began. Keep a set of places you've visited, or the recursion won't end. An AI agent that can start other agents needs a depth limit for the same reason.
--- quiz
? What is recursion?
- A loop that never ends
* A function calling itself
- Two functions with one name
- Running a file twice
> Each call works on a smaller piece of the problem.
? What is the base case?
- The first call
- The largest number
* The point where the function stops calling itself
- The name of the function
> Without it, you get a RecursionError.
? Which job suits recursion best?
* Going through folders that contain more folders
- Adding two numbers
- Printing one line
- Storing a name
> Nested things fit recursion, because each inside part looks like the whole.

=== variable-scope
title: Variable Scope
line: Where a variable can be seen, and where it can't.
minutes: 7
tags: python, functions
needs: parameters, return-statement
used: Understanding a NameError | Using the same name in two functions safely | Keeping a large program tidy
--- simple
A variable made **inside** a function can be used only inside it.

```python
def make_tea():
    sugar = 2
    print("Adding", sugar, "spoons")

make_tea()
```

If you write `print(sugar)` after this, you get a `NameError`. Outside the function, `sugar` doesn't exist.

Think of a house. What's said in the kitchen stays in the kitchen. But everyone in the house can hear the doorbell.

- Inside a function: **local**, like a talk in the kitchen.
- Outside all functions: **global**, like the doorbell.

This is helpful. Two functions can both use the name `total` without disturbing each other.
--- understand
**A function can read a global variable:**

```python
shop = "Ascend Cafe"

def welcome():
    print("Welcome to", shop)

welcome()  # Welcome to Ascend Cafe
```

**But giving it a value makes a new local one:**

```python
score = 10

def change():
    score = 99
    print("inside:", score)

change()      # inside: 99
print(score)  # 10
```

The outer `score` didn't change.

**A confusing error:**

```
count = 0
def add_one():
    count = count + 1

UnboundLocalError
```

Because the function gives `count` a value, Python treats it as local everywhere in that function. Then it tries to read it before it has one.

**The clean fix is to pass values in and return them:**

```python
def add_one(count):
    return count + 1

count = 0
count = add_one(count)
print(count)  # 1
```

There's also a `global` keyword that lets a function change the outer variable. Avoid it if you can. When any function can change a value, it's hard to find out which one broke it.

**How this connects to AI:** notebooks make almost everything global. A function may quietly use an old variable from a cell you ran an hour ago. If your results look strange, restart and run everything from the top.
--- deep
**Python looks in four places, in this order,** known as LEGB:

1. **L**ocal: inside this function
2. **E**nclosing: inside the function around it
3. **G**lobal: the top level of the file
4. **B**uilt-in: names such as `len` and `print`

This explains why naming a variable `list` causes trouble. Python finds yours in Global and never reaches the built-in one.

**`if` and `for` don't make a new scope.** This is different from many languages:

```python
for i in range(3):
    last = i
print(i, last)  # 2 2
```

Both still exist after the loop. If the loop never runs, neither does, and you get a `NameError`. The variable in a comprehension, however, does stay inside.

**Closures.** An inner function remembers the variables around it, even after the outer function has ended:

```python
def make_counter():
    count = 0
    def add():
        nonlocal count
        count += 1
        return count
    return add

counter = make_counter()
print(counter(), counter())  # 1 2
```

`nonlocal` lets the inner function change the enclosing variable. Closures are what make decorators work.

**Global constants are fine.** `MAX_RETRIES = 3` at the top of a file is good style. The trouble comes from globals that **change**, because the same call can then give different results.

**"Global" means one file.** Each file has its own global names. To use a value from another file, import it. If several functions need to share changing data, put the data and the functions together in a class. That's what the last section of this module is about.
--- quiz
? Where can you use a variable that was made inside a function?
- Anywhere in the file
- In every Python program
* Only inside that function
- Nowhere
> It's a local variable. Return it if you need the value outside.
? x = 5. A function sets x = 8 inside itself. What is x outside afterwards?
* 5
- 8
- 13
- None
> The function made its own local x and left the outer one alone.
? What is the cleanest way for a function to update a value?
- Use global everywhere
- Print the value
- Use the same name in every function
* Take it as a parameter and return the new one
> Then you can see exactly what goes in and what comes out.
