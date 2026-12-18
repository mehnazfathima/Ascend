=== python-errors
title: Errors
line: What Python's red messages are telling you.
minutes: 7
tags: python, errors
needs: python-functions
used: Finding the line that's broken | Understanding what went wrong | Asking for help with the right details
--- simple
An **error** isn't Python being angry with you. It's Python telling you where it got stuck, and why.

```
Traceback (most recent call last):
  File "shop.py", line 3, in <module>
    print(prise)
NameError: name 'prise' is not defined
```

**Read it from the bottom up:**

1. The last line says **what** went wrong: the name `prise` doesn't exist.
2. Above it is the line of code.
3. Above that is **where**: the file and the line number.

Here it's a spelling mistake: `prise` should be `price`.

Every programmer sees errors every day. Good programmers are simply quick at reading them.
--- understand
**Three kinds of mistakes:**

| Kind | When you notice | Example |
|---|---|---|
| **Syntax error** | Before anything runs | A missing colon or bracket |
| **Exception** | While running | Dividing by zero |
| **Logic error** | Maybe never | The program runs, but the answer is wrong |

The last kind is the most dangerous, because there's no message.

**The exceptions you'll meet most:**

| Name | Usual cause |
|---|---|
| `NameError` | A spelling mistake, or used too early |
| `TypeError` | Wrong type, such as `"5" + 5` |
| `ValueError` | Right type, impossible value, such as `int("abc")` |
| `IndexError` | A position past the end of a list |
| `KeyError` | A key that isn't in the dictionary |
| `AttributeError` | That value has no such method |
| `FileNotFoundError` | Wrong name or folder |
| `ZeroDivisionError` | Divided by zero |

**For a syntax error, also look at the line above.** A forgotten bracket on line 4 is sometimes reported on line 5.

**How this connects to AI:** AI helpers are good at explaining errors. Paste the **whole** message and the code around that line, not just "it doesn't work". Then make sure you understand the fix.
--- deep
**A long traceback** shows the path from your code to the place that failed. The newest call is at the bottom. With libraries, the bottom lines are often in files you didn't write. Go up until you find the last line from **your** file, because that's usually where the wrong value was sent.

```python
def average(numbers):
    return sum(numbers) / len(numbers)

def report(marks):
    return f"Average: {average(marks)}"

try:
    report([])
except ZeroDivisionError as error:
    print(error)  # division by zero
```

The error happens in `average`, but the real cause is the empty list given to `report`.

**`'NoneType' object has no attribute ...`** is one of the most common messages. It means that something you expected to be a value is `None`. The question isn't "what's wrong with this line?" but "which earlier step returned `None`?".

**A method that works:**

1. Read the last line.
2. Find the line in your code.
3. Print the values and their types just before it.
4. Make the smallest example that still fails.
5. Change one thing at a time.

**Use the debugger.** Put `breakpoint()` in your code, and Python pauses there so you can look at any variable. VS Code has the same with a click beside the line number.

**Finding logic errors** needs checks, not messages. Test with a small example whose answer you know. In machine learning, a useful check is to train on only a few examples. If the model can't learn even those by heart, something in the code is probably wrong.

**Before sharing an error online,** remove passwords, keys and private data. Tracebacks and file paths can contain more than you think.
--- quiz
? Which part of an error message should you read first?
- The first line
* The last line
- The file name
- The middle
> The last line says what went wrong. Then go up to find where.
? What does a NameError usually mean?
* A name is misspelled or doesn't exist yet
- A file is missing
- A number is too large
- The computer needs a name
> Check the spelling and whether the line that creates it runs first.
? Your program runs with no message, but the answer is wrong. What is this?
- A syntax error
- A NameError
- Not an error
* A logic error
> Python did what you wrote, which wasn't what you meant. Test with answers you know.

=== try-statement
title: try
card: The try Block
line: Attempt something that might fail.
minutes: 6
tags: python, errors
needs: python-errors
used: Opening a file that may be missing | Turning what a user typed into a number | Calling a website that may be down
--- simple
Normally an error stops your program. With `try`, you can say: "This might fail. If it does, here's what to do instead."

```python
text = "hello"

try:
    number = int(text)
    print("You typed", number)
except ValueError:
    print("That isn't a number")

print("The program is still running")
```

This prints `That isn't a number`, and then it carries on.

Think of a safety net under someone on a tightrope. The net doesn't stop the fall. It stops the fall from being a disaster.
--- understand
**What happens, step by step:**

1. Python runs the lines inside `try`.
2. If one fails, the rest of the `try` block is **skipped**.
3. Python jumps to the matching `except`.
4. The program continues after it.

If nothing fails, the `except` part is skipped.

```python
try:
    print("one")
    print(10 / 0)
    print("two")
except ZeroDivisionError:
    print("can't divide by zero")
```

This prints `one` and then `can't divide by zero`. You never see `two`.

**`try` can't stand alone.** It needs at least one `except` or a `finally`.

**When to use it:** when things **outside your control** can fail, such as what users type, files, or the internet. Don't use it to cover up mistakes in your own code. Fix those.

**Keep the block small.** Put only the risky line inside:

```python
text = "25"
try:
    age = int(text)
except ValueError:
    print("Please type a number")
else:
    print("Next year:", age + 1)  # Next year: 26
```

**How this connects to AI:** calls to an AI service can fail because the network is slow, you've sent too many requests or the service is busy. Real apps plan for this, often with a `try`.
--- deep
**Ask first, or try and see?** There are two styles:

```python
ages = {"Asha": 15}

# Look before you leap
if "Ravi" in ages:
    print(ages["Ravi"])

# Easier to ask forgiveness than permission
try:
    print(ages["Ravi"])
except KeyError:
    print("unknown")  # unknown
```

Python programmers often prefer the second, especially with files. If you check that a file exists and then open it, someone could delete it in between. Trying to open it has no such gap.

For a simple case like this one, `ages.get("Ravi", "unknown")` beats both.

**Cost.** In Python 3.11 and newer, entering a `try` costs almost nothing when there's no error. Raising and catching an error is slower. So `try` is great when failures are rare, and a check can be better when they're common.

**Trying again.** Some failures go away by themselves, such as a busy server:

```python
import time

def call_with_retry(action, attempts=3):
    for attempt in range(attempts):
        try:
            return action()
        except ConnectionError:
            if attempt == attempts - 1:
                raise
            time.sleep(0.01 * 2 ** attempt)

tries = []
def flaky():
    tries.append(1)
    if len(tries) < 3:
        raise ConnectionError("busy")
    return "ok"

print(call_with_retry(flaky), len(tries))  # ok 3
```

The wait doubles each time. Real programs wait longer and add a small random amount, so that thousands of users don't all retry at once.

**Retry only what can get better.** A wrong password fails every time. And be careful with actions such as payments: the first try may have worked even though the answer got lost, so a second could charge the person twice.
--- quiz
? What is try for?
- Running code faster
- Repeating code forever
* Running code that might fail
- Testing your typing
> If something goes wrong, the except part deals with it.
? Line 2 of a 4-line try block fails. What happens to lines 3 and 4?
* They're skipped
- They run as normal
- They run twice
- They run after the except
> Python jumps straight to the matching except.
? Which is the best place for a try?
- Around your whole program
- Around a = 5
- Around every print
* Around opening a file that might not exist
> Use it where something outside your control can fail, and keep it small.

=== except-statement
title: except
card: Catching Errors
line: Decide what to do about each kind of problem.
minutes: 7
tags: python, errors
needs: try-statement
used: A helpful message for the user | Skipping one broken row | Using a backup when a service is down
--- simple
`except` catches an error. Name the kind you expect:

```python
def divide(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        return "You can't divide by zero"

print(divide(10, 2))  # 5.0
print(divide(10, 0))  # You can't divide by zero
```

You can have several, for different problems. It's like a hospital: a broken arm goes to one doctor, and a toothache goes to another.

```python
try:
    number = int("abc")
    print(10 / number)
except ValueError:
    print("Not a number")  # Not a number
except ZeroDivisionError:
    print("Can't be zero")
```

Only the first match runs.
--- understand
**See the details with `as`:**

```python
try:
    int("abc")
except ValueError as error:
    print("Problem:", error)
```

This prints `Problem: invalid literal for int() with base 10: 'abc'`.

**Catch two kinds in the same way:**

```python
for text in ["4", "x", "0"]:
    try:
        print(8 / int(text))
    except (ValueError, ZeroDivisionError):
        print("skipping", text)
```

**Never write a bare `except:`.** It catches **everything**, even your spelling mistakes and Ctrl + C:

```
try:
    totl = price * count
    save(total)
except:
    print("Something went wrong")
```

You'd search for hours. The real problem is the typing mistake `totl`, and the message hides it.

| Write | Catches |
|---|---|
| `except ValueError:` | Just that. Best |
| `except Exception:` | Nearly everything. Only with care |
| `except:` | Absolutely everything. Avoid |

**Messages for people** should say what to do next. "Please type a number, such as 25" is better than "Invalid input".

**How this connects to AI:** when you process 10,000 documents, one will be broken. Catch that specific error, note which file it was and carry on. Don't lose the other 9,999.
--- deep
**Exceptions are a family tree.** Catching a parent also catches its children:

```
Exception
├── ArithmeticError
│   └── ZeroDivisionError
├── LookupError
│   ├── IndexError
│   └── KeyError
└── OSError
    ├── FileNotFoundError
    └── PermissionError
```

So `except LookupError` catches both `IndexError` and `KeyError`. Python checks from top to bottom, which means a parent placed first hides its children. Put the specific ones first.

`KeyboardInterrupt` (Ctrl + C) and `SystemExit` sit outside `Exception` on purpose, so that `except Exception` doesn't stop you from ending a program.

**Where is a broad catch acceptable?** At the outer edge, such as the main loop of a server, where one bad request mustn't stop the rest. Even there, record the full details:

```python
import logging

def handle(job):
    return 10 / job

results = []
for job in [5, 0, 2]:
    try:
        results.append(handle(job))
    except Exception:
        logging.exception("job %r failed", job)
        results.append(None)
print(results)  # [2.0, None, 5.0]
```

`logging.exception` saves the whole traceback.

**Adding information and passing it on:**

```python
def load_age(text):
    try:
        return int(text)
    except ValueError as error:
        raise ValueError(f"age must be a number, got {text!r}") from error

try:
    load_age("ten")
except ValueError as error:
    print(error)            # age must be a number, got 'ten'
    print(error.__cause__ is not None)  # True
```

`from error` keeps the original, so the traceback shows both.

**Silent fallbacks can mislead.** If an AI service fails and your app quietly uses an old answer, the user believes it's fresh. Say so, or at least record it.
--- quiz
? Why name the error, as in except ValueError:?
* So other mistakes aren't hidden
- Because it's shorter
- To make the code faster
- Python doesn't allow anything else
> A bare except also catches your own typing mistakes, so you never see them.
? There are three except blocks, and the second matches. Which ones run?
- All three
* Only the second
- The second and the third
- None
> Python runs the first block that matches and skips the rest.
? What does except ValueError as e give you?
- A new error
- The line number only
* The error itself, so you can read its message
- The letter e
> You can print it or save it in a log.

=== try-else
title: else
card: else With try
line: What to do when nothing went wrong.
minutes: 5
tags: python, errors
needs: except-statement
used: Saving only after a check succeeds | Saying thanks only if the upload worked | Using a number only if it was valid
--- simple
You've used `else` with `if`. It works with `try` too. It runs only when there was **no error**:

```python
text = "25"

try:
    age = int(text)
except ValueError:
    print("That isn't a number")
else:
    print("Great, you're", age)
```

This prints `Great, you're 25`. If `text` were `"abc"`, you'd see the other message.

Think of posting a parcel:

- **try:** send it.
- **except:** if it fails, call the office.
- **else:** if it worked, tell your friend it's on the way.
--- understand
**Why not put that line inside the `try`?** Because then `except` would also catch errors from it. Look at this:

```python
prices = {"pen": 10}

def show(item):
    try:
        price = prices[item]
    except KeyError:
        print("We don't sell", item)
    else:
        print(item, "costs", price)

show("pen")  # pen costs 10
show("bag")  # We don't sell bag
```

Only the risky line is inside `try`. If a `KeyError` happened in the `else` part, for another reason, you'd see it as a real error and not as a wrong message.

**The rule:** `try` holds what may fail, and `else` holds what comes next if it worked.

**Which parts run?**

| Situation | try | except | else |
|---|---|---|---|
| No error | All of it | No | Yes |
| Error | Up to the failing line | Yes | No |

**Do you always need it?** No. If `except` ends with `return`, `continue` or `break`, you can write the next lines below, without `else`. Many programmers find that simpler.

**How this connects to AI:** suppose a model must reply in JSON. `try` reads the JSON, `except` asks again, and `else` uses the result. Each step has its own place.
--- deep
**The hidden bug that `else` prevents:**

```python
def parse(text):
    return int(text)

def process(number):
    return int("oops")     # a bug in our own code

try:
    number = parse("5")
    process(number)
except ValueError:
    print("Bad input from the user")  # Bad input from the user
```

The user typed a perfectly good 5. The real bug is in `process`, but the message blames the user. With `process` in `else`, the true error would appear:

```python
try:
    number = parse("5")
except ValueError:
    print("Bad input from the user")
else:
    try:
        process(number)
    except ValueError as error:
        print("Our bug:", error)
```

In real code, you wouldn't catch the second one at all. You'd let it show, and fix it.

**Other meanings of else.** The same word appears in three places:

| With | `else` runs when |
|---|---|
| `if` | The condition was false |
| `for`, `while` | The loop ended without `break` |
| `try` | There was no exception |

For the last two, read it as "if all went well".

**A return inside `try` skips `else`.** If you `return int(text)` in the `try` block, the function ends there, and the `else` part never runs.

**Databases use this pattern.** Try the changes. On an error, undo them all (**rollback**). In `else`, make them permanent (**commit**). Many libraries wrap this in a `with` block, so you can't forget.
--- quiz
? When does the else part of a try run?
- Always
- Only when there's an error
* Only when there was no error
- Never
> It's for what should happen next if the try part worked.
? Why not put everything inside the try?
* except might then catch errors you didn't expect
- Python limits it to one line
- It would run twice
- else is faster
> Keep only the risky line in try, so real bugs stay visible.
? The try part fails with a ValueError, and you catch it. Does else run?
- Yes, after the except
- Yes, before the except
- Only on Windows
* No
> Either an except runs or the else runs, never both.

=== finally-statement
title: finally
card: The finally Block
line: Do this no matter what happens.
minutes: 5
tags: python, errors
needs: except-statement
used: Closing a file | Disconnecting from a database | Turning off a camera after use
--- simple
Some things must happen whether your code works or fails. Put them in `finally`:

```python
try:
    print("Opening the shop")
    print(10 / 0)
except ZeroDivisionError:
    print("Something went wrong")
finally:
    print("Locking the door")
```

This prints all three messages.

However the day goes, good or bad, you lock the door when you leave. That's `finally`.
--- understand
**All four together:**

```python
def divide(a, b):
    try:
        result = a / b
    except ZeroDivisionError:
        print("can't divide")
    else:
        print("answer:", result)
    finally:
        print("done")

divide(6, 2)
divide(6, 0)
```

The first call prints `answer: 3.0` and `done`. The second prints `can't divide` and `done`.

| Part | Runs |
|---|---|
| `try` | Always starts |
| `except` | Only on a matching error |
| `else` | Only with no error |
| `finally` | Always |

**It runs even when the error isn't caught.** Python does the `finally` part first and then shows the error. It also runs if you `return` from inside `try`.

**What is it for?** Cleaning up: closing files, ending connections, deleting temporary files, or stopping a timer.

**You've already used this idea.** `with open(...)` has a built-in `finally` that closes the file. When a `with` version exists, use it, because it's shorter and you can't forget it.

**How this connects to AI:** renting a powerful GPU can cost hundreds of rupees an hour. Good code shuts it down in `finally`, so a crash at 2 a.m. doesn't leave it running until morning.
--- deep
**The order of events** with a return:

```python
def test():
    try:
        return "from try"
    finally:
        print("cleaning up")

print(test())
```

This prints `cleaning up` first, then `from try`.

**Never `return` inside `finally`.** It replaces the real result and can make an error disappear without a trace. Python 3.14 and newer warn you about it.

**Set things up before the `try`:**

```
connection = connect()
try:
    use(connection)
finally:
    connection.close()
```

If `connect()` were inside and failed, `connection` wouldn't exist, and the `finally` part would cause a second, confusing error.

**Make your own `with`:**

```python
from contextlib import contextmanager
import time

@contextmanager
def timer(name):
    start = time.perf_counter()
    try:
        yield
    finally:
        seconds = time.perf_counter() - start
        print(name, "took under a second:", seconds < 1)

with timer("sum"):
    sum(range(1000))
```

Everything before `yield` is the setup, and the `finally` part is the cleanup. This is called a **context manager**. In PyTorch, `with torch.no_grad():` is one: it switches off gradient tracking and always restores the earlier setting.

**finally isn't a perfect promise.** It can't run if the power fails or if the system kills your program by force. That may happen when a program uses too much memory, which isn't rare in AI work. For expensive things, add a second protection outside your program, such as an automatic shutdown after a set time.
--- quiz
? When does finally run?
* Always
- Only after an error
- Only when there's no error
- Only once a day
> It runs whether the code worked or failed.
? What is finally mostly used for?
- Printing results
- Asking questions
- Repeating a step
* Cleaning up, such as closing a connection
> Those things must happen even when something goes wrong.
? Which of these already closes a file for you, with no finally needed?
- print
- int
* with open(...)
- input
> with does the cleanup itself, even after an error.

=== raise-statement
title: raise
card: Raising Errors
line: Stop and say clearly that something is wrong.
minutes: 6
tags: python, errors
needs: except-statement
used: Refusing a negative price | Stopping when a setting is missing | Telling other programmers how to use your function
--- simple
You can create an error yourself with `raise`:

```python
def set_age(age):
    if age < 0:
        raise ValueError("Age can't be negative")
    return age

print(set_age(15))  # 15
```

Calling `set_age(-5)` stops with `ValueError: Age can't be negative`.

Why would you want an error? Because a clear stop now is better than a strange result later. A referee blows the whistle as soon as there's a foul, not at the end of the match.
--- understand
**Without the check,** a wrong value travels on quietly:

```python
def total(price, count):
    return price * count

print(total(100, -3))  # -300
```

Nothing looks broken, but the shop now owes the customer money. With a check, you find it at once:

```python
def total(price, count):
    if count < 1:
        raise ValueError(f"count must be at least 1, got {count}")
    return price * count

try:
    total(100, -3)
except ValueError as error:
    print(error)  # count must be at least 1, got -3
```

**Choose a fitting type:**

| Use | When |
|---|---|
| `ValueError` | The value isn't acceptable |
| `TypeError` | The type is wrong |
| `FileNotFoundError` | A needed file is missing |
| `NotImplementedError` | Not written yet |

**A good message** says what you expected and what you got. "Invalid" helps nobody.

**Raise or return?** If you return `-1` or `None` for a failure, the caller may forget to check. An exception is much harder to miss, because the program stops unless someone handles it.

**Passing it on.** Inside an `except`, a plain `raise` sends the same error onwards, for example after you've recorded it.

**How this connects to AI:** check your data before you train. Stopping in the first second because a column is missing is far better than finding out after six hours.
--- deep
**Fail fast.** Check inputs where they enter your program, and trust them afterwards. Checking everything everywhere adds noise.

**assert is different:**

```python
def normalise(values):
    total = sum(values)
    result = [v / total for v in values]
    assert abs(sum(result) - 1) < 1e-9, "should add up to 1"
    return result

print(normalise([1, 3]))  # [0.25, 0.75]
```

An `assert` says, "If this is false, my code has a bug." Python skips all of them when started with `python -O`. So never use it to check user input or permissions. Use `raise` for those.

**Keeping the original cause:**

```python
import json

def load_config(text):
    try:
        return json.loads(text)
    except json.JSONDecodeError as error:
        raise ValueError("the settings file is broken") from error

try:
    load_config("{oops")
except ValueError as error:
    print(error, "|", type(error.__cause__).__name__)
# the settings file is broken | JSONDecodeError
```

The caller gets a message that makes sense, and the technical details are still there. Use `from None` to hide them when they'd only confuse.

**Adding a note** works in Python 3.11 and newer. `error.add_note("while reading row 512")` adds a line to the message without changing the error's type.

**Reporting several problems at once.** If a form has five mistakes, don't raise on the first one. Collect them in a list, then raise once with all of them. People dislike fixing one thing only to be told about the next.

**For AI tools,** the error message may be read by the model. "date must look like 2027-01-15, got 'tomorrow'" lets it correct itself and try again. "Error 400" doesn't. But leave out secrets and internal paths, because the model may repeat them to the user.
--- quiz
? What does raise do?
- Makes a number larger
- Ignores an error
* Creates an error on purpose
- Prints a message and carries on
> The function stops there, and the caller finds out that something is wrong.
? A function gets a price of -50. What is the best reaction?
* Raise a ValueError with a clear message
- Carry on as normal
- Change it to 50 without telling anyone
- Return the text "oops"
> A clear stop now prevents strange results later.
? Which message helps most?
- Error
- Invalid value
- Something went wrong
* Marks must be 0 to 100, got 150
> It says what was expected and what arrived.

=== custom-exceptions
title: Custom Exceptions
line: Make your own named errors.
minutes: 6
tags: python, errors
needs: raise-statement
used: A "not enough money" error in a bank app | A "sold out" error in a shop | Telling different failures of an AI service apart
--- simple
Python's errors have general names. You can make your own for your project:

```python
class OutOfStockError(Exception):
    pass

def buy(item, stock):
    if stock == 0:
        raise OutOfStockError(f"{item} is sold out")
    return f"You bought {item}"

try:
    print(buy("headphones", 0))
except OutOfStockError as error:
    print("Sorry:", error)  # Sorry: headphones is sold out
```

The first two lines create the error. `class` makes a new type, and you'll learn all about it in the last section of this module. For now, copy the pattern.

`OutOfStockError` tells you much more than `ValueError`. It's like a smoke alarm compared with a general bell: the sound itself tells you what's wrong.
--- understand
**What's the benefit?** The caller can react to each problem in its own way:

```python
class PaymentError(Exception):
    pass

class CardExpiredError(PaymentError):
    pass

class NotEnoughMoneyError(PaymentError):
    pass

def pay(balance, price):
    if balance < price:
        raise NotEnoughMoneyError(f"you need ₹{price - balance} more")
    return balance - price

try:
    pay(100, 250)
except CardExpiredError:
    print("Please use another card")
except NotEnoughMoneyError as error:
    print("Sorry,", error)  # Sorry, you need ₹150 more
```

**A family of errors.** `CardExpiredError` and `NotEnoughMoneyError` are both kinds of `PaymentError`. So `except PaymentError` catches either one.

**Naming:** end the name with `Error`.

**When is it worth it?**

| Situation | Use |
|---|---|
| Someone will want to catch exactly this problem | Your own exception |
| A wrong value was sent | `ValueError` is enough |

Don't create ten for a small script.

**How this connects to AI:** libraries for AI services have their own exceptions, such as one for "too many requests" and one for "wrong key". Your code can wait and retry for the first, and stop at once for the second.
--- deep
**Carry data, not only text:**

```python
class NotEnoughMoneyError(Exception):
    def __init__(self, balance, price):
        self.balance = balance
        self.price = price
        super().__init__(f"balance is ₹{balance}, price is ₹{price}")

    @property
    def missing(self):
        return self.price - self.balance

try:
    raise NotEnoughMoneyError(100, 250)
except NotEnoughMoneyError as error:
    print(error)          # balance is ₹100, price is ₹250
    print(error.missing)  # 150
```

Code can now use `error.missing` without cutting numbers out of a sentence. Always call `super().__init__` with a message, or the error may print nothing useful.

**One parent per project.** Give your package a single base class:

```python
class AscendError(Exception):
    """Base class for all errors in this project."""

class LessonNotFoundError(AscendError):
    pass

print(issubclass(LessonNotFoundError, AscendError))  # True
```

Users can catch `AscendError` for everything from your package, without catching bugs from elsewhere.

**Inherit from `Exception`,** never from `BaseException`. The second is for things such as Ctrl + C, and `except Exception` wouldn't catch yours.

**Fit into Python's own tree when it helps.** `class ConfigMissingError(KeyError)` still works with code that already catches `KeyError`. Be careful, though: `KeyError` prints its message with quotes around it.

**Hide other people's errors at your border.** If your function uses a certain database library, don't let that library's exceptions leak out. Raise your own `from` the original. You can then change the library later without breaking every `except` in the program. It's the same idea as giving all AI providers one shared set of errors, so that switching from one to another changes only one file.
--- quiz
? Why make your own exception?
- Python's errors cost money
* To give a problem a clear name that can be caught by itself
- To make the program faster
- To hide mistakes
> The caller can then treat that problem differently from others.
? What should class MyError( ... ) have in the brackets?
* Exception
- try
- print
- Error
> Your error is a kind of Exception, so Python knows how to raise and catch it.
? CardError is a child of PaymentError. What does except PaymentError catch?
- Only PaymentError
- Every error in Python
* PaymentError and CardError
- Nothing
> Catching a parent also catches its children.
