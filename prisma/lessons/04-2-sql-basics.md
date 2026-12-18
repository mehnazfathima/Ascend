=== creating-a-database
title: Creating Database
card: Creating a Database
line: Set up your first database in a minute.
minutes: 6
tags: sql, databases
needs: what-is-a-database
used: Starting a new app | Practising SQL at home | Keeping data for a school project
--- simple
The easiest database to start with is **SQLite**. It's a single file, and Python already includes it.

```python
import sqlite3

db = sqlite3.connect("school.db")
print("Ready!")
db.close()
```

Run this, and a file called `school.db` appears. That's your database. It's empty, like a new cupboard with no shelves yet.

In larger systems, such as PostgreSQL or MySQL, you type a SQL command:

```sql
CREATE DATABASE school;
```
--- understand
**Two ways to practise:**

**1. With Python,** as above. Send SQL with `execute`:

```python
import sqlite3

db = sqlite3.connect(":memory:")
answer = db.execute("SELECT 2 + 3").fetchone()
print(answer)  # (5,)
```

`:memory:` makes a database that lives only while the program runs. It's perfect for experiments.

**2. With a free program** such as DB Browser for SQLite. You see the tables and can type SQL in a window.

**SQL habits:**

- Commands are often written in CAPITALS, but that's only a style.
- End each command with a semicolon `;`.
- Text goes in **single** quotes: `'Pune'`.

**Names:** use small letters and underscores, such as `online_shop`. Avoid spaces.

**Saving changes.** In Python, changes to SQLite aren't kept until you call `db.commit()`. If your data vanishes, that's usually why.

**How this connects to AI:** a small SQLite file is a nice place for experiment results. Each run becomes a row, and you can ask which settings gave the best score.
--- deep
**Server databases need more care.** With PostgreSQL, you install a server, create a database, and create a **user** with a password and limited rights. Your app connects with an address like this:

```
postgresql://app_user:PASSWORD@localhost:5432/school
```

Keep it in an environment variable, never in your code.

**Don't let your app use the administrator account.** Give it only what it needs. If someone breaks in through the app, the damage is limited. An AI that writes SQL for users should have a separate **read-only** account.

**A database without installing anything:** with Docker, one command starts PostgreSQL, and you can throw it away afterwards. Hosted services such as Supabase and Neon have free plans.

**Using `with` in Python's sqlite3:**

```python
import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE notes (text TEXT)")
with db:
    db.execute("INSERT INTO notes VALUES ('hello')")
print(db.execute("SELECT COUNT(*) FROM notes").fetchone()[0])  # 1
db.close()
```

The `with db` block commits if all goes well and undoes everything after an error. It does **not** close the connection.

**SQLite's limits.** Many programs can read at once, but only one can write at a time. That's plenty for a phone app, a small website or a tool for one person. `PRAGMA journal_mode=WAL` lets people read while someone writes.

**Deleting.** `DROP DATABASE school;` removes everything without asking twice. Check the name, and which server you're connected to, before you press Enter. Many people have dropped the real one while they thought they were on the test copy.

**Plan for change.** Tables change as your app grows. **Migrations** are small, numbered files that record each change, so every copy of the database can be brought to the same state. Prisma, Alembic and Django all have a tool for them.
--- quiz
? Why is SQLite good for beginners?
- It's the largest database
* It's a single file, and Python already includes it
- It needs three servers
- It has no SQL
> You can start without installing anything.
? Your Python program adds data to a SQLite file, but the data is gone next time. What is the likely cause?
- The file is too small
- SQLite can't save
* You didn't call commit
- You used small letters
> Changes are kept only after db.commit().
? How is text written in SQL?
* 'Pune'
- Pune
- [Pune]
- #Pune
> Use single quotes around text values.

=== sql-tables
title: Tables
line: Build the shelves where your data will live.
minutes: 7
tags: sql, databases
needs: creating-a-database
used: A list of students | Products in a shop | Scores in a game
--- simple
A table holds one kind of thing. You choose its columns when you create it:

```sql
CREATE TABLE students (
    id INTEGER PRIMARY KEY,
    name TEXT,
    city TEXT
);
```

This makes an empty table with three columns.

| id | name | city |
|---|---|---|
| | | |

It's like drawing the lines of a register before you write the first name.

**`PRIMARY KEY`** means that `id` is different for every row. Two students may both be called Asha, but they never share an id. It's like a roll number.
--- understand
**Why one table per thing?** Look at what happens if you put everything together:

| student | city | book |
|---|---|---|
| Asha | Pune | Maths |
| Asha | Pune | Science |
| Asha | Pune | Art |

"Asha" and "Pune" are repeated. If Asha moves, you must change three rows, and you might miss one.

**Better: two tables, linked by an id:**

```sql
CREATE TABLE books (
    id INTEGER PRIMARY KEY,
    title TEXT,
    student_id INTEGER REFERENCES students(id)
);
```

`student_id` says whose book it is. A column that points to another table is called a **foreign key**.

**Other table commands:**

| Command | Does |
|---|---|
| `ALTER TABLE students ADD COLUMN age INTEGER;` | Adds a column |
| `DROP TABLE students;` | Deletes the table **and all its data** |

**Names:** plural and lower case is a common choice, as in `students` and `order_items`. Pick one style and keep to it.

**How this connects to AI:** for machine learning, you usually join several tables into one wide table. Each row is an example, and each column is a feature.
--- deep
**Three kinds of connection:**

| Kind | Example | How |
|---|---|---|
| One to many | One student, many books | `student_id` in `books` |
| Many to many | Students and clubs | A table in between |
| One to one | A user and their settings | A unique foreign key |

The table in between holds pairs:

```sql
CREATE TABLE memberships (
    student_id INTEGER REFERENCES students(id),
    club_id INTEGER REFERENCES clubs(id),
    PRIMARY KEY (student_id, club_id)
);
```

The double key makes sure that nobody joins the same club twice.

**Normalisation** is the name for removing repeats step by step. The short version: each fact is stored in one place. For reports, people sometimes repeat data on purpose to read faster. That's **denormalisation**. Do it knowingly, and keep one true source.

**SQLite doesn't check foreign keys by default.** You must run `PRAGMA foreign_keys = ON;` for each connection. Many people find out only when they discover books that belong to nobody.

**What happens to the books if a student is deleted?** You decide:

- `ON DELETE CASCADE` deletes them too
- `ON DELETE SET NULL` keeps them without an owner
- by default, the database refuses

**Numbers or random ids?** Counting ids are small and fast. But in a web address, `/orders/1041` tells people how many orders you have and invites them to try 1042. A UUID is hard to guess. Whichever you use, always check that the user is **allowed** to see that row. A hard-to-guess id isn't a lock.

**Store facts, calculate the rest.** Save the date of birth, not the age. The age is wrong after the next birthday.
--- quiz
? What does CREATE TABLE do?
- Adds a row
* Makes a new, empty table with the columns you list
- Deletes data
- Shows a table
> You add the rows later with INSERT.
? What is special about a primary key?
- It must be a name
- It can be the same for everyone
- It's always text
* It's different for every row
> It lets you point at exactly one row, like a roll number.
? What does DROP TABLE students; do?
* Deletes the table and all its data
- Sorts the table
- Moves it down
- Drops one row
> There's no undo without a backup, so check the name first.

=== sql-data-types
title: Data Types
card: SQL Data Types
line: Tell the database what each column may hold.
minutes: 6
tags: sql, databases
needs: sql-tables
used: Prices with two decimals | Dates of birth | Yes or no answers
--- simple
Every column has a **type**. It says what kind of value belongs there:

| Type | For | Example |
|---|---|---|
| `INTEGER` | Whole numbers | 42 |
| `TEXT` | Words | 'Asha' |
| `REAL` | Decimal numbers | 3.5 |
| `DATE` | Dates | '2027-01-15' |
| `BOOLEAN` | True or false | TRUE |

It's like the drawers in a kitchen: one for spoons, one for forks. If everything has its place, you find it quickly, and nobody puts soup in the spoon drawer.

Strict databases refuse a wrong value. They won't let you store "hello" as an age.
--- understand
**Choose with care:**

| Data | Use | Why |
|---|---|---|
| Price | `DECIMAL(10, 2)` | Exact. `REAL` makes tiny errors |
| Phone number | `TEXT` | It may start with 0 or + |
| Date | `DATE` | It sorts and compares correctly |
| Long article | `TEXT` | No length limit to worry about |
| Short code | `VARCHAR(10)` | At most 10 characters |

`DECIMAL(10, 2)` means 10 digits in total, with 2 after the point.

**Never save dates as ordinary text such as '15/01/2027'.** Sorted as text, 15 January comes after 02 March. If you must use text, write the year first: `2027-01-15` sorts correctly.

**NULL** means "unknown" or "not given". It isn't 0, and it isn't empty text.

**Every database is slightly different.** SQLite has only a few real types and stores dates as text or numbers. PostgreSQL has many.

**How this connects to AI:** if a number column is stored as text, "9" comes after "10", and an average may fail. Wrong types are among the most common reasons for strange results in data work.
--- deep
**SQLite is unusually relaxed.** A column of type `INTEGER` still accepts the text "hello". Create the table with `STRICT` at the end to change that:

```python
import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE a (age INTEGER)")
db.execute("INSERT INTO a VALUES ('hello')")
print(db.execute("SELECT age, typeof(age) FROM a").fetchone())  # ('hello', 'text')

db.execute("CREATE TABLE b (age INTEGER) STRICT")
try:
    db.execute("INSERT INTO b VALUES ('hello')")
except sqlite3.IntegrityError:
    print("refused")  # refused
```

It also ignores the limit in `VARCHAR(10)`, and `DECIMAL` isn't exact there. For money in SQLite, store whole paise as an integer.

**Dates with time.** Save the moment in UTC. In PostgreSQL, use `TIMESTAMPTZ`, not `TIMESTAMP`. The second forgets the time zone, and bugs appear when a user lives elsewhere. For a future appointment, store the local time **and** the zone, because governments change clock rules.

**Integer sizes.** A normal integer goes up to about 2.1 billion. Some companies have had outages when an id column reached that number. Use `BIGINT` for ids of tables that may grow.

**JSON columns.** PostgreSQL's `JSONB` is good for details that vary. If you search by a field all the time, give it a real column.

**Embeddings.** With the `pgvector` extension, `VECTOR(1536)` stores a list of 1,536 numbers. The size must match your embedding model. If you change the model, you must calculate all of them again, because numbers from two models can't be compared.

**Division surprise.** In PostgreSQL and SQLite, `7 / 2` gives `3`, since both are integers. Write `7.0 / 2` to get 3.5. MySQL gives 3.5 for the first one.
--- quiz
? Which type is best for a price in a shop?
- TEXT
* DECIMAL
- DATE
- BOOLEAN
> It stores exact decimals, so nothing gets lost in tiny rounding errors.
? What does NULL mean?
- Zero
- An empty piece of text
* The value is unknown or missing
- An error
> It's different from 0 and from ''.
? Why is '2027-01-15' better than '15/01/2027' when dates are stored as text?
* It sorts in the right order
- It's shorter
- It has more numbers
- SQL forbids slashes
> Year first, then month, then day also works as alphabetical order.

=== sql-constraints
title: Constraints
line: Rules that keep bad data out.
minutes: 6
tags: sql, databases
needs: sql-data-types
used: No two users with one email | No negative prices | No order without a customer
--- simple
A **constraint** is a rule for a column. The database checks it every time.

```sql
CREATE TABLE users (
    id INTEGER PRIMARY KEY,
    email TEXT NOT NULL UNIQUE,
    age INTEGER CHECK (age >= 0)
);
```

- `NOT NULL`: it can't be empty.
- `UNIQUE`: no two rows may have the same value.
- `CHECK`: your own rule.

Think of a guard at a door with a list. No ticket, no entry. The guard never gets tired and never forgets.
--- understand
**All the common ones:**

| Constraint | Meaning |
|---|---|
| `NOT NULL` | Must have a value |
| `UNIQUE` | No repeats |
| `PRIMARY KEY` | Identifies the row |
| `FOREIGN KEY` / `REFERENCES` | Must exist in another table |
| `CHECK` | Must pass a test |
| `DEFAULT` | Used when no value is given |

**What happens when a rule is broken?** The database refuses the whole row:

```python
import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE users (email TEXT NOT NULL UNIQUE)")
db.execute("INSERT INTO users VALUES ('a@example.com')")
try:
    db.execute("INSERT INTO users VALUES ('a@example.com')")
except sqlite3.IntegrityError as error:
    print(error)  # UNIQUE constraint failed: users.email
```

**Isn't checking in the app enough?** No. Data can also arrive from a second app, an import, or a colleague typing SQL by hand. The app's check gives a friendly message. The database's check is the one that always holds. Use both.

**A useful default:**

```sql
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
```

**How this connects to AI:** every rule in the database is one less thing to clean later. `CHECK (rating BETWEEN 1 AND 5)` means you'll never train on a rating of 55.
--- deep
**Why checking first isn't safe.** Your code asks, "Is this email taken?" The answer is no, so it adds the user. If two people press the button at the same moment, both get "no", and you have two accounts. Only `UNIQUE` stops this. So add the row and handle the error.

**NULL and UNIQUE.** In most databases, several rows may have `NULL` in a unique column, because an unknown value isn't equal to another unknown. PostgreSQL 15 and newer offer `UNIQUE NULLS NOT DISTINCT` if you want only one.

**NULL and CHECK.** A `CHECK` refuses only when the result is false. For `NULL`, the result is unknown, so `age >= 0` lets an empty age in. Add `NOT NULL` if it's required.

**Rules over several columns:**

```sql
CHECK (end_date >= start_date),
UNIQUE (student_id, exam_id)
```

The second allows one result per student and exam.

**Unique email addresses.** `Asha@example.com` and `asha@example.com` count as different in many databases. In PostgreSQL, use a unique index on `lower(email)`.

**Give your constraints names,** such as `CONSTRAINT age_not_negative CHECK (age >= 0)`. Then the error message makes sense, and you can remove the rule later.

**Adding a rule to old data.** It fails if existing rows break it, so find and fix them first. On a big live table, adding a constraint may also lock it for a while. PostgreSQL lets you add it as `NOT VALID` and check the old rows later.

**Don't overdo it.** "A name may contain only A to Z" keeps out José, O'Brien and everyone who writes in Hindi. Put rules on things that are truly impossible, not just unusual.
--- quiz
? What does UNIQUE do?
* Stops two rows from having the same value
- Makes the column larger
- Sorts the rows
- Allows only one row in the table
> It's a good rule for email addresses and usernames.
? Which rule stops a column from being left empty?
- DEFAULT
- CHECK
* NOT NULL
- UNIQUE
> The database refuses a row without that value.
? Your app already checks the data. Why add constraints too?
- To make the app slower
* Data can reach the database in other ways as well
- Apps can't check anything
- SQL doesn't work without them
> Imports and other programs skip your app's checks, but not the database's.
