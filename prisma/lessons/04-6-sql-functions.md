=== aggregate-functions
title: Aggregate Functions
line: Turn many rows into one number.
minutes: 6
tags: sql
needs: sql-group-by
used: Total sales today | The average rating of a film | The highest score ever
--- simple
An **aggregate function** takes many values and gives back one:

```sql
SELECT COUNT(*), SUM(amount), AVG(amount), MIN(amount), MAX(amount)
FROM orders;
```

| COUNT | SUM | AVG | MIN | MAX |
|---|---|---|---|---|
| 4 | 1000 | 250 | 100 | 400 |

Think of a teacher with 30 test papers. Parents don't want to see all of them. They ask, "What was the average? What was the best mark?"

Without `GROUP BY`, you get one answer for the whole table.
--- understand
**The five to know:**

| Function | Question it answers |
|---|---|
| `COUNT(*)` | How many? |
| `SUM(x)` | How much altogether? |
| `AVG(x)` | What's typical? |
| `MIN(x)` | The smallest, or the earliest date? |
| `MAX(x)` | The largest, or the latest date? |

**Round the result:**

```python
import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE orders (customer TEXT, amount INTEGER)")
db.executemany("INSERT INTO orders VALUES (?, ?)",
               [("Asha", 100), ("Ravi", 250), ("Asha", 250), ("Meera", None)])
print(db.execute("SELECT COUNT(*), COUNT(amount), SUM(amount), AVG(amount) FROM orders").fetchone())  # (4, 3, 600, 200.0)
```

Look closely. There are 4 rows but only 3 amounts. The average is 600 / 3 = 200, because NULL is left out.

**They can't go in WHERE:**

```sql
SELECT * FROM orders WHERE amount > AVG(amount);   -- error
```

Use a subquery:

```sql
SELECT * FROM orders
WHERE amount > (SELECT AVG(amount) FROM orders);
```

**The average can mislead.** Nine people earn ₹20,000, and one earns ₹20,00,000. The average is ₹2,18,000, and nobody earns close to that. Also look at the smallest, the largest and the middle value.

**How this connects to AI:** the first step with any dataset is to look at the count, minimum, maximum and average of each column. A maximum age of 999 tells you at once that something needs cleaning.
--- deep
*The Python examples on this tab continue from the Understand tab, so run those lines first.*

**Share of the total** with a window function, which keeps every row:

```python
print(db.execute("""
    SELECT customer, amount,
           ROUND(100.0 * amount / SUM(amount) OVER (), 1) AS percent
    FROM orders WHERE amount IS NOT NULL ORDER BY customer, amount
""").fetchall())  # [('Asha', 100, 16.7), ('Asha', 250, 41.7), ('Ravi', 250, 41.7)]
```

`OVER ()` means "over all rows, but don't squash them into one".

**A running total:** `SUM(amount) OVER (ORDER BY day)`. With `ROWS BETWEEN 6 PRECEDING AND CURRENT ROW`, you get a moving 7-row sum or average, which makes noisy charts easier to read.

**Counting with a filter:**

```sql
SELECT COUNT(*) AS all_orders,
       COUNT(*) FILTER (WHERE amount > 200) AS big_orders
FROM orders;
```

It works in PostgreSQL and SQLite. Elsewhere, use `SUM(CASE WHEN ...)`.

**The median.** PostgreSQL has `PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY amount)`. Many versions of SQLite have no median function. For response times, look at the 95th percentile and not only the average. A good average can hide that one user in twenty waits ten seconds.

**Which customer had the highest order?** This looks right and isn't:

```sql
SELECT customer, MAX(amount) FROM orders;
```

PostgreSQL refuses it. SQLite happens to return the matching customer for `MAX` and `MIN`, but this is a special case. Use `ORDER BY amount DESC LIMIT 1`.

**Counting unique things at scale.** `COUNT(DISTINCT user_id)` over billions of rows is expensive. Analytics systems offer an approximate version, which is off by a percent or two and far faster.

**Decide what you measure.** "Average order value" can include or leave out cancelled orders, tax and delivery. Two teams with different rules will argue for an hour about whose number is right. Write the definition next to the query.
--- quiz
? What does an aggregate function do?
* Turns many values into one
- Adds a new table
- Changes the data
- Sorts the rows
> COUNT, SUM, AVG, MIN and MAX are the common ones.
? The amounts are 100, 200 and NULL. What is AVG(amount)?
- 100
- 300
* 150
- NULL
> NULL is left out, so it's 300 divided by 2.
? Which function finds the latest date in a column?
- MIN
* MAX
- SUM
- LAST
> For dates, the largest value is the latest one.

=== sql-date-functions
title: Date Functions
line: Work with days, months and time.
minutes: 6
tags: sql
needs: aggregate-functions
used: Orders from the last 7 days | Sales per month | Days since the last login
--- simple
Databases can calculate with dates. How many days between two dates? What month is it? What was the date a week ago?

In SQLite:

```sql
SELECT date('now');                    -- today
SELECT date('now', '-7 days');         -- a week ago
SELECT strftime('%Y', '2027-01-15');   -- '2027'
```

Think of a very smart calendar that answers questions at once.

Be aware that date functions have **different names** in each database. The ideas are the same, but you'll often look up the exact word.
--- understand
**The same task in three databases:**

| Task | SQLite | PostgreSQL | MySQL |
|---|---|---|---|
| Today | `date('now')` | `CURRENT_DATE` | `CURDATE()` |
| A week ago | `date('now', '-7 days')` | `CURRENT_DATE - 7` | `CURDATE() - INTERVAL 7 DAY` |
| The month | `strftime('%Y-%m', d)` | `TO_CHAR(d, 'YYYY-MM')` | `DATE_FORMAT(d, '%Y-%m')` |

**Sales per month:**

```python
import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE orders (day TEXT, amount INTEGER)")
db.executemany("INSERT INTO orders VALUES (?, ?)", [
    ("2027-01-05", 100), ("2027-01-20", 200), ("2027-02-03", 50)])
print(db.execute("""
    SELECT strftime('%Y-%m', day) AS month, SUM(amount)
    FROM orders GROUP BY month ORDER BY month
""").fetchall())  # [('2027-01', 300), ('2027-02', 50)]
```

**Days between two dates:**

```python
print(db.execute("SELECT julianday('2027-01-26') - julianday('2027-01-01')").fetchone()[0])  # 25.0
```

**Keep the year with the month.** If you group by month only, January 2026 and January 2027 land in the same pile.

**`date('now')` is in UTC.** In India, between midnight and 5:30 in the morning, it still shows yesterday. Use `date('now', 'localtime')` if you need the local day.

**How this connects to AI:** dates are rich in information. The weekday, the month, "days since the last order" and "is it a holiday?" are often more useful to a model than the date itself.
--- deep
*The Python examples on this tab continue from the Understand tab, so run those lines first.*

**Cutting off a date.** In PostgreSQL, `DATE_TRUNC('month', created_at)` gives the first moment of the month. It stays a real date, so sorting and charts work. `'week'` starts on Monday.

**Whose day is it?** An order at 01:00 on 1 February in Mumbai happened on 31 January in UTC. Reports for a shop in India should use Indian days:

```sql
SELECT DATE(created_at AT TIME ZONE 'Asia/Kolkata') AS day, SUM(amount)
FROM orders GROUP BY day;
```

This is for PostgreSQL with a `TIMESTAMPTZ` column. Agree on the zone with your team, or your numbers will never quite match.

**Months are awkward.** What's one month after 31 January? PostgreSQL says 28 February. SQLite gives 3 March, because it counts on from "31 February":

```python
print(db.execute("SELECT date('2027-01-31', '+1 month')").fetchone()[0])  # 2027-03-03
```

**Age in years** isn't days divided by 365. PostgreSQL has `AGE()`. In other systems, subtract the years and take one off if the birthday hasn't come yet this year.

**Days without data.** Grouping shows only days with orders. For a chart, make a full list of days and `LEFT JOIN` the orders. PostgreSQL has `generate_series` for this. In SQLite, use a recursive `WITH`.

**Keep queries fast.** `WHERE strftime('%Y', day) = '2027'` calculates for each row. `WHERE day >= '2027-01-01' AND day < '2028-01-01'` can use an index.

**For prediction over time, split by date.** Train on the past and test on the future. If you mix the days at random, the model learns from tomorrow to predict yesterday, and the score is too good to be true. For each training row, use only what was known **at that moment**.
--- quiz
? Why group sales by year and month, not by month only?
- Months have different names
* Otherwise January of every year is added together
- SQL can't read months
- It's shorter
> '2026-01' and '2027-01' should be two groups.
? What does date('now', '-7 days') give in SQLite?
- The next seven days
- The number 7
- An error
* The date one week ago
> It starts from today and goes back seven days.
? Which date information could help predict ice cream sales?
* The month and the day of the week
- The length of the date text
- The id of the row
- None, dates are useless
> Summer months and weekends probably sell more.

=== sql-string-functions
title: String Functions
line: Clean and change text inside the database.
minutes: 6
tags: sql
needs: aggregate-functions
used: Fixing capital letters | Joining first and last names | Getting the domain from an email
--- simple
Databases have tools for text too:

```sql
SELECT UPPER('asha');            -- ASHA
SELECT LENGTH('Pune');           -- 4
SELECT TRIM('  hello  ');        -- hello
SELECT REPLACE('a-b-c', '-', ' ');  -- a b c
```

People type things in many ways: "pune", "Pune " and "PUNE". To a computer, these are three different cities. String functions make them the same.

It's like ironing clothes before you put them in the cupboard.
--- understand
**The most useful ones:**

| Function | Does |
|---|---|
| `LOWER(x)`, `UPPER(x)` | Changes the case |
| `TRIM(x)` | Removes spaces at both ends |
| `LENGTH(x)` | Counts characters |
| `SUBSTR(x, 1, 3)` | Takes 3 characters from position 1 |
| `REPLACE(x, a, b)` | Swaps a for b |
| `x \|\| y` | Joins two texts |

**SQL counts from 1,** not from 0 as Python does:

```python
import sqlite3
db = sqlite3.connect(":memory:")
print(db.execute("SELECT SUBSTR('Python', 1, 2)").fetchone()[0])  # Py
print(db.execute("SELECT 'Asha' || ' ' || 'Rao'").fetchone()[0])  # Asha Rao
```

In MySQL, join texts with `CONCAT(a, b)`. There, `||` normally means "or".

**Counting cities properly:**

```python
db.execute("CREATE TABLE s (city TEXT)")
db.executemany("INSERT INTO s VALUES (?)", [("Pune",), ("pune ",), ("PUNE",), ("Delhi",)])
print(db.execute("""
    SELECT LOWER(TRIM(city)) AS clean, COUNT(*)
    FROM s GROUP BY clean ORDER BY clean
""").fetchall())  # [('delhi', 1), ('pune', 3)]
```

**This changes only the answer,** not the table. To fix the stored data, use an `UPDATE`. Better still, clean the text before you save it.

**How this connects to AI:** "Pune" and "pune " look like two categories to a model as well. Tidy text gives it fewer, clearer categories to learn from.
--- deep
*The Python examples on this tab continue from the Understand tab, so run those lines first.*

**Getting part of an email:**

```python
print(db.execute("""
    SELECT SUBSTR(email, INSTR(email, '@') + 1)
    FROM (SELECT 'asha@example.com' AS email)
""").fetchone()[0])  # example.com
```

PostgreSQL has `SPLIT_PART(email, '@', 2)`, which is easier to read.

**NULL swallows text.** In standard SQL, joining anything with NULL gives NULL:

```python
print(db.execute("SELECT 'Asha' || NULL").fetchone()[0])  # None
```

One missing middle name makes the full name vanish. Use `COALESCE(middle, '')`.

**Languages.** SQLite's `LOWER` changes only English letters by default, so `LOWER('É')` stays `É`. PostgreSQL follows the language setting of the database. `LENGTH` counts characters in most systems, but in MySQL it counts **bytes**. There, use `CHAR_LENGTH`.

**Patterns.** PostgreSQL understands regular expressions: `WHERE phone ~ '^[0-9]{10}$'` finds exactly ten digits. `REGEXP_REPLACE(phone, '[^0-9]', '', 'g')` keeps only the digits.

**Speed.** `WHERE LOWER(email) = 'asha@example.com'` can't use a normal index on `email`. Create one on the expression: `CREATE INDEX ON users (LOWER(email))` in PostgreSQL. Or store the cleaned form.

**In SQL or in Python?**

| SQL | Python |
|---|---|
| Simple cleaning of many rows | Complicated rules |
| You need only a small result | Language tools and AI models |

Moving ten million rows to Python just to make them lower case wastes time. Complicated parsing in SQL becomes unreadable.

**Keep the original.** Add a cleaned column instead of overwriting. If your rule turns out to be wrong, you can start again. For text that goes to a language model, use the original, since capitals and punctuation carry meaning.
--- quiz
? Why use LOWER(TRIM(city)) when you count cities?
- To make the names longer
* So that "Pune" and "pune " count as the same city
- To delete the cities
- To sort by length
> It removes extra spaces and makes the letters the same.
? What does SUBSTR('Python', 1, 2) give in SQL?
- yt
- P
* Py
- on
> SQL starts counting at 1, so it takes the first two letters.
? Does SELECT UPPER(name) change the data in the table?
* No, only the answer is changed
- Yes, for ever
- Only the first row
- Only on Mondays
> To change the stored text, you need an UPDATE.
