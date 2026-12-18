=== inner-join
title: INNER JOIN
line: Combine two tables where they match.
minutes: 7
tags: sql, joins
needs: sql-where
used: Orders with customer names | Books with their authors | Marks with student details
--- simple
Data is often split over two tables:

**students**

| id | name |
|---|---|
| 1 | Asha |
| 2 | Ravi |
| 3 | Meera |

**books**

| title | student_id |
|---|---|
| Maths | 1 |
| Art | 1 |
| Science | 2 |

Who has which book? A **join** puts them together:

```sql
SELECT students.name, books.title
FROM students
INNER JOIN books ON books.student_id = students.id;
```

| name | title |
|---|---|
| Asha | Maths |
| Asha | Art |
| Ravi | Science |

`ON` says how to match. It's like matching numbered coats to numbered tickets.

**INNER** means: only rows with a match on **both** sides. Meera has no book and isn't shown.
--- understand
**Shorter with nicknames:**

```sql
SELECT s.name, b.title
FROM students AS s
JOIN books AS b ON b.student_id = s.id;
```

`JOIN` alone means `INNER JOIN`.

**Say which table a column is from.** Both tables may have an `id`. If you write only `id`, you'll see `ambiguous column name`.

**Run it:**

```python
import sqlite3
db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE students (id INTEGER, name TEXT);
CREATE TABLE books (title TEXT, student_id INTEGER);
INSERT INTO students VALUES (1, 'Asha'), (2, 'Ravi'), (3, 'Meera');
INSERT INTO books VALUES ('Maths', 1), ('Art', 1), ('Science', 2);
""")
print(db.execute("""
    SELECT s.name, b.title FROM students s
    JOIN books b ON b.student_id = s.id
    ORDER BY b.title
""").fetchall())  # [('Asha', 'Art'), ('Asha', 'Maths'), ('Ravi', 'Science')]
```

**Asha appears twice.** That's right, because Asha has two books. You get one row per **match**, not per student.

**Filter and sort as usual.** `WHERE`, `GROUP BY` and `ORDER BY` come after the join.

**More tables:** add another `JOIN ... ON ...` for each.

**How this connects to AI:** to predict which customers will leave, you need customers, orders and support messages in one table. Joins bring them together.
--- deep
*The Python examples on this tab continue from the Understand tab, so run those lines first.*

**The multiplication trap.** Join students to books **and** to payments, and the rows multiply. With 2 books and 3 payments, Asha has 6 rows, and `SUM(payment)` is doubled:

```python
db.executescript("""
CREATE TABLE payments (student_id INTEGER, amount INTEGER);
INSERT INTO payments VALUES (1, 100), (1, 50);
""")
print(db.execute("""
    SELECT SUM(p.amount) FROM students s
    JOIN books b ON b.student_id = s.id
    JOIN payments p ON p.student_id = s.id
    WHERE s.id = 1
""").fetchone())  # (300,)
```

The true total is 150. Summarise each table **before** joining, in a subquery or a `WITH` step. Wrong totals in company reports often come from this.

**A simple check:** count the rows before and after each join. If the number grows and you didn't expect it, the key isn't unique on the other side.

**Forgotten `ON`.** In some databases, a join without a condition pairs **every** row with every other. With 10,000 rows in each table, that's 100 million. If you want this on purpose, write `CROSS JOIN`.

**How the database does it:**

| Method | Good when |
|---|---|
| Nested loop | One side is small and the other has an index |
| Hash join | Both are large, and you compare with `=` |
| Merge join | Both are already sorted |

It decides by itself. What you can do is create an index on foreign keys such as `books.student_id`. Primary keys have one automatically, but foreign keys usually don't.

**NULL never matches.** A book whose `student_id` is NULL doesn't appear in an inner join.

**Types must agree.** Joining the number 7 to the text '7' fails in PostgreSQL. In other systems, it may work but be slow. Keys with spaces or different capitals don't match either, and the rows vanish without any message.

**A self join** joins a table to itself, for example to find each employee's manager in the same table. Give both copies a different nickname.
--- quiz
? What does INNER JOIN show?
* Only rows that match in both tables
- All rows from both tables
- Only the first table
- Rows that don't match
> A student without a book doesn't appear.
? What does the ON part do?
- Turns on the database
- Sorts the result
* Says how rows from the two tables match
- Names the new table
> For example: ON books.student_id = students.id.
? Asha has three books. How many rows does Asha get in the join?
- 1
* 3
- 0
- 6
> There's one row for each match.

=== left-join
title: LEFT JOIN
line: Keep everything on the left, even without a match.
minutes: 6
tags: sql, joins
needs: inner-join
used: All students, with or without books | Customers who never ordered | Products with no reviews
--- simple
With an inner join, Meera disappeared, since Meera has no books. A **LEFT JOIN** keeps every row from the first table:

```sql
SELECT students.name, books.title
FROM students
LEFT JOIN books ON books.student_id = students.id;
```

| name | title |
|---|---|
| Asha | Maths |
| Asha | Art |
| Ravi | Science |
| Meera | NULL |

Where there's no match, you get `NULL`.

Think of a class register on the left and homework on the right. Every name stays on the list. If someone handed in nothing, the space is empty.
--- understand
**Left means the table after `FROM`.** The order matters here.

**Finding what's missing** is its most popular use:

```sql
SELECT s.name
FROM students s
LEFT JOIN books b ON b.student_id = s.id
WHERE b.student_id IS NULL;
```

This shows only students **without** a book.

**Counting, including zero:**

```python
import sqlite3
db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE students (id INTEGER, name TEXT);
CREATE TABLE books (title TEXT, student_id INTEGER);
INSERT INTO students VALUES (1, 'Asha'), (2, 'Ravi'), (3, 'Meera');
INSERT INTO books VALUES ('Maths', 1), ('Art', 1), ('Science', 2);
""")
print(db.execute("""
    SELECT s.name, COUNT(b.title)
    FROM students s LEFT JOIN books b ON b.student_id = s.id
    GROUP BY s.id ORDER BY s.name
""").fetchall())  # [('Asha', 2), ('Meera', 0), ('Ravi', 1)]
```

Use `COUNT(b.title)`, not `COUNT(*)`. Meera has one row, filled with NULL, so `COUNT(*)` would say 1.

**Showing something nicer than NULL:**

```sql
SELECT s.name, COALESCE(b.title, 'no book')
```

`COALESCE` gives the first value that isn't NULL.

**INNER or LEFT?** Ask yourself: "If there's no match, should the row still be there?" If yes, use `LEFT`.

**How this connects to AI:** if you use an inner join to build training data, people without orders vanish. Your model then never learns about exactly the customers you might want to reach.
--- deep
*The Python examples on this tab continue from the Understand tab, so run those lines first.*

**The classic mistake: a filter that undoes the LEFT JOIN.**

```python
print(db.execute("""
    SELECT s.name, b.title FROM students s
    LEFT JOIN books b ON b.student_id = s.id
    WHERE b.title <> 'Art' ORDER BY s.name
""").fetchall())  # [('Asha', 'Maths'), ('Ravi', 'Science')]
```

Meera is gone again. The title is NULL for Meera, `NULL <> 'Art'` is unknown, and `WHERE` removes the row. Put conditions about the **right** table into `ON`:

```python
print(db.execute("""
    SELECT s.name, b.title FROM students s
    LEFT JOIN books b ON b.student_id = s.id AND b.title <> 'Art'
    ORDER BY s.name
""").fetchall())  # [('Asha', 'Maths'), ('Meera', None), ('Ravi', 'Science')]
```

| Condition in | Meaning |
|---|---|
| `ON` | Which rows count as a match |
| `WHERE` | Which rows stay at the end |

For an inner join, it makes no difference.

**Finding missing rows with NOT EXISTS** is another good way and reads almost like English:

```sql
SELECT name FROM students s
WHERE NOT EXISTS (SELECT 1 FROM books b WHERE b.student_id = s.id);
```

**A chain of joins.** If you `LEFT JOIN` books and then `INNER JOIN` authors through the book, students without books drop out at the second step. Once you start with `LEFT`, stay with it along that chain.

**What does NULL mean now?** After a left join, it could mean "no match" or "there's a match, but the value is empty". Look at the key of the right table to tell them apart.

**For models,** turn the missing part into information. "Number of orders: 0" is a fact. "Days since the last order: unknown" needs a decision, such as a separate yes/no column that says whether there was ever an order.
--- quiz
? What does a LEFT JOIN keep?
- Only matching rows
* Every row from the left table
- Every row from the right table only
- Only rows without a match
> Where there's no match, the columns from the right table are NULL.
? How do you find customers who never ordered?
- INNER JOIN orders
- ORDER BY orders
- LIMIT 0
* LEFT JOIN orders, then keep the rows where the order is NULL
> The customers without a match are exactly the ones you want.
? Which table is the "left" one?
* The one after FROM
- The smaller one
- The one after JOIN
- The older one
> That's the table whose rows are all kept.

=== right-join
title: RIGHT JOIN
line: The mirror image of a LEFT JOIN.
minutes: 4
tags: sql, joins
needs: left-join
used: Finding books without an owner | Reading older queries | Checking for broken links between tables
--- simple
A **RIGHT JOIN** keeps every row from the **second** table:

```sql
SELECT students.name, books.title
FROM students
RIGHT JOIN books ON books.student_id = students.id;
```

Now every **book** is shown. If a book belongs to nobody, the name is `NULL`.

| name | title |
|---|---|
| Asha | Maths |
| Ravi | Science |
| NULL | History |

A LEFT JOIN asks, "What does each student have?" A RIGHT JOIN asks, "Who has each book?"
--- understand
**You can always turn it around.** These two give the same rows:

```sql
SELECT s.name, b.title
FROM students s RIGHT JOIN books b ON b.student_id = s.id;

SELECT s.name, b.title
FROM books b LEFT JOIN students s ON b.student_id = s.id;
```

That's why most people use only `LEFT JOIN`. We read from left to right, so "start with the main table and add to it" is easier to follow.

**You should still recognise it,** because it appears in older queries and in exams.

**What it's good for: checking quality.** Find books that point to a student who doesn't exist:

```python
import sqlite3
db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE students (id INTEGER, name TEXT);
CREATE TABLE books (title TEXT, student_id INTEGER);
INSERT INTO students VALUES (1, 'Asha'), (2, 'Ravi');
INSERT INTO books VALUES ('Maths', 1), ('Science', 2), ('History', 99);
""")
print(db.execute("""
    SELECT b.title FROM books b
    LEFT JOIN students s ON s.id = b.student_id
    WHERE s.id IS NULL
""").fetchall())  # [('History',)]
```

Rows like this are called **orphans**. A foreign key constraint prevents them.

**How this connects to AI:** before you train, check how many rows failed to match. If 30% of your labels have no data behind them, find out why first.
--- deep
**Support.** SQLite has `RIGHT JOIN` only since version 3.39, from 2022. Older programs will say that it isn't supported. Check with:

```python
import sqlite3
print(sqlite3.sqlite_version_info >= (3, 39))  # True
```

If yours prints `False`, swap the tables and use `LEFT JOIN`.

**`LEFT OUTER JOIN` and `RIGHT OUTER JOIN`** are the long names. `OUTER` is optional and changes nothing.

**Mixing both directions is hard to read.** With three tables, `A LEFT JOIN B ... RIGHT JOIN C ...` keeps all rows of C, but not necessarily all of A. If you find such a query, rewrite it with the most important table first and only left joins after it. Then compare the number of rows to prove that nothing changed.

**Finding the main table.** Ask: "What should one row of my result be?" One row per book? Then start with `books`. This idea is called the **grain** of a table. If you write it down in a comment before you start, many join mistakes never happen.

**Comparing two versions of a query.** When you rewrite something, check that both give the same rows:

```sql
SELECT * FROM old_result
EXCEPT
SELECT * FROM new_result;
```

It should give nothing. Then swap the two and run it again. `EXCEPT` ignores how many times a row appears, so compare the counts too.

**Why do orphans exist at all?** Somebody deleted the parent without its children, an import ran in the wrong order, or SQLite's foreign keys were never switched on. Fix the cause and not just the rows, or they'll be back next month.
--- quiz
? Which rows does a RIGHT JOIN keep?
- All rows from the first table
* All rows from the second table
- Only matching rows
- No rows
> It's the mirror image of a LEFT JOIN.
? How can you write a RIGHT JOIN as a LEFT JOIN?
- It isn't possible
- Add DESC
* Swap the order of the two tables
- Remove the ON part
> A RIGHT JOIN B gives the same rows as B LEFT JOIN A.
? Why do most people prefer LEFT JOIN?
* It's easier to read: start with the main table and add to it
- It gives better data
- RIGHT JOIN deletes rows
- It costs less
> Both can do the same job.

=== full-join
title: FULL JOIN
line: Keep everything from both sides.
minutes: 5
tags: sql, joins
needs: right-join
used: Comparing two lists | Finding differences between two systems | Combining last year's and this year's data
--- simple
A **FULL JOIN** keeps every row from **both** tables. Matching rows are put together. The others stay, with `NULL` in the empty places.

```sql
SELECT s.name, b.title
FROM students s
FULL JOIN books b ON b.student_id = s.id;
```

| name | title |
|---|---|
| Asha | Maths |
| Meera | NULL |
| NULL | History |

Meera has no book, and History has no owner. Both are still there.

Imagine two friends comparing their stamp collections. They lay everything on the table: the ones they both have, and the ones only one of them has.
--- understand
**All four joins together:**

| Join | Keeps |
|---|---|
| `INNER` | Only matches |
| `LEFT` | Everything on the left, plus matches |
| `RIGHT` | Everything on the right, plus matches |
| `FULL` | Everything |

**The best use is comparing two lists.** What's in the old system but not in the new one, and the other way round?

```python
import sqlite3
db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE old_list (email TEXT);
CREATE TABLE new_list (email TEXT);
INSERT INTO old_list VALUES ('a@x.com'), ('b@x.com');
INSERT INTO new_list VALUES ('b@x.com'), ('c@x.com');
""")
print(db.execute("""
    SELECT o.email, n.email
    FROM old_list o FULL JOIN new_list n ON n.email = o.email
    WHERE o.email IS NULL OR n.email IS NULL
    ORDER BY COALESCE(o.email, n.email)
""").fetchall())  # [('a@x.com', None), (None, 'c@x.com')]
```

`a` is missing from the new list, and `c` is missing from the old.

**One column with the key from either side:** `COALESCE(o.email, n.email)`.

**MySQL has no FULL JOIN.** There, you combine a left and a right join with `UNION`.

**How often will you need it?** Rarely. `INNER` and `LEFT` cover most daily work.

**How this connects to AI:** use it to compare the predictions of two models, matched by the id of each example. You quickly see which examples one of them skipped.
--- deep
**For MySQL:**

```sql
SELECT o.email AS old_email, n.email AS new_email
FROM old_list o LEFT JOIN new_list n ON n.email = o.email
UNION ALL
SELECT o.email, n.email
FROM old_list o RIGHT JOIN new_list n ON n.email = o.email
WHERE o.email IS NULL;
```

The last line leaves out rows that the first half has already found. With plain `UNION`, you wouldn't need it, but real duplicates would disappear too.

**UNION isn't a join.** A join puts columns **side by side**. `UNION` puts rows **underneath** each other:

| | Join | UNION |
|---|---|---|
| Direction | Wider | Longer |
| Needs | A matching key | The same number of columns |
| Use | Add details | Add more of the same |

`UNION` removes repeated rows, which takes time. `UNION ALL` keeps them and is faster. Use `ALL` unless you want duplicates removed.

**Checking a data move.** When you copy a table to a new system, compare in three steps:

1. Count the rows on both sides.
2. Use a full join on the key to find missing ones.
3. For rows that match, compare the columns. Use `IS DISTINCT FROM` instead of `<>`, because it treats NULL as a normal value.

Equal counts alone prove little. One row may be missing while another is there twice.

**Fuzzy matches.** Real lists rarely agree exactly: "R. Kumar" and "Ravi Kumar" may be one person. First tidy both sides, for example with lower case, no spaces and the same phone format. After that, there are methods called **record linkage** that give each pair a score. Merging two different people by mistake can do real harm, so let a person check the uncertain cases.

**Duplicates multiply here too.** If an email is in the old list twice and in the new list three times, you get six rows. Remove duplicates before you compare.
--- quiz
? What does a FULL JOIN keep?
- Only matches
- Only the left table
* All rows from both tables
- Only rows with NULL
> Rows without a match get NULL on the other side.
? What is a good use for it?
* Comparing two lists to see what's missing from each
- Counting one table
- Deleting duplicates
- Sorting by name
> Rows with NULL on one side show the differences.
? Which join do you need for "every customer, with their orders if they have any"?
- INNER JOIN
* LEFT JOIN, starting from customers
- RIGHT JOIN, starting from customers
- No join
> Customers without orders must stay in the list.
