=== python-interview-questions
title: Python Interview Questions
card: Python Questions
line: The questions that come up most, with answers you can explain.
minutes: 9
tags: interview, python
needs: python-data-structures, python-functions
used: A first developer interview | A short coding test online | Checking whether you really understand Python
--- simple
In a Python interview, nobody expects you to know everything. They want to see that you understand the basics and can think out loud.

It's like a driving test. The examiner doesn't ask how the engine was built. They watch whether you look in the mirror.

Three questions to practise first:

1. **What's the difference between a list and a tuple?** A list can be changed, and a tuple can't.
2. **What's a dictionary?** It stores values under keys, such as a name and a phone number.
3. **What does a function return if there's no `return`?** `None`.

Say the answers aloud. Knowing it in your head and explaining it are two different skills.
--- understand
**`==` or `is`?** `==` asks whether two things have the same value. `is` asks whether they're the very same object.

```python
a = [1, 2]
b = [1, 2]
print(a == b)  # True
print(a is b)  # False
```

**Why does this list keep growing?** This is a favourite trap:

```python
def add(item, box=[]):
    box.append(item)
    return box

print(add(1))  # [1]
print(add(2))  # [1, 2]
```

The default list is created **once**, when the function is defined. All calls share it. The solution:

```python
def add(item, box=None):
    if box is None:
        box = []
    box.append(item)
    return box

print(add(1))  # [1]
print(add(2))  # [2]
```

**A small coding task: count the words.**

```python
def count_words(text):
    counts = {}
    for word in text.lower().split():
        counts[word] = counts.get(word, 0) + 1
    return counts

print(count_words("tea Tea coffee"))  # {'tea': 2, 'coffee': 1}
```

**How to handle any coding task:**

1. Repeat the task in your own words.
2. Ask about special cases: "Can the text be empty?"
3. Say your plan before you type.
4. Write the simple solution first.
5. Test it with a small example, aloud.

A quiet genius is hard to judge. A person who explains their steps is easy to help.

**How this connects to AI:** AI jobs often test ordinary Python: cleaning text, counting, grouping and reading files. That's most of the daily work too.
--- deep
**Which container, and why?**

| Task | Good choice | Reason |
|---|---|---|
| "Is x in here?" many times | `set` or `dict` | About constant time on average |
| Keep the order, add at the end | `list` | Fast at the end |
| Take from the front | `collections.deque` | `list.pop(0)` moves every other item |

**Copies: shallow or deep?**

```python
import copy

original = [[1, 2], [3, 4]]
shallow = original.copy()
deep = copy.deepcopy(original)
original[0].append(99)
print(shallow[0])  # [1, 2, 99]
print(deep[0])     # [1, 2]
```

The shallow copy has a new outer list but shares the inner ones.

**Generators** create values one at a time and need little memory:

```python
def squares(n):
    for i in range(n):
        yield i * i

print(sum(squares(4)))  # 14
```

**What's a decorator?** A function that wraps another function to add something, such as a time measurement:

```python
from functools import wraps

def announce(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        print("calling", func.__name__)
        return func(*args, **kwargs)
    return wrapper

@announce
def add(a, b):
    return a + b

print(add(2, 3))
```

**What's the GIL?** In the usual version of Python, the global interpreter lock lets only one thread run Python code at a time. Threads still help when a program mostly waits, for example for the network. For heavy calculations, use several processes or libraries such as NumPy. There's also a "free-threaded" build without this lock.

**Other common questions:**

- **`*args` and `**kwargs`?** They collect extra positional and named arguments.
- **What does `with` do?** It makes sure that cleaning up happens, for example closing a file, even after an error.
- **Why a virtual environment?** Each project gets its own library versions.

**If you don't know it,** say so and think aloud: "I haven't used that. I'd guess it does… I'd check it in the documentation." Inventing an answer is worse than a gap.
--- quiz
? What is the main difference between a list and a tuple?
- A list is always sorted
- A tuple holds only numbers
* A list can be changed, a tuple can't
- There's no difference
> That's why tuples can be dictionary keys when all their items are hashable.
? Why is an empty list as a default argument risky?
* All calls share the same list
- Python doesn't allow it
- It uses too much memory
- It's always None
> The default is created once, when the function is defined.
? You get a coding task. What should you do first?
- Type as fast as possible
- Stay silent
- Ask for the solution
* Repeat the task and ask about special cases
> This avoids solving the wrong problem and shows how you think.

=== sql-interview-questions
title: SQL Interview Questions
card: SQL Questions
line: Practise the queries that interviewers love.
minutes: 9
tags: interview, databases
needs: sql-group-by, inner-join, left-join
used: A data analyst interview | A timed SQL test | Checking a report before you send it
--- simple
Many jobs with data include a SQL test. The good news is that the same few types of question come up again and again.

It's like a cooking exam. If you can make rice, a curry and a salad, you can handle most of the tasks.

The basic recipes are:

- **filter** rows with `WHERE`
- **count** groups with `GROUP BY`
- **connect** tables with `JOIN`
- **sort** and take the top with `ORDER BY` and `LIMIT`

A typical first question: "Show the three highest salaries."

```sql
SELECT name, salary
FROM staff
ORDER BY salary DESC
LIMIT 3;
```
--- understand
We use two small tables:

| staff | name | salary | team_id |
|---|---|---|---|
| | Asha | 50000 | 1 |
| | Ravi | 70000 | 1 |
| | Meera | 70000 | 2 |
| | Kabir | 40000 | NULL |

| teams | id | name |
|---|---|---|
| | 1 | Data |
| | 2 | Web |
| | 3 | Design |

**"`WHERE` or `HAVING`?"** `WHERE` filters rows before grouping. `HAVING` filters groups afterwards.

```sql
SELECT team_id, AVG(salary) AS average
FROM staff
WHERE salary > 30000
GROUP BY team_id
HAVING COUNT(*) >= 2;
```

**"Which teams have nobody?"** A left join keeps all teams, and the missing partner is `NULL`:

```sql
SELECT t.name
FROM teams t
LEFT JOIN staff s ON s.team_id = t.id
WHERE s.name IS NULL;
```

The result is Design.

**"What's the second-highest salary?"**

```sql
SELECT MAX(salary)
FROM staff
WHERE salary < (SELECT MAX(salary) FROM staff);
```

This gives 50000. With `LIMIT 1 OFFSET 1` you'd get 70000, because two people share first place. Ask the interviewer how equal values should count. This question shows experience.

**Say your steps aloud:** "I need one row for each team, so I group by team. Teams without staff should appear too, so I use a left join."

**How this connects to AI:** training data often comes from a company's database. A wrong join can double rows without any error message, and the model then learns from bad data.
--- deep
**Window functions** are the favourite of harder interviews. They calculate over a group but keep every row:

```sql
SELECT name, team_id, salary,
       RANK() OVER (PARTITION BY team_id ORDER BY salary DESC) AS place
FROM staff;
```

The highest-paid person **in each team** then has `place = 1`. To filter on it, put the query inside another one, because `WHERE` runs before window functions:

```sql
WITH ranked AS (
  SELECT name, team_id,
         RANK() OVER (PARTITION BY team_id ORDER BY salary DESC) AS place
  FROM staff
)
SELECT name, team_id FROM ranked WHERE place = 1;
```

**Three ways to number equal values 70, 70, 50:**

| Function | Result |
|---|---|
| `ROW_NUMBER()` | 1, 2, 3 |
| `RANK()` | 1, 1, 3 |
| `DENSE_RANK()` | 1, 1, 2 |

**The `NULL` traps:**

- `COUNT(*)` counts rows, and `COUNT(team_id)` skips `NULL`.
- `= NULL` is never true. Write `IS NULL`.
- `NOT IN (subquery)` returns nothing if the subquery contains a `NULL`. `NOT EXISTS` is safer.

**The order in which a query is thought through:** `FROM` and `JOIN`, `WHERE`, `GROUP BY`, `HAVING`, `SELECT`, `ORDER BY`, `LIMIT`. This explains why many databases don't let you use a name from `SELECT` inside `WHERE`.

**"How do you find duplicates?"**

```sql
SELECT email, COUNT(*) FROM users GROUP BY email HAVING COUNT(*) > 1;
```

**"The query is slow. What do you do?"** A good answer in steps:

1. Look at the plan with `EXPLAIN`.
2. Is an index missing on the columns used in `WHERE` and `JOIN`?
3. Are you reading more rows or columns than you need?
4. Does a function around the column, such as `LOWER(email)`, prevent the index from being used?
5. Measure again.

An index makes reading faster, but each write gets a little slower, and it needs space.

**Practise without a server.** Python includes SQLite. Create the two tables from this lesson and test each query yourself. Predict the result **before** you run it.
--- quiz
? What does HAVING filter?
- Single rows before grouping
- Columns
* Groups after GROUP BY
- Tables
> WHERE works on rows before grouping, and HAVING works on the finished groups.
? Which join also shows teams without any staff?
- An inner join
* A left join starting from teams
- A join without a condition
- No join can do that
> The left join keeps all rows of the first table and fills the gaps with NULL.
? How do you find rows where team_id is missing?
- WHERE team_id = NULL
- WHERE team_id = 0
- WHERE team_id = ''
* WHERE team_id IS NULL
> A comparison with = NULL is never true.

=== machine-learning-interviews
title: Machine Learning Interviews
card: ML Interviews
line: Explain models simply, and show that you can doubt a result.
minutes: 9
tags: interview, machine-learning
needs: model-evaluation, bias-variance
used: An interview for a junior ML role | Explaining a project to a manager | Reviewing what you learned in Module 7
--- simple
An interviewer asks, "What's overfitting?"

A bad answer is a sentence learned by heart. A good answer sounds like this: "The model learned the training examples by heart. It's like a student who memorised last year's exam and fails the new one."

If you can explain it to your grandmother, you've understood it.

You'll usually meet three kinds of question:

1. **Explain an idea:** What's overfitting?
2. **Solve a case:** How would you predict which customers leave?
3. **Tell us about your project:** What did you do, and why?

The third is the one you can prepare best.
--- understand
**Short answers to common questions**

| Question | Answer in one or two sentences |
|---|---|
| Supervised or unsupervised? | With right answers to learn from, or without them |
| Why split the data? | To test on examples the model hasn't seen |
| Precision? | Of those we marked, how many were right? |
| Recall? | Of those that exist, how many did we find? |
| Regression or classification? | Predict a number, or predict a group |

**The accuracy trap.** "Our fraud model has 99% accuracy. Is it good?"

```python
normal, fraud = 990, 10
always_normal_correct = normal
print(always_normal_correct / (normal + fraud))  # 0.99
```

A model that always says "normal" also reaches 99% and finds no fraud at all. Ask for recall and precision, and compare with such a simple baseline.

**A plan for case questions.** "Predict which customers will leave":

1. **Goal:** What will the company do with the answer?
2. **Data:** What do we know **before** the customer leaves?
3. **Baseline:** A simple rule, such as "no order for 60 days"
4. **Model:** Start simple, for example with logistic regression
5. **Measure:** Which mistake is more expensive?
6. **Use:** Who sees the result, and how do we notice if it gets worse?

Many beginners jump to step 4. Those who begin with step 1 stand out.

**How this connects to AI:** in jobs with language models, you'll hear similar questions: How do you test the answers? What's your baseline? What happens when it's wrong? The habits from classic machine learning carry over.
--- deep
**Data leakage** is a favourite topic for experienced interviewers. Information slips into training that won't be available later. Examples:

- The column `cancellation_reason` is used to predict cancellations.
- Scaling is calculated over all the data **before** splitting.
- The same patient appears in both training and test data.
- With data over time, the model is trained on the future and tested on the past.

A result that's surprisingly good is a reason to search for leakage.

**Bias and variance in practice**

| Training error | Validation error | Diagnosis | Try |
|---|---|---|---|
| High | High | Underfitting | Better features, a stronger model |
| Low | High | Overfitting | More data, regularisation, a simpler model |
| Low | Low | Good | Check for leakage, then test |

**L1 or L2 regularisation?** Both punish large weights. L1 can push some weights to exactly zero and so selects features. L2 makes them smaller, but rarely zero.

**Random forest or gradient boosting?** A random forest trains many trees independently and averages them. Gradient boosting trains trees one after another, and each one corrects the errors so far. Boosting often reaches better results on tables, but needs more careful settings.

**Choosing a threshold with costs.** Suppose a missed fraud costs ₹5,000 and a false alarm ₹100:

```python
options = {"strict": (2, 400), "relaxed": (6, 50)}   # (missed, false alarms)
for name, (missed, alarms) in options.items():
    print(name, missed * 5000 + alarms * 100)
```

Strict costs 50000 and relaxed costs 35000. So here, more missed cases are still cheaper overall. The right threshold depends on costs, not on 0.5.

**"The model was good, and now it's bad. Why?"** Go through it in order: Is the input data broken? Has the world changed (**drift**)? Are training and live data prepared differently? Did someone change something?

**Tell your project as a story of decisions:** "I first used accuracy. Then I noticed that only 4% of cases were positive, so I changed to precision and recall." Prepare for these follow-up questions: Why this model? What didn't work? What would you do with two more weeks?
--- quiz
? Which explanation of overfitting is best?
- The model is too large for the disk
* The model memorised the training data and fails on new data
- The model has too few layers
- The data is too clean
> A simple everyday comparison shows that you've understood it.
? A fraud model has 99% accuracy. What should you ask?
- Which colour the chart has
- How long training took
* How many of the fraud cases it finds
- Nothing, it's excellent
> If fraud is rare, a model that never finds any can still reach 99%.
? What should come first in a case question?
* Understanding what the result will be used for
- Choosing a neural network
- Tuning settings
- Buying a GPU
> The goal decides which data, model and measurement make sense.

=== system-design-basics
title: System Design Basics
line: Draw how the parts of an app work together.
minutes: 9
tags: interview, backend
needs: rest-apis, excalidraw
used: Planning a chatbot for many users | Explaining your project's structure | Finding the weak point of an app
--- simple
"How would you build a chatbot for a school with 2,000 students?"

This is a **system design** question. There's no single right answer. The interviewer wants to see how you plan.

Think of planning a restaurant. You need a door, waiters, a kitchen and a store room. If 200 guests come at once, where does it get stuck?

Most apps have the same basic parts:

```
User → Website → Server → Database
                    ↓
                AI model
```

Draw this first. Then talk about what happens in each place.
--- understand
**A plan for 30 minutes**

| Minutes | Do this |
|---|---|
| 0–5 | Ask questions: Who uses it? How many people? What must it do? |
| 5–10 | Make rough estimates |
| 10–20 | Draw the main parts, and follow one request through them |
| 20–30 | Talk about problems and improvements |

**Rough estimates** show whether you need one server or fifty:

```python
students = 2000
questions_each = 5
hours = 8
per_second = students * questions_each / (hours * 3600)
print(round(per_second, 2))      # 0.35
print(round(per_second * 10, 1))  # 3.5
```

That's about one question every three seconds, and perhaps 3 or 4 a second at busy times. One ordinary server can handle the web part. So complicated solutions aren't needed. Saying this is a good sign.

**The building blocks**

| Block | Solves |
|---|---|
| Cache | The same answer is calculated again and again |
| Queue | Slow work that can wait a little |
| Load balancer | Sharing requests between several servers |
| Second copy of the database | One machine fails |

Add a block only when you can say which problem it solves.

**How this connects to AI:** calls to a model are slow, cost money and sometimes fail. So for AI apps, talk about showing the answer word by word, limits for each user, and what the user sees if the model is down.
--- deep
**Follow one question through a school chatbot that uses documents:**

1. The student signs in, and the server checks who they are.
2. The server checks their limit, for example 30 questions an hour.
3. It searches the vector database, **only** in documents this student may see.
4. It sends the question and the passages it found to the model.
5. The answer is shown as it arrives, with links to the sources.
6. Question, sources, time and cost are logged without private details.

Loading the documents is a separate path: upload, read, split, make embeddings, save. It may take minutes, so it belongs in a **queue**, not in the web request.

**Where does it break?**

| Problem | Answer |
|---|---|
| The model is slow | Time limit, streaming, a clear message |
| The model service is down | Try again with growing pauses, then a second provider or a fallback message |
| Too many requests | Limits for each user, and a queue |
| Same questions all day | Cache, but never share private answers between users |
| A wrong answer | Show sources, a "report" button and a set of test questions |

**Trade-offs are the heart of it.** Every choice costs something. Say both sides: "A cache makes it faster and cheaper, but an old answer may stay after a rule changes. So I'd delete cached answers when a document is updated."

**Growing: up or out?** A stronger server is simple but has a limit. More servers go further, but then no server may keep the login or chat only in its own memory. Store these in a database that all of them share.

**What "99.9% available" means:**

```python
minutes_in_month = 30 * 24 * 60
print(round(minutes_in_month * 0.001, 1))  # 43.2
```

About 43 minutes of downtime a month. Each further nine makes it much harder and more expensive. Ask whether the school really needs it at 3 a.m.

**Typical mistakes:**

- starting with 15 boxes and names of famous products
- designing for a billion users when there are 2,000
- forgetting login, costs and monitoring
- talking for ten minutes without asking the interviewer anything
--- quiz
? What should you do first in a system design question?
- Draw fifteen boxes
- Name a cloud provider
- Write code
* Ask who uses it and what it must do
> Without the goal and the numbers, you can't judge any design.
? What is a queue good for?
* Slow work that doesn't have to finish at once
- Storing passwords
- Making the screen nicer
- Replacing the database
> Reading a long PDF can wait in a queue while the website stays quick.
? Rough numbers show less than one request a second. What is a sensible design?
- A hundred servers
- A new programming language
* A simple setup with one server, and a plan for growing
- No database
> Simple systems are cheaper and break less often.

=== dsa-for-ai
title: DSA for AI
line: Choose a fast way to solve a problem, and know why it's fast.
minutes: 9
tags: interview, python
needs: python-data-structures, recursion
used: An online coding test | Searching through millions of rows | Finding the ten best matches quickly
--- simple
**DSA** stands for **data structures and algorithms**.

- A data structure is a way to **store** things.
- An algorithm is a way to **do** something, step by step.

You're looking for "Sharma" in a phone book. You could read every page from the start. Or you could open the middle and see that S comes later. Then you take the middle of the remaining half, and so on. In a book with 1,000 pages, you need about ten steps.

Same book, same question, but a much better way. That's what DSA is about.

Companies ask about it because it shows how you think. And with a lot of data, the difference can be seconds or days.
--- understand
**How does the time grow?** We describe it with **Big O**. Not the seconds, but what happens as the data grows:

| Name | Meaning | With 1,000,000 items |
|---|---|---|
| O(1) | Always about the same | 1 step |
| O(log n) | Halve it each time | about 20 |
| O(n) | Look at each one | 1,000,000 |
| O(n log n) | Good sorting | about 20,000,000 |
| O(n²) | Compare each with each | 1,000,000,000,000 |

**A typical task: which two numbers add up to 9?**

The slow way compares each pair, O(n²). The fast way remembers what it has seen, O(n):

```python
def two_sum(numbers, target):
    seen = {}
    for i, n in enumerate(numbers):
        if target - n in seen:
            return seen[target - n], i
        seen[n] = i
    return None

print(two_sum([2, 7, 11, 15], 9))  # (0, 1)
```

"Can a dictionary help?" is the most useful question in beginner interviews.

**What to learn first:**

1. Lists, dictionaries and sets
2. Two pointers and the sliding window
3. Binary search
4. Stacks and queues
5. Trees and simple graphs

Two tasks a day for a month is better than 60 in one weekend. If you're stuck for 30 minutes, read the solution. Then solve it again from memory the next day.

**How this connects to AI:** searching in a vector database is an algorithm problem. Comparing a question with a billion vectors one by one is too slow, so it uses clever structures that find almost the best matches quickly.
--- deep
**Binary search** needs sorted data:

```python
def binary_search(items, target):
    low, high = 0, len(items) - 1
    while low <= high:
        middle = (low + high) // 2
        if items[middle] == target:
            return middle
        if items[middle] < target:
            low = middle + 1
        else:
            high = middle - 1
    return -1

print(binary_search([1, 4, 7, 9, 15], 9))  # 3
print(binary_search([1, 4, 7, 9, 15], 5))  # -1
```

In daily work, use Python's `bisect` module.

**The k best matches.** Sorting everything costs O(n log n). A heap that keeps only the best k costs O(n log k):

```python
import heapq

scores = {"doc1": 0.31, "doc2": 0.92, "doc3": 0.78, "doc4": 0.15}
print(heapq.nlargest(2, scores, key=scores.get))  # ['doc2', 'doc3']
```

That's exactly the "top k" step in a search with embeddings.

**Sliding window: the best average over k days.** Don't add up every window again. Add the new day and remove the old one:

```python
def best_window(values, k):
    total = sum(values[:k])
    best = total
    for i in range(k, len(values)):
        total += values[i] - values[i - k]
        best = max(best, total)
    return best / k

print(best_window([1, 5, 3, 8, 2], 2))  # 5.5
```

**Breadth-first search** finds the shortest way in a network without weights:

```python
from collections import deque

graph = {"A": ["B", "C"], "B": ["D"], "C": ["D"], "D": []}

def steps(start, goal):
    queue, seen = deque([(start, 0)]), {start}
    while queue:
        node, distance = queue.popleft()
        if node == goal:
            return distance
        for nxt in graph[node]:
            if nxt not in seen:
                seen.add(nxt)
                queue.append((nxt, distance + 1))
    return None

print(steps("A", "D"))  # 2
```

**Memory counts too.** The fast `two_sum` uses O(n) extra memory. Say this without being asked: "I'm trading memory for speed."

**Big O isn't everything.** For 50 items, the simplest way is fine. And NumPy's O(n²) can beat Python's O(n log n) for small sizes, because the work is done in fast compiled code. Measure when it matters.

**How much do you need?** It depends on the company. Some large ones ask hard puzzles, and many smaller ones give a practical task. Ask the recruiter what to expect. It's a normal question.
--- quiz
? Why is binary search so fast on sorted data?
- It uses a faster computer
* It throws away half of the remaining items at each step
- It looks at every item twice
- It guesses
> The data has to be sorted for this to work.
? What does O(n) mean?
- The program has n files
- It's always slow
- It needs n computers
* The work grows in step with the amount of data
> Twice the data means about twice the work.
? You check many times whether a value was seen before. What helps?
- A longer list
- A print statement
* A set or dictionary
- Sorting after each step
> Looking up a key takes about constant time on average.

=== hr-interview-preparation
title: HR Interview Preparation
card: HR Interviews
line: Prepare true stories about how you work.
minutes: 7
tags: interview, career
needs: resume-writing
used: The first call with a recruiter | Questions about a conflict at work | Talking about salary
--- simple
Not all interviews are about code. In an **HR interview**, the company wants to know: How do you work with others? Do you want this job? Can we agree on the conditions?

"Tell me about yourself" is often the first question. Don't start with your childhood. Use three parts:

1. **Now:** "I'm learning AI engineering and have built three small projects."
2. **Before:** "I worked in my family's shop, where I noticed how much time bills take."
3. **Next:** "I'd like to build tools like that in a team, and that's why your advert caught my eye."

That takes about a minute. Practise it until it sounds natural, not learned by heart.
--- understand
**Stories are better than adjectives.** "I'm good at solving problems" proves nothing. Tell a story with **STAR**:

| Letter | Meaning | Example |
|---|---|---|
| S | Situation | Our club website crashed two days before an event |
| T | Task | I had to get the registration working again |
| A | Action | I read the logs, found a full disk and moved the images |
| R | Result | 140 people registered, and I added a warning for low space |

Spend most of the time on **A**. Say "I" for what you did and "we" for what the team did.

**Prepare five true stories.** They fit nearly all questions:

1. a difficult problem you solved
2. a mistake and what you changed afterwards
3. a disagreement with someone
4. something you learned quickly
5. something you're proud of

School, family, volunteering and projects count too.

**"What's your weakness?"** Choose a real one that you're working on: "I used to ask for help too late. Now I set a limit: after 45 minutes, I ask." Answers such as "I work too hard" sound dishonest.

**Ask questions as well:**

- What would a good first three months look like?
- Who'd review my work?
- What's difficult about this job?

**How this connects to AI:** you can practise with a chatbot: "You're a recruiter for a junior AI job. Ask me one question at a time and then give me honest feedback." But your stories must be your own.
--- deep
**Research in 20 minutes:**

1. What does the company sell, and to whom?
2. What's new there this year?
3. Read the advert again and match a story to each requirement.
4. Try the product if you can, and note one thing you like and one question.

**Talking about salary.** Look up typical numbers for the role and city from several sources. Decide on three numbers for yourself: what you hope for, what's fair, and the lowest you'd accept. If you're asked early, you can say: "I'd like to understand the role better first. What range have you planned?"

Look at the whole offer: salary, holidays, learning time, working from home, notice period. Ask for the offer **in writing**. Don't give notice at your old job before you have it. It's normal to ask for a day or two to think.

**Questions that don't belong.** Family plans, religion or health usually have nothing to do with the job. The rules depend on the country. You can answer calmly: "How does that relate to the role?" or "I'm able to do everything in the advert."

**Training bonds and fees.** Some offers ask you to pay a deposit, hand over original certificates or sign that you'll stay for years. Read such papers slowly. Ask a person you trust, or a lawyer, before you sign. A serious company gives you time.

**Online interviews:**

- Test the camera, microphone and internet the day before.
- Put the light in front of you, not behind.
- Close other programs and switch off notifications.
- Have a phone number ready in case the connection fails.

**Secret AI help during an interview** is a bad idea. Pauses and strange wording are noticed, and many companies treat it as cheating. Some allow AI openly in practical tasks. Ask for the rules first.

**Afterwards,** write down the questions you were asked while you still remember them. Send two or three sentences of thanks. If it's a no, ask politely for one piece of advice. A refusal says something about the match on that day, not about your worth.
--- quiz
? What does the A in STAR stand for?
* Action: what you did
- Answer: yes or no
- Age
- Advert
> Spend most of your time here, because it shows how you work.
? Which answer to "What is your weakness?" is best?
- "I have none."
- "I'm a perfectionist."
- "That's private."
* "I asked for help too late, so now I set myself a limit."
> A real weakness with a real step to improve it is believable.
? When should you give notice at your old job?
- After a friendly call
- Before the interview
* After you have the new offer in writing
- When you feel lucky
> A spoken promise can change, so wait for the written offer.

=== mock-interviews
title: Mock Interviews
line: Practise the real situation before it counts.
minutes: 6
tags: interview, career
needs: hr-interview-preparation, python-interview-questions
used: Practising with a friend | Recording yourself on your phone | Getting used to a timer
--- simple
A **mock interview** is a practice interview. Someone asks, you answer, and nothing can go wrong.

Nobody learns to swim from a book. You have to get wet. Reading 100 interview questions is the book. Saying the answers aloud is the water.

Your first one will feel strange. You'll forget things you know. That's good, because it happens in your kitchen and not at the company.

You need:

- a friend, or just your phone to record yourself
- a timer
- five questions

Start today with one question: "Tell me about a project you built." Record two minutes and listen to it.
--- understand
**A 45-minute practice round**

| Time | Part |
|---|---|
| 5 min | "Tell me about yourself" |
| 10 min | Questions about your project |
| 20 min | One coding or SQL task, spoken aloud |
| 5 min | Your questions to them |
| 5 min | Feedback |

**Give marks, so you can see progress.** Use 1 to 4 for each:

| | Round 1 | Round 2 |
|---|---|---|
| Understood the question | 3 | 4 |
| Clear explanation | 2 | 3 |
| Correct solution | 2 | 2 |
| Thought aloud | 1 | 3 |

After each round, choose **one** thing to improve. Not five.

**Useful feedback is specific.** "That was good" doesn't help. Ask your partner: "Where did you get lost? Which sentence was too long?"

**If you get stuck,** practise these sentences:

- "Let me think about that for a moment."
- "I'm not sure, but I'd start with…"
- "Could you give me a small example?"
- "I see a mistake in my solution. I'll correct it."

Short pauses are fine. They feel much longer to you than to the other person.

**Change places.** When you ask the questions yourself, you notice how tiring long answers are, and how pleasant clear ones are.

**How this connects to AI:** a chatbot with a voice mode is a patient partner and is available at midnight. Give it the job advert, and ask for one question at a time. Still practise with people too, because a chatbot won't make you nervous.
--- deep
**A four-week plan**

| Week | Focus | Mock interviews |
|---|---|---|
| 1 | Your stories and project | 1, alone with a recording |
| 2 | Python and SQL, aloud | 2, with a friend |
| 3 | Machine learning and a system design | 2, with different people |
| 4 | Full rounds under real conditions | 2, then rest the day before |

**Real conditions.** Use the same tool as the company, perhaps a plain online editor without suggestions. If they use a whiteboard, use paper. Switch off your coding assistant unless it's allowed in the interview. Wear what you'll wear, and sit where you'll sit.

**What to listen for in the recording:**

- Did you answer the question that was asked?
- How long until the first clear sentence?
- How often did you say "basically" or "you know"?
- Did you explain **why**, not only what?

Aim for one or two minutes for most answers. Then stop and let them ask more.

**A mistake diary** beats more questions. After each round, write:

```
Question: second-highest salary
Problem:  forgot that two people can earn the same
Next time: ask about equal values first
Repeat on: Friday
```

Repeat the weak questions after two days, a week and three weeks.

**Being nervous is normal.** A racing heart doesn't mean that you're unprepared. Breathe out slowly, longer than you breathe in. Write the first sentence of your introduction on a note. After the first minute, it usually gets easier.

**Be careful with AI feedback.** Chatbots tend to be too friendly and can mark a wrong answer as right. Ask for strict marks with reasons. Run the code yourself. Check facts in the documentation.

**Real interviews are practice too.** Each one shows you something a friend can't. Apply before you feel 100% ready, because that feeling rarely comes. If you match most of the important points in an advert, try it.

**After ten refusals,** look for the pattern. No replies at all? Improve the resume. Always out after the coding test? Practise that. Out after the last talk? Work on your stories and questions.
--- quiz
? What is the most important part of practising for interviews?
- Reading as many questions as possible
* Saying the answers aloud
- Learning answers word for word
- Buying new clothes
> Explaining is a different skill from knowing, and it needs its own practice.
? How many things should you try to improve after each round?
- All of them
- Ten
* One
- None
> One clear goal is easy to check in the next round.
? You never get an interview, only silence. What should you improve first?
* Your resume and how well it fits the job
- Your coding speed
- Your handshake
- Your system design
> The place where you drop out shows what to work on.
