=== sql-where
title: WHERE
line: Keep only the rows you're interested in.
minutes: 6
tags: sql
needs: sql-select
used: Products under ₹500 | Students from Pune | Orders from this week
--- simple
`WHERE` filters rows. Only those that pass the test are shown:

```sql
SELECT name, marks
FROM students
WHERE marks >= 80;
```

It's like a sieve in the kitchen. You pour everything in, and only what you want comes through.

You can combine tests:

```sql
SELECT name FROM students
WHERE city = 'Pune' AND marks >= 80;
```

- `AND`: both must be true.
- `OR`: at least one must be true.

In SQL, "equal" is a **single** `=`, not `==` as in Python.
--- understand
**The tests you can use:**

| Write | Finds |
|---|---|
| `city <> 'Pune'` | Not Pune |
| `marks BETWEEN 60 AND 80` | 60 to 80, both included |
| `city IN ('Pune', 'Delhi')` | Either city |
| `name LIKE 'A%'` | Names starting with A |
| `name LIKE '%ra%'` | Names containing ra |
| `phone IS NULL` | No phone given |

In `LIKE`, `%` means "any text", and `_` means "exactly one character".

**NULL is special.** This finds **nothing**, even if phones are missing:

```sql
SELECT * FROM students WHERE phone = NULL;
```

NULL means unknown, and unknown isn't equal to anything. Write `IS NULL` or `IS NOT NULL`.

**Use brackets with OR:**

```sql
WHERE (city = 'Pune' OR city = 'Delhi') AND marks > 80
```

Without them, `AND` goes first, and you'd get **every** student from Pune.

**Try it:**

```python
import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE s (name TEXT, city TEXT, marks INTEGER)")
db.executemany("INSERT INTO s VALUES (?, ?, ?)",
               [("Asha", "Pune", 91), ("Ravi", "Delhi", 78), ("Anil", "Pune", 55)])
print(db.execute("SELECT name FROM s WHERE name LIKE 'A%' AND marks > 60").fetchall())  # [('Asha',)]
```

**How this connects to AI:** choosing training data is mostly `WHERE`: only finished orders, only from last year, only with a known result. Each filter changes what the model learns.
--- deep
*The Python examples on this tab continue from the Understand tab, so run those lines first.*

**Missing values disappear quietly:**

```python
db.execute("INSERT INTO s VALUES ('Meera', NULL, 88)")
print(db.execute("SELECT name FROM s WHERE city <> 'Pune'").fetchall())  # [('Ravi',)]
```

Meera isn't from Pune as far as we know, but isn't in the list. `NULL <> 'Pune'` is unknown, and `WHERE` keeps only true. If you want Meera, add `OR city IS NULL`.

**The `NOT IN` trap.** If the list contains a `NULL`, `NOT IN` finds no rows at all:

```python
print(db.execute("SELECT name FROM s WHERE city NOT IN ('Pune', NULL)").fetchall())  # []
```

This happens often with a subquery. Use `NOT EXISTS` instead.

**Letting the index work.** An index on `created_at` helps with the first but usually not with the second:

```sql
WHERE created_at >= '2027-01-01' AND created_at < '2028-01-01'
WHERE strftime('%Y', created_at) = '2027'
```

In the second, the database must calculate something for each row. In the same way, `LIKE 'A%'` can often use an index, but `LIKE '%a'` can't.

**Dates with BETWEEN.** `BETWEEN '2027-01-01' AND '2027-01-31'` misses almost all of 31 January if the column includes a time, because the end means midnight at the start of that day. Use `>=` the first day and `<` the first day of the next month.

**Capital letters.** `LIKE` ignores case for English letters in SQLite, and often in MySQL. In PostgreSQL it doesn't, so use `ILIKE` there.

**Real text search.** For "find articles about trains", `LIKE` is slow and too simple. Databases have **full-text search**, which knows word forms. **Vector search** goes further and finds similar meanings. Good systems often combine both, since exact words are better for names and codes.
--- quiz
? What does WHERE do?
- Sorts the rows
* Keeps only rows that pass a test
- Renames columns
- Counts rows
> Rows that fail the test aren't shown.
? How do you find rows with no phone number?
- phone = NULL
- phone = 0
* phone IS NULL
- phone = ''
> NULL isn't equal to anything, not even another NULL.
? What does name LIKE 'A%' find?
* Names that start with A
- Names that end with A
- The name A%
- Names with exactly two letters
> The % stands for any text, including none.

=== sql-order-by
title: ORDER BY
line: Put the answer in the order you want.
minutes: 5
tags: sql
needs: sql-select
used: Highest marks first | Newest messages on top | Products from cheap to expensive
--- simple
Without instructions, rows can come in any order. `ORDER BY` sorts them:

```sql
SELECT name, marks
FROM students
ORDER BY marks;
```

This goes from the smallest to the largest. For the opposite, add `DESC`, short for "descending":

```sql
SELECT name, marks
FROM students
ORDER BY marks DESC;
```

| name | marks |
|---|---|
| Asha | 91 |
| Meera | 85 |
| Ravi | 78 |

It's like asking a class to stand in a line from tallest to shortest.
--- understand
**The two directions:**

| Word | Order |
|---|---|
| `ASC` | Small to large, A to Z, old to new. The normal one |
| `DESC` | Large to small, Z to A, new to old |

**Sort by two things:**

```sql
SELECT name, city, marks
FROM students
ORDER BY city ASC, marks DESC;
```

First by city. Within each city, the highest marks come first.

**You can sort by a calculation or its name:**

```sql
SELECT name, price * stock AS value
FROM products
ORDER BY value DESC;
```

**It comes near the end:** after `WHERE`, before `LIMIT`.

**Numbers stored as text sort badly:**

```python
import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE t (n TEXT)")
db.executemany("INSERT INTO t VALUES (?)", [("9",), ("10",), ("2",)])
print([r[0] for r in db.execute("SELECT n FROM t ORDER BY n")])  # ['10', '2', '9']
print([r[0] for r in db.execute("SELECT n FROM t ORDER BY CAST(n AS INTEGER)")])  # ['2', '9', '10']
```

The real fix is to use the right column type.

**How this connects to AI:** search results and recommendations are an `ORDER BY` with a clever score. A model gives each item a number, and the highest ones are shown first.
--- deep
*The Python examples on this tab continue from the Understand tab, so run those lines first.*

**Where do missing values go?** It depends on the database:

| Database | `ASC` puts NULL |
|---|---|
| SQLite, MySQL, SQL Server | First |
| PostgreSQL, Oracle | Last |

Newer SQLite and PostgreSQL let you say it: `ORDER BY marks DESC NULLS LAST`.

**Ties.** If two students have 85 marks, their order isn't fixed and may change between runs. For pages of results, that's a bug: an item can appear on page 1 and again on page 2. Always add a unique column at the end: `ORDER BY marks DESC, id`.

**Cost.** Sorting millions of rows takes time and memory. If an index already has the right order, the database can read it directly. With `LIMIT 10`, it keeps only the best ten as it goes.

**Alphabets.** `ORDER BY name` may put "Zoe" before "asha", since capitals come first in many settings. The rule is called a **collation**. In SQLite, `COLLATE NOCASE` helps for English. For Hindi or Swedish, use a proper language collation.

**Random order.** `ORDER BY RANDOM()` picks rows by chance, but it must touch every row. To split data into training and test sets, use something repeatable instead, such as a hash of the id. Then the same row always lands in the same set, even when new rows arrive.

**Positions with window functions.** They number rows without grouping them:

```python
db.execute("CREATE TABLE s (name TEXT, city TEXT, marks INTEGER)")
db.executemany("INSERT INTO s VALUES (?, ?, ?)",
               [("Asha", "Pune", 91), ("Ravi", "Delhi", 78), ("Meera", "Pune", 85)])
print(db.execute("""
    SELECT name, RANK() OVER (PARTITION BY city ORDER BY marks DESC) AS place
    FROM s ORDER BY city, place
""").fetchall())  # [('Ravi', 1), ('Asha', 1), ('Meera', 2)]
```

This gives the rank **within each city**. It's a favourite topic in job interviews.
--- quiz
? How do you show the highest marks first?
- ORDER BY marks
* ORDER BY marks DESC
- SORT marks UP
- ORDER marks HIGH
> DESC means from large to small.
? What does ORDER BY city, marks DESC do?
- Sorts only by marks
- Sorts everything backwards
- Gives an error
* Sorts by city, then by highest marks within each city
> The second column decides when the first is equal.
? You don't write ORDER BY. In which order do the rows come?
* Any order. Nothing is promised
- Always by id
- Always alphabetical
- Newest first
> It may look sorted by luck, but don't rely on it.

=== sql-group-by
title: GROUP BY
line: One line of answer for each group.
minutes: 7
tags: sql
needs: sql-order-by
used: Sales per city | Average marks per class | Number of messages per day
--- simple
Suppose you want to know how many students come from each city. `GROUP BY` puts rows with the same value together and gives one answer per group:

```sql
SELECT city, COUNT(*)
FROM students
GROUP BY city;
```

| city | COUNT(*) |
|---|---|
| Delhi | 1 |
| Pune | 2 |

Imagine sorting coins. You make a pile for each kind and then count the piles.

`COUNT(*)` counts the rows in each pile.
--- understand
**Functions that summarise a group:**

| Function | Gives |
|---|---|
| `COUNT(*)` | How many rows |
| `SUM(price)` | The total |
| `AVG(marks)` | The average |
| `MAX(marks)`, `MIN(marks)` | Largest and smallest |

```python
import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE sales (city TEXT, item TEXT, amount INTEGER)")
db.executemany("INSERT INTO sales VALUES (?, ?, ?)", [
    ("Pune", "pen", 100), ("Pune", "book", 300), ("Delhi", "pen", 250)])

print(db.execute("""
    SELECT city, COUNT(*), SUM(amount)
    FROM sales
    GROUP BY city
    ORDER BY SUM(amount) DESC
""").fetchall())  # [('Pune', 2, 400), ('Delhi', 1, 250)]
```

**The main rule:** every column in `SELECT` must either be in `GROUP BY` or be inside a summary function.

```sql
SELECT city, item, SUM(amount) FROM sales GROUP BY city;
```

Pune sold a pen **and** a book. Which should be shown? PostgreSQL refuses to answer. SQLite simply picks one, which is worse, because you may not notice.

**Two columns** give one line per combination: `GROUP BY city, item`.

**WHERE comes before grouping.** Use it to choose the rows that are counted.

**How this connects to AI:** "orders per customer" and "average amount per month" are typical **features** for a model. `GROUP BY` is how you make them.
--- deep
*The Python examples on this tab continue from the Understand tab, so run those lines first.*

**COUNT has three forms:**

| Write | Counts |
|---|---|
| `COUNT(*)` | All rows |
| `COUNT(phone)` | Rows where phone isn't NULL |
| `COUNT(DISTINCT city)` | Different cities |

**NULL in a summary.** `AVG` ignores missing values. The average of 10, 20 and NULL is 15, not 10. If a missing value really means zero, write `AVG(COALESCE(amount, 0))`. `SUM` of no rows is `NULL`, not 0.

**NULL forms its own group.** Rows without a city appear together in one line.

**Empty groups don't appear.** If Mumbai sold nothing, there's no Mumbai line. To show a zero, start from a table of all cities and use a `LEFT JOIN`. The same goes for days without sales, which is a common reason for wrong charts.

**Counting with a condition:**

```python
print(db.execute("""
    SELECT city,
           SUM(CASE WHEN item = 'pen' THEN amount ELSE 0 END) AS pens,
           SUM(CASE WHEN item = 'book' THEN amount ELSE 0 END) AS books
    FROM sales GROUP BY city ORDER BY city
""").fetchall())  # [('Delhi', 250, 0), ('Pune', 100, 300)]
```

Rows become columns. This is called a **pivot**.

**Averages of averages are wrong.** If a class of 10 has 90 and a class of 40 has 60, the overall average is 66, not 75. Go back to the single rows, or weight by size.

**A trend can turn around.** One treatment may be better in **every** group and still look worse overall, if the groups differ in size. This is **Simpson's paradox**. Look at important groups separately before you report a total.

**Beware of the future.** When you make features for a model, count only events **before** the moment of prediction. `GROUP BY customer` over the whole table includes what happened later, and your model will look brilliant in tests and fail in real life.
--- quiz
? What does GROUP BY city do?
- Sorts by city
- Deletes repeated cities
- Shows only one city
* Makes one line of answer for each city
> Rows with the same city are put together and summarised.
? Which function adds up the values in a group?
* SUM
- COUNT
- MAX
- ADD
> COUNT tells you how many rows there are. SUM adds the values.
? Three rows have a phone, and two have NULL. What is COUNT(phone)?
- 5
* 3
- 2
- 0
> COUNT(column) skips NULL. COUNT(*) would give 5.

=== sql-having
title: HAVING
line: Filter the groups, not the rows.
minutes: 5
tags: sql
needs: sql-group-by, sql-where
used: Cities with more than 100 orders | Customers who bought at least twice | Products with a low average rating
--- simple
You've counted the students in each city. Now you want only the cities with **more than one**.

`WHERE` can't do that, because it works before the counting. `HAVING` works after it:

```sql
SELECT city, COUNT(*)
FROM students
GROUP BY city
HAVING COUNT(*) > 1;
```

Think of a school competition. `WHERE` decides **who may join a team**. `HAVING` decides **which teams go to the final**.
--- understand
**WHERE and HAVING together:**

```sql
SELECT city, AVG(marks) AS average
FROM students
WHERE age >= 13
GROUP BY city
HAVING AVG(marks) > 75
ORDER BY average DESC;
```

Step by step:

1. `WHERE` keeps students aged 13 or more.
2. `GROUP BY` makes a group for each city.
3. `HAVING` keeps groups with an average above 75.
4. `ORDER BY` sorts what's left.

| | WHERE | HAVING |
|---|---|---|
| Works on | Single rows | Groups |
| When | Before grouping | After grouping |
| Can use `COUNT`, `AVG`... | No | Yes |

**Customers who came back:**

```python
import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE orders (customer TEXT, amount INTEGER)")
db.executemany("INSERT INTO orders VALUES (?, ?)",
               [("Asha", 200), ("Ravi", 900), ("Asha", 350)])
print(db.execute("""
    SELECT customer, COUNT(*) FROM orders
    GROUP BY customer HAVING COUNT(*) >= 2
""").fetchall())  # [('Asha', 2)]
```

**If both would work, use `WHERE`.** `WHERE city = 'Pune'` throws out rows early, so there's less to group.

**How this connects to AI:** averages of tiny groups are unreliable. `HAVING COUNT(*) >= 30` leaves out groups with too few examples before you draw conclusions.
--- deep
*The Python examples on this tab continue from the Understand tab, so run those lines first.*

**Finding duplicates** is the most useful `HAVING` query you'll ever write:

```python
db.execute("CREATE TABLE users (id INTEGER, email TEXT)")
db.executemany("INSERT INTO users VALUES (?, ?)",
               [(1, "a@x.com"), (2, "b@x.com"), (3, "a@x.com")])
print(db.execute("""
    SELECT email, COUNT(*) FROM users
    GROUP BY email HAVING COUNT(*) > 1
""").fetchall())  # [('a@x.com', 2)]
```

Run it before you add a `UNIQUE` rule, and on every dataset before you train on it.

**Customers who bought both a pen and a book:**

```sql
SELECT customer
FROM sales
WHERE item IN ('pen', 'book')
GROUP BY customer
HAVING COUNT(DISTINCT item) = 2;
```

`DISTINCT` is essential. Otherwise, someone with two pens would pass.

**Can you use the name from SELECT?** SQLite and MySQL accept `HAVING average > 75`. Standard SQL and PostgreSQL want the full `AVG(marks) > 75`.

**HAVING without GROUP BY** treats the whole table as one group. `SELECT COUNT(*) FROM orders HAVING COUNT(*) > 1000` gives one row or none.

**The bigger picture.** A subquery or a `WITH` step can do the same job, and it's sometimes easier to read:

```sql
WITH totals AS (
    SELECT customer, SUM(amount) AS total FROM orders GROUP BY customer
)
SELECT * FROM totals WHERE total > 500;
```

The filter is now an ordinary `WHERE` on a new table.

**Small groups give extreme results.** A list of "schools with the best average" is often full of tiny schools. So is a list of the worst ones. With few students, luck has a bigger effect. Set a minimum size, or show the count next to the average.
--- quiz
? What does HAVING filter?
- Single rows before grouping
* Groups after they've been made
- Columns
- Tables
> Use it for conditions with COUNT, SUM or AVG.
? You want only orders from Pune, then a count per customer. Where does city = 'Pune' belong?
- HAVING
- ORDER BY
* WHERE
- LIMIT
> It's about single rows, so filter them before grouping.
? Which query finds emails that appear more than once?
* GROUP BY email HAVING COUNT(*) > 1
- WHERE email > 1
- ORDER BY email
- HAVING email TWICE
> Group by the email, then keep the groups with more than one row.

=== sql-limit
title: LIMIT
line: Show only the first few rows.
minutes: 5
tags: sql
needs: sql-order-by
used: Top 10 players | The latest 20 messages | Pages of search results
--- simple
A table may have a million rows. You don't want to see them all. `LIMIT` stops after a number:

```sql
SELECT name, marks
FROM students
ORDER BY marks DESC
LIMIT 3;
```

That's the **top 3**.

It's like asking for the first page of a book instead of the whole book.

**`ORDER BY` matters here.** Without it, you get *some* three students, not the best three.
--- understand
**Pages.** `OFFSET` skips rows first:

```sql
SELECT name FROM students ORDER BY id LIMIT 10 OFFSET 0;   -- page 1
SELECT name FROM students ORDER BY id LIMIT 10 OFFSET 10;  -- page 2
SELECT name FROM students ORDER BY id LIMIT 10 OFFSET 20;  -- page 3
```

For page `n` with 10 rows, skip `(n - 1) * 10`.

**Look before you work.** With a table you don't know, start with this:

```sql
SELECT * FROM orders LIMIT 5;
```

You see the columns and a few examples without waiting.

**Not the same everywhere:**

| Database | Write |
|---|---|
| PostgreSQL, MySQL, SQLite | `LIMIT 5` |
| SQL Server | `SELECT TOP 5 ...` |
| Standard SQL | `FETCH FIRST 5 ROWS ONLY` |

**The single best row** is `ORDER BY marks DESC LIMIT 1`. But if two students share first place, you'll see only one.

**How this connects to AI:** in a RAG system, you search for the best passages and take the top few, often called **top k**. That's an `ORDER BY similarity LIMIT k`. Too few and you miss the answer. Too many and the model gets distracted.
--- deep
**All winners, including ties:**

```python
import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE s (id INTEGER PRIMARY KEY, name TEXT, marks INTEGER)")
db.executemany("INSERT INTO s (name, marks) VALUES (?, ?)",
               [("Asha", 91), ("Ravi", 78), ("Meera", 91)])
print(db.execute("SELECT name FROM s WHERE marks = (SELECT MAX(marks) FROM s)").fetchall())  # [('Asha',), ('Meera',)]
```

**The top one in each group** can't be done with a simple `LIMIT`. Number the rows within each group using `ROW_NUMBER() OVER (PARTITION BY ...)` and keep number 1.

**Big offsets are slow.** `OFFSET 1000000` makes the database read a million rows and throw them away. There's also a logic problem: if a new message arrives while you read page 1, everything moves by one, and you see an item twice.

**Keyset pagination** solves both. Remember the last id you showed and continue from there:

```sql
SELECT id, name FROM students
WHERE id > 250
ORDER BY id
LIMIT 10;
```

It's fast on every page. The drawback is that you can't jump straight to page 57. Endless scrolling usually works this way.

**Always set a limit in an API.** If a user can ask for `limit=10000000`, one person can slow down your server. Choose a default and a maximum in your code.

**LIMIT isn't a random sample.** The first 1,000 rows are often the oldest, or all from one city. Don't judge your data by them, and don't train on them. Take a real random sample.

**Cost in the cloud.** In systems such as BigQuery, you pay for the data that's read. `LIMIT 5` usually doesn't lower the price, because the columns are still scanned. Select fewer columns and filter by date.
--- quiz
? What does LIMIT 5 do?
- Deletes five rows
* Shows at most five rows
- Shows rows with the value 5
- Skips five rows
> OFFSET is the one that skips rows.
? How do you get the three cheapest products?
- LIMIT 3
- ORDER BY price DESC LIMIT 3
* ORDER BY price LIMIT 3
- WHERE price = 3
> Sort from small to large first, then take three.
? A page shows 10 items. What is the OFFSET for page 3?
- 3
- 10
- 30
* 20
> Skip the first two pages, which hold 20 items.
