=== python-import
title: Import
line: Use code that somebody else has already written.
minutes: 6
tags: python, modules
needs: python-functions
used: Rolling a dice with random | Working with dates | Loading an AI library
--- simple
Python has thousands of ready-made tools. They aren't all loaded at once, because that would be slow. You bring in what you need with `import`:

```python
import math

print(math.sqrt(25))  # 5.0
print(math.pi)        # 3.141592653589793
```

A file of Python tools is called a **module**. `math.sqrt` means "the `sqrt` tool from the `math` module".

Think of a toolbox in a cupboard. You don't carry every tool all day. You fetch the right box when you need it.

Put your imports at the top of the file.
--- understand
**Three ways to import:**

```python
import math
print(math.sqrt(16))  # 4.0

from math import sqrt
print(sqrt(16))  # 4.0

import math as m
print(m.sqrt(16))  # 4.0
```

| Style | Good for |
|---|---|
| `import math` | Most cases. You can see where each tool comes from |
| `from math import sqrt` | One or two tools you use often |
| `import numpy as np` | Libraries with a well-known short name |

**Avoid `from math import *`.** It brings in everything, and those names can replace yours without warning.

**`ModuleNotFoundError`** means Python can't find it. Usually it's one of these:

1. A spelling mistake.
2. It isn't installed. The lesson on `pip` covers that.
3. It's installed for a different Python on your computer.

**Don't name your file after a module.** If you save your work as `random.py`, then `import random` loads **your** file. The message is confusing: `module 'random' has no attribute 'randint'`. Rename your file.

**How this connects to AI:** data projects often begin with the same lines: `import numpy as np`, `import pandas as pd` and `import torch`. Everyone uses these short names, so you should too.
--- deep
**What import does:**

1. It looks for the module in a list of places, `sys.path`. Usually the folder of your script comes first, then Python's own library, then installed packages.
2. It **runs** the file from top to bottom.
3. It stores the result in `sys.modules`. A second import uses the stored one and doesn't run the file again.

Number 3 explains a common notebook problem. You edit your module, import it again, and nothing changes. Restart the notebook, or use `importlib.reload`.

```python
import sys
import math
print("math" in sys.modules)  # True
```

**The order most teams use,** with an empty line between groups: Python's own modules, installed packages, then your own files. Tools such as `ruff` sort them for you.

**Circular imports.** If `a.py` imports `b.py` and `b.py` imports `a.py`, one of them is only half loaded. You'll see `cannot import name ... (most likely due to a circular import)`. The best fix is to move the shared part into a third file.

**Slow imports.** Large AI libraries can take several seconds to load. In a command-line tool, importing them inside the function that needs them keeps `--help` quick. Use this only when the delay is real.

**Importing runs code.** That's an important safety point. A harmful package can act the moment it's imported, and some can act while being installed. Import only what you trust.

**Optional tools:**

```python
try:
    import a_package_that_is_not_installed
except ImportError:
    print("using the simple version")  # using the simple version
```
--- quiz
? What does import math do?
- Solves a sum
* Makes the tools in the math module available
- Installs Python
- Creates a file called math
> After that, you can write math.sqrt(25).
? After from math import sqrt, how do you use it?
- math.sqrt(9)
- import.sqrt(9)
* sqrt(9)
- sqrt.math(9)
> You brought in the name itself, so you don't need math. in front.
? You named your file random.py, and import random now acts strangely. Why?
* Python loads your file instead of its own
- random is broken today
- File names must be capitals
- import works only once
> Rename your file to something like dice_game.py.

=== built-in-modules
title: Built-in Modules
line: Free tools that come with Python.
minutes: 7
tags: python, modules
needs: python-import
used: Picking a random winner | Finding today's date | Listing the files in a folder
--- simple
Python comes with a large set of modules, called the **standard library**. You don't need to install them.

```python
import random
from datetime import date

print(random.randint(1, 6))       # a dice roll
print(random.choice(["tea", "coffee"]))
print(date.today())
```

People say that Python has "batteries included", like a toy that works as soon as you open the box.

Before you write something difficult, look for a module that already does it.
--- understand
**The most useful ones for a beginner:**

| Module | For |
|---|---|
| `random` | Random numbers and choices |
| `math` | Square roots, pi and rounding |
| `datetime` | Dates and times |
| `pathlib` | Files and folders |
| `json`, `csv` | Reading and writing data |
| `time` | Waiting and timing |
| `collections` | Counting and grouping |
| `statistics` | Average and median |

**Some examples:**

```python
import statistics
from collections import Counter
from datetime import date

print(statistics.mean([70, 80, 90]))     # 80
print(Counter("banana").most_common(1))  # [('a', 3)]

days = date(2027, 1, 26) - date(2027, 1, 1)
print(days.days)  # 25
```

**See what's inside a module** with `dir(math)`, or read `help(math.sqrt)`. The official documentation at docs.python.org has examples for all of them.

**Built-in functions are different.** `print`, `len` and `sum` are always there. Modules need an `import`.

**How this connects to AI:** `random` matters more than you'd think. Data is shuffled before training, and a model begins with random weights. To get the same result twice, you set a **seed**: `random.seed(42)`.
--- deep
**Repeatable randomness:**

```python
import random

random.seed(42)
a = [random.random() for _ in range(3)]
random.seed(42)
b = [random.random() for _ in range(3)]
print(a == b)  # True
```

The numbers come from a formula, so the same seed gives the same sequence. NumPy and PyTorch have their own seeds, and you must set each one. Even then, some GPU operations may differ slightly between runs.

**Never use `random` for secrets.** Its numbers can be predicted. For passwords and tokens, use `secrets`:

```python
import secrets
print(len(secrets.token_hex(16)))  # 32
```

**Measuring time correctly.** `time.time()` can jump when the computer adjusts its clock. Use `time.perf_counter()` to measure how long something takes.

**Time zones.** `datetime.now()` gives local time with no zone attached. Store times in UTC and convert them only to show them:

```python
from datetime import datetime, timezone, timedelta

utc = datetime(2027, 1, 15, 6, 30, tzinfo=timezone.utc)
india = timezone(timedelta(hours=5, minutes=30))
print(utc.astimezone(india).strftime("%H:%M"))  # 12:00
```

For places with summer time, use `zoneinfo` with a name such as `Europe/London`. On Windows, you may need to install the `tzdata` package too.

**More that are worth knowing:** `itertools` for combining loops, `functools` for `cache`, `re` for text patterns, `argparse` for command-line options, `logging`, `sqlite3` for a small database, `subprocess` for running other programs, and `unittest` for tests.

**Why prefer the standard library?** There's nothing to install, and it's looked after with Python itself. Each extra package is one more thing that can break. Python does sometimes remove old modules: version 3.13 dropped nineteen, including `cgi`.
--- quiz
? What is the standard library?
- A building full of books
- A paid add-on
* Modules that come with Python
- A list of errors
> You can import them without installing anything.
? Which module picks a random item from a list?
* random
- math
- json
- datetime
> Use random.choice(my_list).
? Why would you call random.seed(42)?
- To get larger numbers
- To make the numbers secret
- To plant 42 numbers
* To get the same random numbers each time
> That makes an experiment repeatable.

=== creating-modules
title: Creating Modules
line: Split your program into several tidy files.
minutes: 7
tags: python, modules
needs: python-import
used: Keeping all the price calculations in one file | Using the same helper in three projects | Organising an AI project
--- simple
Any Python file is a module. To make one, just save a file.

**tools.py**

```
def add_tax(price):
    return price * 1.18
```

**main.py**, in the same folder:

```
import tools

print(tools.add_tax(100))
```

Then run `python main.py`.

Notice that you write `import tools`, without `.py`.

As a program grows, one long file becomes like a drawer with everything thrown in. Separate files are like separate drawers, each with a label.
--- understand
**A line you'll see everywhere:**

```python
def add_tax(price):
    return price * 1.18

if __name__ == "__main__":
    print("Testing:", round(add_tax(100), 2))
```

When you import a file, Python **runs** it. Without this check, the test line would print every time someone imports your module.

- If you **run** the file directly, `__name__` is `"__main__"`, so the test runs.
- If you **import** it, `__name__` is the name of the module, so the test is skipped.

**How to split a project:** put things together that belong together.

```
my_project/
    main.py         starts the program
    prices.py       calculations
    storage.py      reading and writing files
```

**A package** is a folder of modules. It usually has a file called `__init__.py`, which may be empty:

```
shop/
    __init__.py
    prices.py
    storage.py
```

Then write `from shop.prices import add_tax`.

**If your import fails,** check that both files are in the same folder, that you run the program from that folder and that your file isn't named after an existing module.

**How this connects to AI:** code often starts in a notebook. When it works, move the functions into files such as `data.py`, `model.py` and `train.py`. Then you can test them and use them again.
--- deep
**Run packages with `-m`.** Inside a package, files can import their neighbours with a dot: `from .prices import add_tax`. If you run such a file directly, you get `attempted relative import with no known parent package`. Run it from the project folder instead:

```
python -m shop.storage
```

**A layout that many projects use:**

```
my_project/
    pyproject.toml
    src/
        shop/
            __init__.py
            prices.py
    tests/
        test_prices.py
```

With `pyproject.toml`, you can install your own project with `pip install -e .`. Your code can then be imported from anywhere on your computer, and changes work immediately. This is much better than changing `sys.path` by hand.

**Keep the top of a module quiet.** Importing it shouldn't download files, open connections or train a model. Put such work in functions. Otherwise even a simple test becomes slow and fragile.

This matters more on Windows and Mac. When you use several processes, for example in a PyTorch `DataLoader`, each new process may import your main file again. Without `if __name__ == "__main__":`, you get an error, or processes that keep starting more processes.

**Private names.** A name that begins with an underscore, such as `_clean`, means "please don't use this from outside". Python doesn't stop anyone, but people respect it.

**Which way do imports point?** Let `main.py` import `prices.py`, and never the reverse. If the simple modules at the bottom know nothing about the ones above, you avoid circular imports and can reuse them anywhere.
--- quiz
? How do you turn a Python file into a module?
- Pay for a licence
* Save it. Every Python file is one
- Add the word module to it
- Move it to the desktop
> Another file in the same folder can import it by name, without .py.
? Why use if __name__ == "__main__":?
* So that code runs only when you run the file directly
- To name your program
- To make the file private
- To speed up imports
> When the file is imported, that part is skipped.
? Your helper file is called tools.py. How do you import it?
- import tools.py
- open tools
- import "tools"
* import tools
> Leave out the ending.

=== pip
title: pip
card: Installing Packages With pip
line: Add tools made by people all over the world.
minutes: 7
tags: python, modules
needs: python-import
used: Installing a library for charts | Installing the tools for machine learning | Setting up somebody else's project
--- simple
Some tools don't come with Python. You can install them with **pip**, Python's package installer.

In the **terminal**, not inside Python, type:

```
python -m pip install requests
```

Pip downloads the package from **PyPI**, a website with hundreds of thousands of free packages. Then you can import it.

It's like an app store for Python. The phone comes with some apps, and you add the rest.

On Mac and Linux, type `python3` instead of `python`.

It's best to do this inside a **virtual environment**. That's the next lesson.
--- understand
**Useful commands:**

| Command | Does |
|---|---|
| `python -m pip install pandas` | Installs a package |
| `python -m pip install pandas==2.3.0` | Installs an exact version |
| `python -m pip install --upgrade pandas` | Gets the newest version |
| `python -m pip uninstall pandas` | Removes it |
| `python -m pip list` | Shows what you have |
| `python -m pip show pandas` | Shows details |

**Why `python -m pip` and not just `pip`?** Many computers have more than one Python. This way, the package goes to the same Python that runs your code.

**Sharing your project.** List what it needs in a file called `requirements.txt`:

```
pandas==2.3.0
requests==2.32.4
```

Another person installs everything with one command:

```
python -m pip install -r requirements.txt
```

**The install name and the import name can differ:**

| Install | Import |
|---|---|
| `scikit-learn` | `sklearn` |
| `opencv-python` | `cv2` |
| `pillow` | `PIL` |

**If you see `SyntaxError` after typing `pip install`,** you're probably inside Python at the `>>>` prompt. Type `exit()` first.

**How this connects to AI:** setting up an AI project usually begins with `pip install`. Some of these packages are very large. PyTorch with GPU support can be several gigabytes, so use a good connection.
--- deep
**Versions mean something.** In `2.3.1`, many projects use this plan:

- **2** is the major version. Things may break.
- **3** is the minor version. New features are added.
- **1** is the patch. Only bugs are fixed.

It's called **semantic versioning**. It's a promise made by people, so it isn't always kept. Python itself doesn't follow it strictly.

**Pin versions** for anything that must keep working. `pip freeze > requirements.txt` saves the exact versions of **everything** installed, including packages that came along with others. A common approach is to keep a short list of what you chose and a separate "lock" file with every exact version.

**Conflicts.** Package A may need `numpy<2`, while package B needs `numpy>=2`. Pip tells you that it can't find a solution. Try other versions, or use a separate environment for each project.

**Is it safe?** Anyone can upload to PyPI. Attackers use names that look like popular ones, such as `reqeusts`, and hope that you mistype. This is called **typosquatting**. There's also a new version of the trick. AI assistants sometimes invent package names that don't exist, and attackers register those names. So before installing a package you don't know:

1. Check the spelling on pypi.org.
2. Look at its age, its project page and who maintains it.
3. Be extra careful if only a chatbot mentioned it.

**Wheels.** Most packages come ready to use, as files ending in `.whl`. If there's none for your system or your Python version, pip tries to build it from source, and you see long messages about a missing compiler. A brand-new version of Python is a common reason. Using a version that's one year older often solves it.

**uv** is a newer tool that does the same jobs as pip and is much faster. Many AI projects use it. The ideas are the same.
--- quiz
? Where do you type pip install commands?
- In a Python file
- In the browser
* In the terminal
- At the >>> prompt
> pip is a command for the terminal, not Python code.
? What is requirements.txt for?
* Listing the packages a project needs
- Saving passwords
- Writing your homework
- Storing error messages
> Anyone can then install them all with one command.
? A chatbot suggests a package you've never heard of. What should you do first?
- Install it quickly
- Install it twice
- Ask for a longer name
* Check that it's real and trustworthy on PyPI
> Chatbots can invent names, and attackers may register them.

=== virtual-environment
title: Virtual Environment
line: A separate box of packages for each project.
minutes: 7
tags: python, modules
needs: pip
used: Two projects that need different versions | Trying a new library safely | Sharing a project that works on every computer
--- simple
Imagine two projects. One needs version 1 of a package, and the other needs version 2. If both use the same Python, one of them breaks.

A **virtual environment** gives each project its own separate set of packages.

Think of school lunch boxes. Each child has their own. What's in one doesn't change the others.

You need three commands in the terminal, inside your project folder:

```
python -m venv .venv
.venv\Scripts\activate
python -m pip install requests
```

That's for Windows. On Mac and Linux, the second line is `source .venv/bin/activate`, and you type `python3` in the first.

When `(.venv)` appears at the start of the line, it's working.
--- understand
**What each command does:**

1. `python -m venv .venv` creates a folder called `.venv`, with its own place for packages. You do this **once** per project.
2. `activate` tells this terminal to use it. You do this **each time** you open a new terminal.
3. `pip install` now puts packages in this folder only.

To leave, type `deactivate`.

**If Windows says that running scripts is disabled,** PowerShell is blocking the activate script. Use Command Prompt instead, or ask an adult or your IT person before you change a security setting. You can also skip activation and write `.venv\Scripts\python` in place of `python`.

**In VS Code,** press Ctrl + Shift + P, choose **Python: Select Interpreter** and pick the one in `.venv`. If VS Code underlines an import that you know is installed, this is usually the reason.

**Don't share the `.venv` folder.** It's large, and it works only on your computer. Add `.venv/` to `.gitignore`, and share `requirements.txt` instead.

**Something broken?** Delete the `.venv` folder and make it again. Your code isn't inside it, so nothing is lost.

**How this connects to AI:** AI libraries change quickly and are strict about versions. One environment per project saves many hours of confusion.
--- deep
**It's simpler than it sounds.** The folder holds a small link or copy of Python, plus its own `site-packages`. Activating mostly puts that folder first in your `PATH`, so typing `python` finds it. That's why running `.venv\Scripts\python` directly works just as well.

**Check which one you're using:**

```python
import sys
print(sys.prefix != sys.base_prefix)
```

This prints `True` inside a virtual environment.

**You can't move it.** Full paths are written into its files. If you rename or move the project folder, create the environment again.

**It doesn't include everything:**

| Tool | Keeps separate |
|---|---|
| `venv` | Python packages |
| `uv` | Packages, and it can also install Python versions |
| `conda` | Packages, Python and some system libraries |
| Docker | Nearly the whole system |

GPU drivers belong to the computer itself. No virtual environment can fix an old driver.

**`externally-managed-environment`.** On many Linux systems and with Homebrew on Mac, pip refuses to install outside a virtual environment, because that could break tools the system needs. The right answer is to create one, not to force it with `--break-system-packages`.

**For command-line tools** that you want everywhere, such as `ruff`, use `pipx` or `uv tool install`. Each tool gets its own hidden environment.

**It isn't a security wall.** A harmful package inside an environment can still read your files. It separates versions and doesn't protect you from bad code. To run code you don't trust, including code written by an AI agent, use a container or a separate machine with limited access.
--- quiz
? Why use a virtual environment?
- To make Python look better
* To give each project its own packages
- To play games in VR
- To hide your code
> One project can then use different versions from another.
? You open a new terminal, and your packages seem to be missing. What did you probably forget?
* To activate the environment
- To reinstall Windows
- To pay for pip
- To rename your file
> Activate it in each new terminal, and look for (.venv) at the start of the line.
? What should you share with a teammate?
- The whole .venv folder
- Your password
* requirements.txt
- Nothing
> They can build their own environment from it. The .venv folder works only on your computer.
