=== what-is-a-database
title: What is a Database?
line: An organised place to keep information and find it fast.
minutes: 6
tags: sql, databases
used: Your messages in a chat app | Products in an online shop | Train bookings
--- simple
A **database** is an organised place for information. A computer can search it, change it and keep it safe.

Think of a library. Thousands of books, but each has its place, and a catalogue tells you where to look. Compare that with a pile of books on the floor.

You use databases all day:

- A shop app finds "blue shoes, size 7" in a moment.
- A bank knows your balance.
- A game remembers your level.

The language used to talk to most databases is called **SQL**.
--- understand
**Why not just use a spreadsheet?** For a small list, a spreadsheet is fine. But:

| | Spreadsheet | Database |
|---|---|---|
| Size | Slow after some hundred thousand rows | Millions or billions |
| Users | A few at a time | Thousands at once |
| Rules | Anyone can type "abc" as an age | Refuses wrong data |
| Connections | Hard | Links tables together |

**The words you need:**

- **Table:** like one sheet, for one kind of thing, such as students.
- **Row:** one item, such as one student.
- **Column:** one detail, such as the city.
- **Query:** a question you ask.

```
students
id | name | city
1  | Asha | Pune
2  | Ravi | Delhi
```

**DBMS** means database management system. It's the program that looks after the data. Well-known ones are SQLite, PostgreSQL and MySQL.

**How this connects to AI:** a model learns from data, and that data usually comes out of a database. Many people in AI spend more time writing SQL than training models.
--- deep
**What a database promises.** When you send money, two things must happen: your balance goes down, and your friend's goes up. If the power fails in between, you don't want half of it. A **transaction** treats them as one step. The promises are known as **ACID**:

| Letter | Means |
|---|---|
| **A**tomicity | All of it happens, or none |
| **C**onsistency | The rules are never broken |
| **I**solation | People working at the same time don't disturb each other |
| **D**urability | Once saved, it survives a crash |

**Why is it fast?** Because of an **index**, which works like the index at the back of a book. Without one, the database reads every row. With one, it finds a single row among a million in a few steps. The price is extra space and slightly slower writing.

**Where does it run?**

- **SQLite** is a single file used directly by your program. It's inside phones and browsers, and Python includes it.
- **PostgreSQL and MySQL** are servers. Many programs connect to them over a network.

Start with SQLite to learn. The SQL is almost the same.

**Two kinds of work.** Apps make many small changes, such as one order at a time. That's called **OLTP**. Analysis reads millions of rows to find a total, which is **OLAP**. Systems such as BigQuery, Snowflake and DuckDB store data by column, and that makes the second kind much faster. Running heavy analysis on the live shop database can slow down real customers, so companies keep a copy for it.

**A backup you've never restored isn't a backup.** Try it once before you need it.
--- quiz
? What is a database?
- A kind of computer
* An organised place to store and find information
- A drawing program
- A type of cable
> The order is what makes searching fast.
? In a table of students, what is one row?
- All the names
- The name of the table
* One student
- A city
> Columns hold the details, such as name and city.
? Why would a shop with thousands of customers use a database instead of a spreadsheet?
* Many people can use it at once, and it refuses wrong data
- It has nicer colours
- Spreadsheets can't hold text
- Databases need no computer
> It's also much faster with large amounts of data.

=== types-of-databases
title: Types of Databases
line: Different shapes of data need different homes.
minutes: 6
tags: databases
needs: what-is-a-database
used: Tables for a bank | Connections between friends | Finding similar photos
--- simple
Not all information has the same shape. So there are different kinds of databases:

- **Relational:** tables with rows and columns. The most common.
- **Document:** flexible records, like a folder of forms.
- **Key-value:** a name and its value, like a cloakroom ticket and your coat.
- **Graph:** things and how they're connected, like a map of friendships.
- **Vector:** finds things that are **similar**, used a lot in AI.

It's like storing things at home. Clothes go in a wardrobe, and milk goes in the fridge. Both are storage, but you wouldn't swap them.
--- understand
**Compared:**

| Type | Good for | Examples |
|---|---|---|
| Relational | Orders, accounts, almost anything | PostgreSQL, MySQL, SQLite |
| Document | Records that differ from each other | MongoDB |
| Key-value | Very fast lookups | Redis |
| Graph | Connections | Neo4j |
| Time series | Measurements over time | InfluxDB, TimescaleDB |
| Vector | Searching by meaning | Pinecone, Qdrant, pgvector |

**One shop may use several:**

- PostgreSQL for orders
- Redis to remember who's signed in
- a vector database to find "products like this one"

**Which should you start with?** Relational. It suits most projects, SQL is needed in many jobs, and the ideas help you understand the others.

**How this connects to AI:** vector databases became popular with language models. They store the **meaning** of a text as a list of numbers. Then you can search for "how do I get my money back" and find a page called "Refund policy", though they share no words.
--- deep
**The lines are blurred.** PostgreSQL stores JSON documents, searches text and handles vectors through the `pgvector` extension. "Just use Postgres" is common advice for new products: one system to learn, back up and look after. Add a special database when you've measured a real problem.

**Choose by the questions you'll ask,** not by the data alone. "Who are the friends of my friends' friends?" is slow with many table joins and natural for a graph. "What's the average per minute for the last week?" suits a time series database.

**Why is Redis so fast?** It keeps data in memory instead of on disk. Memory is more expensive, and you can lose recent data in a crash, depending on the settings. So it's usually a **cache**: a quick copy of something stored safely elsewhere.

**How vector search works, in short.** A model turns each text into perhaps 1,000 numbers. Similar texts get similar numbers. Comparing your question with ten million of them takes too long, so the database uses an **approximate** index, such as HNSW. It's very fast and finds most of the best matches, but not always every one.

**Data warehouses and lakes.** A warehouse holds cleaned tables for analysis. A lake holds raw files of every type. A **lakehouse** tries to combine both. Training data for AI often starts in one of these.

**More systems mean more problems.** With two databases, you must keep them in step. If an order is saved in one and the second write fails, which is right? Choose one as the **source of truth**, and make sure the others can be rebuilt from it.
--- quiz
? Which type stores data in tables with rows and columns?
* Relational
- Graph
- Key-value
- Vector
> PostgreSQL, MySQL and SQLite are relational.
? What is a vector database good at?
- Storing passwords
- Drawing charts
* Finding things with a similar meaning
- Sending emails
> AI apps use it to find the right text for a question.
? Which type should most beginners learn first?
- Graph
* Relational
- Time series
- All of them at once
> It suits most projects, and SQL is asked for in many jobs.

=== sql-vs-nosql
title: SQL vs NoSQL
line: Strict tables or flexible records?
minutes: 6
tags: databases
needs: types-of-databases
used: Choosing a database for an app | Storing payments safely | Saving records that all look different
--- simple
**SQL databases** use tables. You decide the columns first, and every row follows them. It's like a printed form: name, age, city.

**NoSQL databases** are more flexible. Each record can look different. It's like a notebook: write what you need on each page.

```
SQL:     | name | age | city |
         | Asha | 15  | Pune |

NoSQL:   { "name": "Asha", "age": 15, "hobbies": ["chess"] }
```

Neither is better. The form stops mistakes. The notebook is faster to change.
--- understand
**Side by side**

| | SQL | NoSQL |
|---|---|---|
| Shape | Fixed columns | Flexible |
| Connections | Joins between tables | Often stored together |
| Language | SQL, nearly the same everywhere | Different for each |
| Strong point | Correctness and complex questions | Flexibility and spreading over many servers |
| Examples | PostgreSQL, MySQL | MongoDB, Redis, Cassandra |

**The name** is often explained as "not only SQL".

**Choose SQL when:**

- things are connected, such as customers and orders
- mistakes are expensive, such as with payments
- you'll ask many different questions

**Choose NoSQL when:**

- records really differ from one another
- you always fetch one complete item by its key
- you have a special need, such as a very fast cache

**Not sure? Choose SQL.** You can do a great deal with it before you reach a limit.

**How this connects to AI:** a chat app might keep users and payments in SQL, and the messages as JSON. In PostgreSQL, you can do both in one database.
--- deep
**The shape never disappears.** With NoSQL, the database doesn't check it, so your code has to. After two years, you may have records with `phone`, `phoneNumber` and `mobile`. People call this **schema on read**. MongoDB also lets you add checking rules if you want them.

**Repeating data.** In SQL, a customer's address is stored once. In a document database, you might copy it into every order, so that one read gets everything. Reading is fast, but changing an address means updating many copies. Sometimes a copy is even right: an order should show the address **at that time**.

**Old arguments that are weaker today:**

| Claim | Now |
|---|---|
| "SQL can't grow" | One modern server handles a lot, and there are distributed SQL systems |
| "NoSQL has no transactions" | MongoDB and others have them, with some limits |
| "SQL can't store JSON" | PostgreSQL, MySQL and SQLite all can |

**The CAP idea.** If the network between your servers breaks, a distributed database must choose. It can refuse some requests to stay correct, or answer with data that may be old. Some systems promise **eventual consistency**: all copies will agree, but not at once. That's fine for a like counter and bad for a bank balance.

**Attacks exist in both.** You may know SQL injection. MongoDB has its own version: if your code passes a user's JSON straight into a query, they can send `{"$ne": null}` as the password, which means "anything that isn't empty". Check the type of every input, and use the safe methods of your library.

**A good test:** write down the ten questions your app will ask most. If they cross several kinds of things, go with SQL.
--- quiz
? What is special about a SQL database?
- It has no rules
* It stores data in tables with fixed columns
- It works only with pictures
- It can't be searched
> Every row follows the same form, which prevents many mistakes.
? Which situation suits SQL best?
* Payments linked to customers and orders
- Notes that never connect to anything
- A temporary counter
- One big video file
> The data is connected, and mistakes would be expensive.
? You aren't sure which to use for a new app. What is sensible?
- Use five databases
- Use none
- Wait a year
* Start with SQL
> It suits most projects, and modern SQL databases can store JSON too.
