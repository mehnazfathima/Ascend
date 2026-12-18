=== python-classes
title: Classes
line: A plan for making your own kind of thing.
minutes: 7
tags: python, oop
needs: python-functions, dictionaries
used: Players in a game | Customers in a shop app | A neural network in PyTorch
--- simple
Python gives you types such as text, numbers and lists. With a **class**, you can make your **own** type.

```python
class Dog:
    def bark(self):
        print("Woof!")

my_dog = Dog()
my_dog.bark()  # Woof!
```

A class is a **plan**. Think of the drawing of a house. You can't live in a drawing, but you can build many houses from it.

- `class Dog:` is the plan.
- `Dog()` builds one real dog from it.

This way of organising code is called **object-oriented programming**, or **OOP**.
--- understand
**Why not just use dictionaries?** You could store a dog like this:

```python
dog = {"name": "Bruno", "age": 3}
```

That holds data, but it can't **do** anything. A class keeps the data and the actions together:

```python
class Dog:
    def __init__(self, name):
        self.name = name

    def bark(self):
        print(self.name, "says woof")

bruno = Dog("Bruno")
bruno.bark()  # Bruno says woof
```

The next lessons explain each part: objects, `__init__`, `self` and methods.

**Names:** classes start with a capital letter and have no underscores, as in `Student` or `BankAccount`. That makes them easy to tell apart from functions.

**You've used classes from the start.** `str`, `list` and `dict` are classes. When you write `"hi".upper()`, you're using an action that belongs to the `str` class.

**When is a class useful?**

| Situation | Use |
|---|---|
| Data and actions that belong together | A class |
| Many things of the same kind | A class |
| One simple calculation | A function |

**How this connects to AI:** in PyTorch, you build a neural network by writing a class. In scikit-learn, every model is a class: `model = DecisionTreeClassifier()`.
--- deep
**Data only? Use a dataclass.** It writes the routine parts for you:

```python
from dataclasses import dataclass

@dataclass
class Student:
    name: str
    marks: int = 0

a = Student("Asha", 91)
print(a)                         # Student(name='Asha', marks=91)
print(a == Student("Asha", 91))  # True
```

You get `__init__`, a readable print and a sensible `==`. It's the usual choice for settings and records. Add `frozen=True` if the values shouldn't change.

**A class is an object too.** `Dog` without brackets is a value. You can put it in a dictionary or pass it to a function:

```python
class Cat:
    sound = "meow"

class Cow:
    sound = "moo"

animals = {"cat": Cat, "cow": Cow}
print(animals["cow"]().sound)  # moo
```

Many AI tools choose a model this way, from a name in a settings file.

**Do you need a class at all?** If it has only `__init__` and one method, a function is probably enough. Python doesn't force you to put everything in classes, as some languages do.

**When classes really help:**

- Some **state** changes over time, such as a game, a connection or a model being trained.
- Several functions keep passing the same five values to each other.
- You need many versions that can be swapped, such as different storage systems.

**Don't design for an imagined future.** Start with functions and simple data. Turn them into a class when you notice one of the signs above. Changing simple code into a class is easy. Removing a complicated set of classes that nobody needed isn't.
--- quiz
? What is a class?
- A room with students
- A kind of loop
* A plan for making objects
- A type of error
> You can build many objects from one class.
? Which class name follows Python's style?
* BankAccount
- bank_account
- bankaccount
- BANK ACCOUNT
> Each word starts with a capital, and there are no underscores or spaces.
? What can a class hold that a plain dictionary can't offer so neatly?
- Numbers
- Text
- More than ten values
* Data and the actions that go with it
> Methods live together with the data they use.

=== python-objects
title: Objects
line: A real thing made from a class.
minutes: 6
tags: python, oop
needs: python-classes
used: Every player in an online game | Every product in a shop | Every trained model in an experiment
--- simple
An **object** is one real thing built from a class.

```python
class Student:
    pass

asha = Student()
ravi = Student()

asha.name = "Asha"
ravi.name = "Ravi"

print(asha.name)  # Asha
print(ravi.name)  # Ravi
```

One class, two objects. Each has its own data.

A class is like a cookie cutter, and objects are the cookies. They share a shape, but you can decorate each one differently. Eating one doesn't change the others.

Another word for object is **instance**: `asha` is an instance of `Student`.
--- understand
**Attributes** are the values stored on an object. Reach them with a dot:

```python
class Player:
    pass

p = Player()
p.score = 0
p.score += 10
print(p.score)  # 10
```

Asking for one that doesn't exist gives an `AttributeError`. Check the spelling first.

Adding attributes one by one like this is easy to forget. The next lesson shows the usual way, with a constructor.

**Check what something is:**

```python
class Student:
    pass

s = Student()
print(isinstance(s, Student))  # True
print(type(s).__name__)        # Student
```

**Two names can share one object:**

```python
a = Student()
a.name = "Asha"
b = a
b.name = "Meera"
print(a.name)  # Meera
```

`b = a` doesn't make a copy. Both names point to the same student, just as with lists.

**Everything in Python is an object.** Numbers, text, lists and even functions. That's why you see dots everywhere, as in `"hi".upper()`.

**How this connects to AI:** in scikit-learn, `model = LinearRegression()` gives you an object. After training, what it learned is stored in attributes such as `model.coef_`. Make two objects, and you can train and compare two models.
--- deep
**What's inside?** Most objects keep their attributes in a dictionary:

```python
class Player:
    pass

p = Player()
p.name = "Asha"
p.score = 10
print(vars(p))  # {'name': 'Asha', 'score': 10}
```

It's a quick way to look inside an object when you're searching for a bug.

**A spelling mistake creates a new attribute:**

```python
p.scroe = 50
print(p.score)  # 10
```

No error, and the score hasn't changed. Type checkers catch this, and so does `__slots__`, which fixes the list of allowed names and saves memory when you have millions of objects:

```python
class Point:
    __slots__ = ("x", "y")

point = Point()
point.x = 1
try:
    point.z = 5
except AttributeError:
    print("no such attribute")  # no such attribute
```

**Equal or the same?** By default, two objects are equal only if they're the same object, even when their data matches. Dataclasses change that, or you can write `__eq__` yourself.

**Copying.** `copy.copy(obj)` makes a new object but shares any lists inside. `copy.deepcopy(obj)` copies everything. With a PyTorch model, `best = model` isn't a saved copy. It's the same model, and it keeps changing as you train. Use `copy.deepcopy(model.state_dict())` to keep the best version.

**When does an object go away?** Standard Python counts how many references point to it, and frees it when the count reaches zero. Objects that point to each other in a circle are cleaned up later by the garbage collector. That's why a large tensor stays in GPU memory if some forgotten list still holds it. Storing `loss` in a list for a graph keeps much more than one number alive. Store `loss.item()` instead.
--- quiz
? What is an object?
- A plan
* One real thing built from a class
- A file
- A kind of error
> You can make many objects from the same class.
? asha and ravi are two Student objects. You change asha.name. What happens to ravi.name?
- It changes too
- It's deleted
- You get an error
* Nothing
> Each object has its own data.
? What is an attribute?
* A value stored on an object
- A type of loop
- A Python file
- A comment
> You reach it with a dot, as in player.score.

=== constructors
title: Constructors
line: Set up a new object the moment it's made.
minutes: 7
tags: python, oop
needs: python-objects
used: Giving a new player a name and zero points | Opening an account with a starting balance | Setting the size of a neural network
--- simple
It's easy to forget something if you add attributes one at a time. A **constructor** does it for you when the object is created:

```python
class Student:
    def __init__(self, name, age):
        self.name = name
        self.age = age

asha = Student("Asha", 15)
print(asha.name, asha.age)  # Asha 15
```

`__init__` has two underscores on each side. It's short for "initialise". Python runs it automatically when you write `Student("Asha", 15)`.

What's `self`? It means **this object**. `self.name = name` says, "Store this name on this student."

It's like filling in a form when you join a library. You can't get a card until the important boxes are filled in.
--- understand
**Where do the values go?**

```
Student("Asha", 15)
           │     │
__init__(self, name, age)
```

Python supplies `self` by itself, so you send two values, not three.

**The most common mistake** is leaving out `self.`:

```python
class Student:
    def __init__(self, name):
        name = name        # does nothing useful

s = Student("Asha")
print(hasattr(s, "name"))  # False
```

Without `self.`, the name is only a local variable, and it disappears when `__init__` ends.

**Defaults and starting values:**

```python
class Player:
    def __init__(self, name, lives=3):
        self.name = name
        self.lives = lives
        self.score = 0

p = Player("Ravi")
print(p.lives, p.score)  # 3 0
```

`score` always starts at 0, so nobody needs to send it.

**Check the values here.** Then a broken object can't exist:

```python
class Account:
    def __init__(self, balance):
        if balance < 0:
            raise ValueError("balance can't be negative")
        self.balance = balance

print(Account(500).balance)  # 500
```

**How this connects to AI:** when you write `RandomForestClassifier(n_estimators=100)`, you're calling a constructor. The model is set up with your choices, but it hasn't learned anything yet.
--- deep
**Class attributes are shared:**

```python
class Dog:
    legs = 4           # shared by all dogs
    tricks = []        # shared too. That's a bug!

    def __init__(self, name):
        self.name = name

a, b = Dog("Bruno"), Dog("Moti")
a.tricks.append("sit")
print(b.tricks)  # ['sit']
```

Bruno learned a trick, and Moti knows it too. Constants such as `legs` are fine at the class level. Lists and dictionaries belong in `__init__`, as `self.tricks = []`.

**In a dataclass,** Python protects you from this and gives an error for a list default. Write `field(default_factory=list)`:

```python
from dataclasses import dataclass, field

@dataclass
class Dog:
    name: str
    tricks: list = field(default_factory=list)

a, b = Dog("Bruno"), Dog("Moti")
a.tricks.append("sit")
print(b.tricks)  # []
```

**Other ways to create an object.** A `classmethod` works well as a second constructor:

```python
class Student:
    def __init__(self, name, marks):
        self.name = name
        self.marks = marks

    @classmethod
    def from_text(cls, text):
        name, marks = text.split(",")
        return cls(name, int(marks))

print(Student.from_text("Asha,91").marks)  # 91
```

`from_pretrained` in Hugging Face is the same idea: it builds a model from saved files.

**Keep `__init__` light.** Store values and check them. Don't download files or start long jobs, because then creating the object in a test becomes slow and can fail for strange reasons.

**Pass in what it needs.** Write `ChatApp(client)` instead of creating the client inside. In a test, you can then pass a fake one that costs nothing. This is called **dependency injection**, and it's very useful when the real client is a paid AI service.

Strictly speaking, `__new__` creates the object and `__init__` fills it in. You'll rarely need to write `__new__`.
--- quiz
? When does __init__ run?
- When the program ends
- When you print the object
* When an object is created
- Only if you call it by name
> Python runs it for you when you write Student("Asha", 15).
? What does self mean?
* This object
- The class file
- The user
- The computer
> self.name is the name that belongs to this one object.
? In __init__, you write age = age instead of self.age = age. What happens?
- It works the same
- Python stops with a syntax error
- Every object gets the same age
* The age isn't saved on the object
> Without self., it's only a local variable that disappears.

=== python-methods
title: Methods
line: The things an object can do.
minutes: 7
tags: python, oop
needs: constructors
used: Adding money to an account | Moving a character in a game | Training a model with fit
--- simple
A **method** is a function that belongs to a class. It's something the object can **do**.

```python
class Account:
    def __init__(self, owner):
        self.owner = owner
        self.balance = 0

    def deposit(self, amount):
        self.balance += amount

    def show(self):
        print(self.owner, "has", self.balance)

a = Account("Asha")
a.deposit(500)
a.deposit(200)
a.show()  # Asha has 700
```

Attributes are what an object **has**. Methods are what it **does**. A phone has a battery level and a colour, and it can ring and take photos.

Every method has `self` as its first parameter, so that it knows which object it's working on.
--- understand
**What happens with `self`?** These two lines do the same thing:

```
a.deposit(500)
Account.deposit(a, 500)
```

Python puts the object in front for you. If you forget `self` in the `def` line, you'll see this confusing message:

```
TypeError: deposit() takes 1 positional argument but 2 were given
```

You sent one value, and Python added the object. That makes two.

**Methods can use each other,** through `self`:

```python
class Cart:
    def __init__(self):
        self.prices = []

    def add(self, price):
        self.prices.append(price)

    def total(self):
        return sum(self.prices)

    def summary(self):
        return f"{len(self.prices)} items, ₹{self.total()}"

cart = Cart()
cart.add(120)
cart.add(80)
print(cart.summary())  # 2 items, ₹200
```

**Make printing useful with `__str__`:**

```python
class Student:
    def __init__(self, name):
        self.name = name

    def __str__(self):
        return f"Student: {self.name}"

print(Student("Asha"))  # Student: Asha
```

Without it, you'd see something like `<__main__.Student object at 0x7f...>`.

**How this connects to AI:** nearly every scikit-learn model has the same two methods. `model.fit(x, y)` learns from data, and `model.predict(x)` gives answers. Learn them once, and you can use many different models.
--- deep
**Special methods** have two underscores on each side. They connect your class to Python's own signs and functions:

```python
class Money:
    def __init__(self, paise):
        self.paise = paise

    def __add__(self, other):
        return Money(self.paise + other.paise)

    def __eq__(self, other):
        return isinstance(other, Money) and self.paise == other.paise

    def __repr__(self):
        return f"Money({self.paise})"

print(Money(150) + Money(50))             # Money(200)
print(Money(100) == Money(100))           # True
```

| You write | Python calls |
|---|---|
| `len(x)` | `x.__len__()` |
| `x[i]` | `x.__getitem__(i)` |
| `x + y` | `x.__add__(y)` |
| `x(...)` | `x.__call__(...)` |

A PyTorch `Dataset` is a class with `__len__` and `__getitem__`. A model is used like a function, `model(x)`, because of `__call__`. It runs your `forward` method plus some extra steps, so don't call `forward` yourself.

If you write `__eq__`, objects can no longer go into sets unless you also write `__hash__`.

**Three kinds of methods:**

```python
class Temperature:
    def __init__(self, celsius):
        self.celsius = celsius

    @classmethod
    def from_fahrenheit(cls, f):
        return cls((f - 32) * 5 / 9)

    @staticmethod
    def is_valid(celsius):
        return celsius >= -273.15

print(Temperature.from_fahrenheit(212).celsius)  # 100.0
print(Temperature.is_valid(-300))                # False
```

A normal method gets the object. A class method gets the class. A static method gets neither, so it could also be an ordinary function.

**Change or return, but not both.** `list.sort()` changes the list and returns `None`, while `sorted()` returns a new one. Follow the same habit in your classes, so nobody has to guess.
--- quiz
? What is a method?
* A function that belongs to a class
- A variable on an object
- A Python file
- A kind of list
> Attributes are what an object has. Methods are what it does.
? What is the first parameter of a normal method?
- name
- init
- object
* self
> It's how the method knows which object to work on.
? You get "takes 1 positional argument but 2 were given" for a.deposit(500). What is the likely cause?
- 500 is too large
* You forgot self in the def line
- The object is empty
- deposit is a reserved word
> Python sends the object as the first value, so the method needs self to receive it.

=== inheritance
title: Inheritance
line: Build a new class on top of an old one.
minutes: 7
tags: python, oop
needs: python-methods
used: Different kinds of game characters | Savings and current accounts | Building your own neural network
--- simple
A new class can **inherit** from another. It gets everything the old one has, and you add what's different.

```python
class Animal:
    def __init__(self, name):
        self.name = name

    def eat(self):
        print(self.name, "is eating")

class Dog(Animal):
    def bark(self):
        print(self.name, "says woof")

bruno = Dog("Bruno")
bruno.eat()   # Bruno is eating
bruno.bark()  # Bruno says woof
```

`class Dog(Animal)` means "a dog is a kind of animal".

It's like a family. A child gets some things from a parent, such as eye colour, and also has talents of their own.

- `Animal` is the **parent** class.
- `Dog` is the **child** class.
--- understand
**Change what you inherit.** Write a method with the same name, and the child's version wins. This is called **overriding**:

```python
class Animal:
    def speak(self):
        return "..."

class Cat(Animal):
    def speak(self):
        return "Meow"

print(Animal().speak())  # ...
print(Cat().speak())     # Meow
```

**Add to the parent's work with `super()`:**

```python
class Person:
    def __init__(self, name):
        self.name = name

class Student(Person):
    def __init__(self, name, school):
        super().__init__(name)
        self.school = school

s = Student("Asha", "Ascend School")
print(s.name, "-", s.school)  # Asha - Ascend School
```

`super()` means "the parent". If you write your own `__init__` and forget this line, the parent's attributes are never created. You then get an `AttributeError` later.

**Test with a sentence.** Say "A ___ is a ___":

- A dog **is an** animal. Inheritance fits.
- A car **is an** engine? No. A car **has** an engine, so store the engine as an attribute.

**How this connects to AI:** to make your own network in PyTorch, you inherit from `nn.Module`. The parent already knows how to keep track of the weights and move them to a GPU. You write only the layers and how the data flows through them.
--- deep
**Composition is often better.** Inheritance ties two classes closely, and a change in the parent can break every child. Compare:

```python
class Engine:
    def start(self):
        return "engine on"

class Car:
    def __init__(self, engine):
        self.engine = engine

    def start(self):
        return self.engine.start()

print(Car(Engine()).start())  # engine on
```

To use an electric motor, pass in a different object. No new family tree is needed. A common piece of advice is "prefer composition over inheritance". Use inheritance when the child truly is a kind of the parent, and keep it to one or two levels.

**Children should keep the parent's promises.** If code works with the parent, it should work with any child. If `Bird` has `fly()`, then `Penguin(Bird)` is a problem. This is known as the **Liskov substitution principle**.

**The order of search.** With several parents, Python uses a fixed order, called the MRO:

```python
class A:
    def hi(self): return "A"
class B(A):
    def hi(self): return "B" + super().hi()
class C(A):
    def hi(self): return "C" + super().hi()
class D(B, C):
    pass

print(D().hi())  # BCA
print([c.__name__ for c in D.__mro__])  # ['D', 'B', 'C', 'A', 'object']
```

Notice that `super()` in `B` called `C`, not `A`. It means "next in the order", not exactly "my parent".

**In PyTorch,** call `super().__init__()` before you create any layers. If you forget, you'll see `cannot assign module before Module.__init__() call`.

**Don't inherit from `dict` or `list` without care.** Some of their built-in methods ignore the ones you override. Use `collections.UserDict`, or keep a dictionary inside your class.

**Checking for a family:** `isinstance(bruno, Animal)` is `True` for a `Dog`, while `type(bruno) == Animal` is `False`. That's one more reason to prefer `isinstance`.
--- quiz
? class Dog(Animal) means what?
- Animal is a kind of Dog
* Dog gets what Animal has
- Dog and Animal are equal
- Dog deletes Animal
> Dog is the child class, and Animal is the parent.
? Parent and child both have a speak method. Which one does a child object use?
* The child's
- The parent's
- Both, always
- Neither
> The child's version overrides the parent's. Use super() to run the parent's as well.
? Which one is a good use of inheritance?
- A car is an engine
- A house is a door
* A savings account is an account
- A phone is a battery
> Use it when "is a kind of" is true. For "has a", store one object inside the other.

=== polymorphism
title: Polymorphism
line: The same instruction, and each object does it in its own way.
minutes: 6
tags: python, oop
needs: inheritance
used: Drawing different shapes | Paying by card, cash or UPI | Swapping one AI model for another
--- simple
**Polymorphism** is a long word for a simple idea: different objects can answer the same call in their own way.

```python
class Dog:
    def speak(self):
        return "Woof"

class Cat:
    def speak(self):
        return "Meow"

for animal in [Dog(), Cat()]:
    print(animal.speak())
```

This prints `Woof`, then `Meow`.

The loop doesn't need to know which animal it has. It just says "speak".

Think of the play button. It looks the same on a music app, a video app and a toy. You press it, and each does its own thing.

The word comes from Greek and means "many forms".
--- understand
**Without it,** you'd need a long list of questions:

```
if kind == "circle":
    area = 3.14 * r * r
elif kind == "square":
    area = side * side
elif ...
```

Every new shape means changing this code. **With it,** each shape knows its own area:

```python
import math

class Circle:
    def __init__(self, r):
        self.r = r
    def area(self):
        return math.pi * self.r ** 2

class Square:
    def __init__(self, side):
        self.side = side
    def area(self):
        return self.side ** 2

shapes = [Circle(1), Square(2)]
print(round(sum(s.area() for s in shapes), 2))  # 7.14
```

To add a triangle, write a `Triangle` class with an `area` method. The last line stays the same.

**Inheritance isn't required.** In Python, it's enough that the method exists. People call this **duck typing**: if it walks like a duck and quacks like a duck, treat it as a duck.

**You already use it.** `len()` works on text, lists and dictionaries. `+` adds numbers and joins text.

**How this connects to AI:** all scikit-learn models have `fit` and `predict`. You can swap a decision tree for another model by changing one line, and the rest of your program doesn't notice.
--- deep
**Comparing models with one loop:**

```python
class AlwaysZero:
    def predict(self, xs):
        return [0 for _ in xs]

class Threshold:
    def __init__(self, cut):
        self.cut = cut
    def predict(self, xs):
        return [int(x > self.cut) for x in xs]

xs, answers = [1, 5, 9, 2], [0, 1, 1, 0]
for model in [AlwaysZero(), Threshold(4)]:
    guesses = model.predict(xs)
    score = sum(g == a for g, a in zip(guesses, answers)) / len(xs)
    print(type(model).__name__, score)
```

This prints `AlwaysZero 0.5` and `Threshold 1.0`. Starting with a very simple model like the first is good practice. It's a **baseline**, and it shows whether a clever model is really better.

**Writing the expectation down.** Duck typing is flexible, but where does it say which methods are needed? A `Protocol` does that without inheritance:

```python
from typing import Protocol

class Model(Protocol):
    def predict(self, xs: list) -> list: ...

def accuracy(model: Model, xs: list, answers: list) -> float:
    guesses = model.predict(xs)
    return sum(g == a for g, a in zip(guesses, answers)) / len(xs)
```

A type checker warns you when something without `predict` is passed in.

**Different behaviour for built-in types.** When you can't add a method to a class, `functools.singledispatch` chooses a function by the type of its first argument.

**Adapters.** Two AI services may offer the same thing under different names. Write one small class for each, all with the same method, such as `ask(prompt)`. The rest of your app uses only `ask`, and you can change the provider in one place.

**The same name should mean the same thing.** If `predict` gives labels in one class and probabilities in another, swapping them causes silent errors. scikit-learn uses a separate method, `predict_proba`, for that reason.
--- quiz
? What is polymorphism?
- Having many files
- One object with many names
* Different objects answering the same call in their own way
- A kind of error
> Both Dog and Cat can speak, and each does it differently.
? You have a loop that calls shape.area(). What do you change to support a new shape?
* Nothing in the loop. Write a class with an area method
- Rewrite the whole loop
- Add ten if lines
- Rename the old shapes
> The loop only needs each object to have an area method.
? What does duck typing mean?
- Typing very fast
- Only animals can be classes
- Python checks every type first
* What matters is which methods an object has
> If it has the right method, Python will use it, whatever its class.

=== encapsulation
title: Encapsulation
line: Keep the inside safe, and offer a simple way to use it.
minutes: 7
tags: python, oop
needs: python-methods
used: A bank balance nobody can change by mistake | A coffee machine with two buttons | Using an AI model without knowing the maths inside
--- simple
When you drive a car, you use the wheel and the pedals. You don't touch the engine. The complicated part is hidden, and you get a few simple controls.

In code, this is called **encapsulation**. Keep the data inside the object, and change it only through methods:

```python
class Account:
    def __init__(self):
        self._balance = 0

    def deposit(self, amount):
        if amount <= 0:
            raise ValueError("amount must be positive")
        self._balance += amount

    def get_balance(self):
        return self._balance

a = Account()
a.deposit(500)
print(a.get_balance())  # 500
```

The underscore in `_balance` means: "This is private. Please don't touch it from outside."
--- understand
**Why not change the balance directly?** Because then anyone could write `a.balance = -9999`, and nothing would check it. With `deposit`, every change passes the same test.

**Python trusts you.** The underscore is a request, not a lock:

```python
class Box:
    def __init__(self):
        self._secret = 1

b = Box()
print(b._secret)  # 1
```

It works, but you shouldn't do it. The owner of the class may change the inside at any time.

| Name | Meaning |
|---|---|
| `balance` | Public. Anyone may use it |
| `_balance` | Private by agreement |
| `__balance` | Python changes the name inside, to avoid clashes |

**A neater way to read a value: `@property`.** It looks like an attribute but runs a method:

```python
class Account:
    def __init__(self, balance):
        self._balance = balance

    @property
    def balance(self):
        return self._balance

a = Account(500)
print(a.balance)  # 500
```

Now `a.balance = 0` gives an `AttributeError`, because the value can only be read.

**How this connects to AI:** `model.predict(x)` is one simple line, with thousands of calculations behind it. You can use a model well without seeing inside, though understanding it helps when something goes wrong.
--- deep
**Start simple and add protection later.** In some languages, people write a getter and a setter for every value. In Python, use a plain attribute first. If you need a check later, turn it into a property. Everyone's code still works:

```python
class Student:
    def __init__(self, marks):
        self.marks = marks      # this uses the setter below

    @property
    def marks(self):
        return self._marks

    @marks.setter
    def marks(self, value):
        if not 0 <= value <= 100:
            raise ValueError(f"marks must be 0 to 100, got {value}")
        self._marks = value

s = Student(80)
s.marks = 91
print(s.marks)  # 91
try:
    s.marks = 150
except ValueError as error:
    print(error)  # marks must be 0 to 100, got 150
```

**Keep properties quick.** People expect `obj.x` to be instant. If it downloads something, make it a method with a verb, such as `load_data()`.

**What two underscores do:**

```python
class Base:
    def __init__(self):
        self.__id = 1

print(vars(Base()))  # {'_Base__id': 1}
```

This is **name mangling**. It stops a child class from replacing the attribute by accident. It isn't security.

**Private lists can leak:**

```python
class Team:
    def __init__(self):
        self._members = ["Asha"]

    @property
    def members(self):
        return tuple(self._members)

print(Team().members)  # ('Asha',)
```

If you returned the list itself, anyone could add to it without your checks. A tuple or a copy prevents that.

**None of this protects secrets.** Code running in the same program can read every attribute. API keys belong in environment variables or a secrets manager, never in the code or the repository. Also stop them from appearing in `__repr__`, because objects get printed in logs.

**The real benefit is freedom to change.** If others use only your public methods, you can rewrite the inside completely. The smaller the public part, the less you have to keep the same forever.
--- quiz
? What does the underscore in _balance tell other programmers?
- The value is negative
- It's a list
- It's broken
* Please don't use this from outside
> It's an agreement between programmers. Python doesn't enforce it.
? Why change a balance through a deposit method?
* The method can check that the change is allowed
- It's the only way Python works
- It makes the balance larger
- It hides the program
> Every change then goes through the same check.
? Which everyday example is most like encapsulation?
- A box of loose wires
* A car's pedals, with the engine hidden
- A list of names
- A broken clock
> You get simple controls, and the complicated part stays inside.

=== abstraction
title: Abstraction
line: Say what must be possible, and leave out how.
minutes: 7
tags: python, oop
needs: inheritance, polymorphism
used: Making sure every payment type can pay | A common plan for all game characters | Swapping the AI service behind an app
--- simple
**Abstraction** means looking at **what** something does and ignoring **how**.

You say, "Send this message." You don't think about radio waves and cables.

In Python, you can write a class that only says what must exist. Each child must then supply the details:

```python
from abc import ABC, abstractmethod

class Payment(ABC):
    @abstractmethod
    def pay(self, amount):
        pass

class UPI(Payment):
    def pay(self, amount):
        return f"Paid ₹{amount} by UPI"

print(UPI().pay(200))  # Paid ₹200 by UPI
```

`Payment` is a promise: "Every payment type can `pay`." You can't create a plain `Payment`, only a real kind of it.

It's like a job advert. It lists what the person must be able to do. It isn't a person.
--- understand
**What if a child forgets?** Python tells you as soon as you try to create it:

```python
from abc import ABC, abstractmethod

class Payment(ABC):
    @abstractmethod
    def pay(self, amount):
        pass

class Cash(Payment):
    pass

try:
    Cash()
except TypeError as error:
    print("Error:", error)
```

The message says that the abstract method `pay` is missing. Without the abstract class, you'd find out only when a customer tried to pay.

**The parts:**

- `ABC` means **abstract base class**.
- `@abstractmethod` marks what every child must write.
- An abstract class can also have normal methods, which the children share.

**The four big ideas of OOP together:**

| Idea | In one line |
|---|---|
| **Encapsulation** | Keep the inside protected |
| **Inheritance** | Build on an existing class |
| **Polymorphism** | Same call, different behaviour |
| **Abstraction** | Show what it does, hide how |

**Encapsulation or abstraction?** They're close. Encapsulation protects the data inside one class. Abstraction is choosing the simple picture you show to the outside.

**When do you need this?** When several classes must offer the same methods, especially if different people write them. For a small program, you don't.

**How this connects to AI:** you can write an abstract `ChatModel` with one method, `ask`. One child uses a paid service, and another uses a free model on your computer. The rest of your app works with both.
--- deep
**Shared steps, different details.** The parent controls the order, and the children fill in the gaps. This is the **template method** pattern:

```python
from abc import ABC, abstractmethod

class Pipeline(ABC):
    def run(self, rows):
        rows = [r for r in rows if r]      # shared step
        return self.save(self.change(rows))

    @abstractmethod
    def change(self, rows): ...

    def save(self, rows):                  # may be overridden
        return rows

class Upper(Pipeline):
    def change(self, rows):
        return [r.upper() for r in rows]

print(Upper().run(["a", "", "b"]))  # ['A', 'B']
```

Keras works in a similar way: you define the model, and `fit` runs the training loop for you.

**ABC or Protocol?**

| | ABC | Protocol |
|---|---|---|
| Must inherit | Yes | No |
| Checked | When an object is created | By a type checker |
| Can share code | Yes | Not its main purpose |
| Good for | Your own family of classes | Classes you don't control |

**A fake version for tests** is one of the best reasons to do this:

```python
class FakeChat:
    def ask(self, prompt):
        return "fake reply"

def summarise(chat, text):
    return chat.ask(f"Summarise: {text}")

print(summarise(FakeChat(), "long text"))  # fake reply
```

Your tests run in milliseconds, cost nothing and give the same answer each time.

**Abstractions leak.** No abstraction hides everything. Two AI services may share an `ask` method and still differ in speed, price, limits and what they do well. A shared interface makes swapping **possible**, but you still have to test the result.

**Don't start with the abstraction.** Write one real version, then a second. By the third, you can see what they truly have in common. An abstract class made too early usually guesses wrong, and a wrong abstraction costs more than some repeated code.

You've now covered the main parts of Python. The projects in this section are the best next step, because you'll remember what you build far longer than what you read.
--- quiz
? What does abstraction focus on?
- How every detail works
- Making code longer
* What something does, not how
- Drawing pictures
> You use simple controls without knowing the details behind them.
? What happens if you create an object of a class that's missing an abstract method?
- It works as normal
* Python gives a TypeError
- The computer restarts
- The method is written for you
> You find the missing part at once instead of much later.
? Why give two AI services the same ask method in your app?
* So you can swap one for the other easily
- So both run at the same time
- Because they're the same company
- To make them free
> The rest of the app only needs to know that ask exists.
