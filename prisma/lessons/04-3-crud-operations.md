=== sql-insert
title: INSERT
line: Add new rows to a table.
minutes: 5
tags: sql
needs: sql-tables
used: A new user signs up | A new order arrives | A sensor sends a measurement
--- simple
`INSERT` adds a row:

```sql
INSERT INTO students (name, city)
VALUES ('Asha', 'Pune');
```

Read it as: "Into the table students, for the columns name and city, put these values."

It's like writing a new line in a register. The order must match: the first value goes into the first column you listed, and so on.

We didn't give an `id`. With an `INTEGER PRIMARY KEY`, SQLite picks the next number for us.

Adding, reading, changing and deleting are the four basic jobs. Together they're called **CRUD**: create, read, update, delete.
--- understand
**Several rows at once:**

```sql
INSERT INTO students (name, city)
VALUES ('Asha', 'Pune'),
       ('Ravi', 'Delhi'),
       ('Meera', 'Pune');
```

It's much faster than three separate commands.

**Always list the columns.** `INSERT INTO students VALUES (...)` works too, but it breaks as soon as someone adds a column.

**From Python, use question marks:**

```python
import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT, city TEXT)")

name, city = "Asha", "Pune"
db.execute("INSERT INTO students (name, city) VALUES (?, ?)", (name, city))
db.commit()
print(db.execute("SELECT * FROM students").fetchall())  # [(1, 'Asha', 'Pune')]
```

**Never put values into SQL with an f-string.** If someone types a name with special characters, they can change your command. This is **SQL injection**, one of the oldest and most serious attacks. With `?`, the value is always treated as data.

**Common errors:**

| Message | Reason |
|---|---|
| `NOT NULL constraint failed` | You left out a required value |
| `UNIQUE constraint failed` | It's already there |
| `no such column` | Double quotes around text, or a spelling mistake |

**How this connects to AI:** AI apps save each question, answer and rating with an `INSERT`. Later, that becomes valuable data for making the app better.
--- deep
*The Python examples on this tab continue from the Understand tab, so run those lines first.*

**Many rows from Python:**

```python
rows = [("Ravi", "Delhi"), ("Meera", "Pune")]
with db:
    db.executemany("INSERT INTO students (name, city) VALUES (?, ?)", rows)
print(db.execute("SELECT COUNT(*) FROM students").fetchone()[0])  # 3
```

Doing this in **one** transaction is far faster than saving after each row, because each save must reach the disk. For millions of rows, databases have a special import, such as `COPY` in PostgreSQL.

**Add it, or update it if it exists.** This is called an **upsert**:

```python
db.execute("CREATE TABLE scores (player TEXT PRIMARY KEY, points INTEGER)")
sql = """INSERT INTO scores VALUES (?, ?)
         ON CONFLICT(player) DO UPDATE SET points = excluded.points"""
db.execute(sql, ("Asha", 10))
db.execute(sql, ("Asha", 25))
print(db.execute("SELECT * FROM scores").fetchall())  # [('Asha', 25)]
```

`excluded` is the row you tried to add. MySQL writes it as `ON DUPLICATE KEY UPDATE`.

**Why not `INSERT OR REPLACE`?** In SQLite, it deletes the old row and adds a new one. Columns that you didn't mention lose their values, and linked rows may be deleted too.

**Getting the new id back:** add `RETURNING id` in PostgreSQL and SQLite 3.35 or newer. In Python's `sqlite3`, there's also `cursor.lastrowid`.

**Copying from a query:**

```sql
INSERT INTO old_orders
SELECT * FROM orders WHERE created_at < '2025-01-01';
```

**Placeholders differ.** `sqlite3` uses `?`, and the PostgreSQL library `psycopg` uses `%s`. That isn't Python's text formatting. The values still go in a separate argument.

**You can't use a placeholder for a table or column name.** If a user may choose the column to sort by, compare the choice with a fixed list in your code.

**Doing it twice by accident.** When a network call times out, your app may try again and create two orders. Give each action a unique key from the start, with a `UNIQUE` rule, and the second try is refused.
--- quiz
? What does INSERT do?
- Finds a row
- Changes a row
* Adds a row
- Deletes a row
> It's the C in CRUD: create.
? Why use ? placeholders in Python instead of an f-string?
* They stop users from changing your SQL command
- They look nicer
- They make the table smaller
- f-strings can't hold text
> The value is always treated as data, which prevents SQL injection.
? What does CRUD stand for?
- Copy, run, undo, delete
- Create, rename, upload, download
- Connect, read, use, disconnect
* Create, read, update, delete
> In SQL, these are INSERT, SELECT, UPDATE and DELETE.

=== sql-select
title: SELECT
line: Ask the database a question.
minutes: 6
tags: sql
needs: sql-insert
used: Showing your profile | Listing the products in a shop | Making a report
--- simple
`SELECT` reads data. It's the command you'll use most:

```sql
SELECT name, city FROM students;
```

| name | city |
|---|---|
| Asha | Pune |
| Ravi | Delhi |

You name the columns you want and the table they're in.

To get **all** columns, use a star:

```sql
SELECT * FROM students;
```

Think of ordering at a restaurant. `SELECT *` means "bring me everything on the menu". Usually you want only a few dishes.

`SELECT` never changes your data, so it's safe to practise with.
--- understand
**Rename a column in the answer** with `AS`:

```sql
SELECT name AS student, marks / 10 AS points
FROM students;
```

**Only different values:**

```sql
SELECT DISTINCT city FROM students;
```

If three students live in Pune, it appears once.

**Calculate:**

```sql
SELECT name, price, price * 1.18 AS price_with_tax
FROM products;
```

**Try it in Python:**

```python
import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE students (name TEXT, city TEXT, marks INTEGER)")
db.executemany("INSERT INTO students VALUES (?, ?, ?)",
               [("Asha", "Pune", 91), ("Ravi", "Delhi", 78), ("Meera", "Pune", 85)])

for row in db.execute("SELECT name, marks FROM students"):
    print(row)
```

Each row arrives as a tuple.

**Why avoid `SELECT *` in real programs?**

- You fetch data you don't need, which is slower.
- If someone adds a column, your code may break.
- You may send private columns to the browser by accident.

It's fine when you're just looking around.

**The order isn't guaranteed.** Without `ORDER BY`, rows may come in any order.

**How this connects to AI:** you can ask an AI model to write SQL from a plain question. It's often good at it, but check the result. A query can run without errors and still answer the wrong question.
--- deep
*The Python examples on this tab continue from the Understand tab, so run those lines first.*

**The order you write isn't the order it works:**

| Written | Done |
|---|---|
| 1. `SELECT` | 1. `FROM` and joins |
| 2. `FROM` | 2. `WHERE` |
| 3. `WHERE` | 3. `GROUP BY` |
| 4. `GROUP BY` | 4. `HAVING` |
| 5. `HAVING` | 5. `SELECT` |
| 6. `ORDER BY` | 6. `ORDER BY` |
| 7. `LIMIT` | 7. `LIMIT` |

This explains a common error. You can't use a name from `SELECT ... AS total` in `WHERE`, because `WHERE` happens first. You can use it in `ORDER BY`. Some databases, SQLite among them, are more relaxed.

**Choosing a value with CASE:**

```python
rows = db.execute("""
    SELECT name, CASE WHEN marks >= 80 THEN 'A' ELSE 'B' END AS grade
    FROM students ORDER BY name
""").fetchall()
print(rows)  # [('Asha', 'A'), ('Meera', 'A'), ('Ravi', 'B')]
```

**Naming a step with WITH.** This is called a common table expression, or CTE. It makes long queries readable:

```python
print(db.execute("""
    WITH averages AS (
        SELECT city, AVG(marks) AS average FROM students GROUP BY city
    )
    SELECT city FROM averages WHERE average > 80
""").fetchall())  # [('Pune',)]
```

**Why is it slow?** Put `EXPLAIN` in front of the query, or `EXPLAIN QUERY PLAN` in SQLite. If it says that the whole table is scanned, an index may help.

**The N+1 problem.** Your code reads 100 students, then runs one more query for each to get their books. That's 101 queries. One `JOIN` does it in a single step. Tools that write SQL for you often cause this without showing it.

**Letting AI write queries for users.** Use a read-only account, allow access only to certain tables, set a time limit, and show the SQL. Don't rely on telling the model "only SELECT, please".
--- quiz
? What does SELECT name FROM students; do?
* Shows the name of every student
- Adds a student
- Deletes the names
- Creates a table
> SELECT only reads and never changes the data.
? What does the star mean in SELECT *?
- Multiply
- The best row
* All columns
- A secret column
> In real programs, it's better to list the columns you need.
? What does DISTINCT do?
- Sorts the rows
* Removes repeats from the answer
- Deletes rows from the table
- Counts the rows
> Each different value appears once. The table itself doesn't change.

=== sql-update
title: UPDATE
line: Change rows that already exist.
minutes: 5
tags: sql
needs: sql-select
used: Changing your phone number | Reducing the stock after a sale | Marking a message as read
--- simple
`UPDATE` changes data that's already there:

```sql
UPDATE students
SET city = 'Mumbai'
WHERE id = 1;
```

Read it as: "In students, set the city to Mumbai, for the row with id 1."

**The `WHERE` part is very important.** Without it, **every** row changes:

```sql
UPDATE students SET city = 'Mumbai';
```

Now all your students live in Mumbai.

It's like telling a class, "Change seats." If you don't say who, everybody stands up.
--- understand
**Check first, then change.** Write it as a `SELECT` to see which rows you'll hit:

```sql
SELECT * FROM students WHERE name = 'Asha';
```

Is that the right list? Then change it to an `UPDATE` with the **same** `WHERE`.

**Several columns:**

```sql
UPDATE students
SET city = 'Mumbai', marks = 95
WHERE id = 1;
```

**Use the old value:**

```sql
UPDATE products
SET stock = stock - 1
WHERE id = 7;
```

**How many rows changed?** In Python, look at `rowcount`:

```python
import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE products (id INTEGER, stock INTEGER)")
db.execute("INSERT INTO products VALUES (7, 10), (8, 5)")
result = db.execute("UPDATE products SET stock = stock - 1 WHERE id = ?", (7,))
print(result.rowcount)  # 1
db.commit()
```

If you expected 1 and got 5,000, something is wrong. Undo it with `db.rollback()` **before** you commit.

**No match is not an error.** If no row has that id, zero rows change, and the database says nothing.

**How this connects to AI:** cleaning data often means updates, such as turning "Bombay" and "bombay" into "Mumbai". Keep a copy of the original first.
--- deep
*The Python examples on this tab continue from the Understand tab, so run those lines first.*

**Wrap risky changes in a transaction:**

```sql
BEGIN;
UPDATE products SET price = price * 1.1 WHERE category = 'books';
SELECT name, price FROM products WHERE category = 'books';
COMMIT;     -- or ROLLBACK; to undo everything
```

Nobody else sees the change until `COMMIT`. Don't leave a transaction open while you get a coffee, because others may have to wait for your locks.

**The lost update.** Two programs read `stock = 10`. Both calculate 9 and write 9. Two items were sold, but the stock went down by one. `SET stock = stock - 1` avoids it, because the database does the calculation at the moment of writing.

**Don't go below zero:**

```python
result = db.execute(
    "UPDATE products SET stock = stock - 1 WHERE id = ? AND stock > 0", (7,))
print("sold" if result.rowcount == 1 else "sold out")  # sold
```

The check and the change are one step, so two buyers can't both get the last item.

**Optimistic locking.** For forms that people edit for several minutes, add a `version` column. Update with `WHERE id = 5 AND version = 3` and set it to 4. If no row changed, somebody else was faster, so show a message instead of overwriting their work.

**Updating from another table:**

```sql
UPDATE orders
SET city = customers.city
FROM customers
WHERE orders.customer_id = customers.id;
```

This form works in PostgreSQL and newer SQLite. MySQL uses `UPDATE ... JOIN`.

**Large updates.** Changing ten million rows in one go can block a live system. Do a few thousand at a time.

**Keeping history.** An update destroys the old value. If you need to know the price last March, store changes as new rows with dates. For training AI models, this matters a lot. If you use today's value for an event from last year, the model sees information from the future, and your results look better than they are.
--- quiz
? What happens if you leave out WHERE in an UPDATE?
- Nothing changes
- Only the first row changes
* Every row changes
- The table is deleted
> Write the WHERE part first, so you can't forget it.
? What is a good check before an UPDATE?
* Run a SELECT with the same WHERE
- Restart the database
- Delete the old rows
- Change the column names
> You see exactly which rows will be changed.
? What does SET stock = stock - 1 do?
- Sets the stock to 1
- Deletes one product
- Makes the stock negative
* Lowers the current stock by one
> The database reads the old value and writes the new one in a single step.

=== sql-delete
title: DELETE
line: Remove rows, carefully.
minutes: 5
tags: sql
needs: sql-update
used: Cancelling a booking | Removing old log entries | Closing an account
--- simple
`DELETE` removes rows:

```sql
DELETE FROM students
WHERE id = 3;
```

As with `UPDATE`, the `WHERE` part decides everything. This deletes **all** students:

```sql
DELETE FROM students;
```

There's no recycle bin. Once it's saved, the data is gone unless you have a backup.

So do what careful people do. Look first:

```sql
SELECT * FROM students WHERE id = 3;
```

Is that the right one? Then delete.
--- understand
**Three commands that sound alike:**

| Command | Removes |
|---|---|
| `DELETE FROM students WHERE ...` | The rows that match |
| `TRUNCATE TABLE students` | All rows, quickly |
| `DROP TABLE students` | The rows **and** the table |

SQLite has no `TRUNCATE`.

**A safer way: mark it instead of deleting it.** Add a column and fill it:

```sql
UPDATE students
SET deleted_at = CURRENT_TIMESTAMP
WHERE id = 3;
```

Then your app shows only rows `WHERE deleted_at IS NULL`. This is a **soft delete**. A mistake can be undone.

**If other tables point to the row,** the database may refuse: `FOREIGN KEY constraint failed`. That protects you from orders without a customer. Delete or move those rows first.

**In Python:**

```python
import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE logs (id INTEGER, day TEXT)")
db.execute("INSERT INTO logs VALUES (1, '2025-03-01'), (2, '2026-12-01')")
result = db.execute("DELETE FROM logs WHERE day < ?", ("2026-01-01",))
print(result.rowcount, "deleted")  # 1 deleted
db.commit()
```

**How this connects to AI:** people may have the right to ask for their data to be deleted. If you also used it to train a model or stored it in a vector database, deleting one row isn't enough.
--- deep
**The other side of soft deletes:**

- Every query must remember the `deleted_at IS NULL` condition. One forgotten place shows deleted data. A **view** that already has the condition helps.
- `UNIQUE` rules still count deleted rows, so a user can't sign up again with the same email. PostgreSQL and SQLite allow a unique index that covers only rows which aren't deleted.
- It isn't real deletion. If the law says that personal data must go, marking it doesn't count.

A common plan is to soft delete first and to remove rows for good after 30 days.

**Privacy laws.** Under Europe's GDPR and India's Digital Personal Data Protection Act, people can ask for deletion in many situations, with some exceptions such as tax records. Plan this early. List every place where personal data goes: backups, logs, analytics, files, AI providers and vector stores.

**Cascades.** With `ON DELETE CASCADE`, deleting one customer may remove thousands of linked rows. It's handy and dangerous. Try it on a copy, and count before and after.

**Deleting doesn't always shrink the file.** The space is marked as free and reused later. In SQLite, run `VACUUM` to shrink it. PostgreSQL cleans up in the background. The deleted content may also remain in the file until it's overwritten.

**Millions of rows.** Delete in small groups, or use **partitions**: split a table by month, and drop a whole old month at once. That's almost instant.

**Who's allowed?** Give your app's account the right to delete only where it needs it. This is even more important for AI agents. There are real stories of coding agents that deleted a live database. Good limits are a separate test database, a read-only account by default, and a person who confirms anything destructive.
--- quiz
? Which command removes only the student with id 3?
- DROP TABLE students;
- DELETE FROM students;
* DELETE FROM students WHERE id = 3;
- SELECT * FROM students WHERE id = 3;
> The WHERE part limits it to one row.
? What is a soft delete?
* Marking a row as deleted but keeping it
- Deleting very slowly
- Deleting only text
- Deleting the table
> A mistake can be undone, because the row is still there.
? What is the difference between DELETE and DROP TABLE?
- There isn't one
* DELETE removes rows, and DROP removes the whole table
- DROP is slower
- DELETE works only once
> After DROP, the table no longer exists.
