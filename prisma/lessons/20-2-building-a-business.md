=== ai-entrepreneurship
title: AI Entrepreneurship
line: Find a real problem first, and then ask whether AI can help.
minutes: 8
tags: business
needs: freelancing, llms-prompting
used: A tool that answers a clinic's phone calls | Sorting bills for small shops | Practice questions for students
--- simple
An **entrepreneur** finds a problem that people would pay to have solved, and solves it.

Many beginners start at the wrong end: "I want to build something with AI!" That's like buying a hammer and then walking around looking for a nail.

Start with people. Ask a shopkeeper, a teacher or a nurse: "Which part of your week do you hate?"

Listen for words such as "every day", "by hand", "three hours" and "always goes wrong". That's where good ideas hide.

You may find that a simple spreadsheet solves it. That's fine. Customers pay for the solution, not for the AI.
--- understand
**Is it a good problem?** Give 0, 1 or 2 points for each:

| Question | Points |
|---|---|
| Does it happen every week? | |
| Does it cost time or money now? | |
| Do people already pay for a bad solution? | |
| Can you reach these people? | |
| Can a person notice and correct a mistake? | |

With fewer than 6 points, keep looking.

**Talk before you build.** Speak with ten people. Ask about the past, not about the future:

- Weak: "Would you use an app for this?" Most people politely say yes.
- Better: "When did this last happen? What did you do? What did it cost you?"

**Test it by hand first.** You want to offer an AI that writes product descriptions for shops. For the first three customers, do it yourself with a chatbot and send the results by email. If nobody wants it when you do it by hand, an app won't change that.

**Do the sums early:**

```python
price = 500               # per customer and month
model_cost = 90
hosting_and_fees = 40
support_minutes, hourly = 20, 300
support = support_minutes / 60 * hourly
print(price - model_cost - hosting_and_fees - support)  # 270.0
```

₹270 are left from ₹500, before your own work on the product and before tax. All online software has running costs, but a call to an AI model usually adds much more to **each use**.

**How this connects to AI:** AI has made building quicker. So building is no longer the hard part. Choosing the right problem, winning trust and keeping customers are.
--- deep
**"What if a big company offers the same?"** Anyone can call the same model, so the model isn't your advantage. Possible ones are:

| Advantage | Example |
|---|---|
| You know the field | Ten years in a pharmacy |
| You're part of the daily work | Connected to the shop's billing program |
| Your own test data | 2,000 checked examples from real cases |
| Trust and closeness | You speak the language and visit on Monday |

A button that only passes text to a chatbot is easy to copy.

**Choose a problem that forgives mistakes.**

| | Easy to check | Hard to check |
|---|---|---|
| **Small damage** | Best start: drafts, sorting | Be open about the limits |
| **Large damage** | A person confirms each case | Not for a first product |

Medical, legal and financial advice belong in the last row. There you need experts and must follow special rules.

**Ways to charge**

| Model | Good | Risk |
|---|---|---|
| Monthly price | Easy to understand | One heavy user can cost more than they pay |
| By use | Costs and income fit together | Customers fear the bill |
| By result | Very attractive | You must define and prove the result |

A monthly price with a fair limit is a simple start.

**The first customers** rarely come from adverts. They come from your own circle: 50 personal messages, one trade group, a talk at a local meeting. Offer a small paid trial. Money is a much stronger signal than praise.

**Numbers to watch:**

```python
start, left = 40, 6
churn = left / start
print(f"{churn:.0%}")                    # 15%
print(round(1 / churn, 1), "months")     # 6.7 months
```

If 15% leave each month, a customer stays for less than seven months on average. Find out why before you look for new ones. Water poured into a bucket with a hole doesn't help.

**Responsible from day one:**

- Collect only the data you need, and say what you do with it.
- Check what the AI provider does with your customers' data.
- Say clearly when people are talking to a machine.
- Don't promise what you haven't measured.
- Ask a professional about registration, tax and contracts in your country.

**Don't bet the house on it.** Begin beside your job or studies. Decide beforehand how much time and money you'll risk, and when you'll stop. Most new products fail, and ending one at the right time is a skill, not a shame.
--- quiz
? What should come first?
* A real problem that people have
- A modern AI model
- A company logo
- An office
> Customers pay for solutions, whatever technology is inside.
? Which question gives you the most honest answer?
- "Do you like my idea?"
- "Would you buy this one day?"
* "When did this last happen, and what did you do?"
- "Isn't AI great?"
> People are polite about the future but can describe the past exactly.
? Why can AI software cost more to run than ordinary software?
- It needs more logos
- It only works at night
- It has to be printed
* Each call to a model usually adds a noticeable cost
> So calculate the cost per customer before you set a price.

=== building-ai-startups
title: Building AI Startups
line: From a first small version to a company that can grow.
minutes: 8
tags: business
needs: ai-entrepreneurship, model-monitoring
used: Launching a first version in a few weeks | Presenting an idea to an investor | Sharing work between founders
--- simple
A **startup** is a young company that's still searching for a way to grow.

You want to open a big restaurant. Would you rent a hall with 200 seats at once? Better to sell your best dish at a market stall first. If people queue up, you learn what they like. If nobody comes, you've lost a weekend, not your savings.

The market stall is called an **MVP**, a minimum viable product. It's the smallest version that really helps someone.

Then you repeat three steps:

1. **Build** something small.
2. **Measure** what people do with it.
3. **Learn** and change it.
--- understand
**A plan for the first eight weeks**

| Week | Goal |
|---|---|
| 1–2 | Talk with ten people about the problem |
| 3 | Solve it by hand for two of them |
| 4–5 | Build the smallest useful version |
| 6 | Five people use it in real life |
| 7 | Repair what stops them |
| 8 | Ask for money, and decide whether to continue |

**What belongs in the MVP?** For a tool that reads bills:

- Yes: upload a bill, see the result, correct mistakes, download the table
- Not yet: a logo contest, dark mode, ten languages, an app for every phone

"Correct mistakes" must be in. Every AI product needs a way to deal with wrong answers.

**Do people really need it?** Praise doesn't count. These do:

- They come back without a reminder.
- They complain when it's down.
- They pay, and tell others.

This is called **product-market fit**.

**A founding team needs three abilities:** build it, sell it and understand the customers' work. One person can start alone, but nobody has every strength. Talk about money, time and shares **before** the first success or the first fight, and write it down.

**How this connects to AI:** the demo of an AI product is often finished in a weekend. Getting from "works in the demo" to "works on Monday morning with a blurred photo" takes most of the time. Plan for it.
--- deep
**Quality is your product.** Build the test before the features:

1. Collect 100 real examples with the right answers.
2. Measure each change with them.
3. Add each error that a customer reports.

After a year, this collection is worth more than your code. It also lets you change to a newer or cheaper model within a day.

**Let uncertain cases go to a person:**

```python
results = [("bill1", 0.98), ("bill2", 0.71), ("bill3", 0.95), ("bill4", 0.55)]
limit = 0.9
automatic = [name for name, sure in results if sure >= limit]
to_check = [name for name, sure in results if sure < limit]
print(automatic)  # ['bill1', 'bill3']
print(to_check)   # ['bill2', 'bill4']
```

Check first that the confidence values mean something. A language model that says "I'm 98% sure" may simply be wrong. Compare the values with real results.

**How long does the money last?** This is your **runway**:

```python
cash, spending, income = 900_000, 150_000, 30_000
print(cash / (spending - income))  # 7.5
```

Seven and a half months. Looking for money often takes several months, so begin early.

**Where can money come from?**

| Source | You keep control? | Note |
|---|---|---|
| Customers | Yes | The best proof, but slower |
| Savings | Yes | Only what you can afford to lose |
| Grants and competitions | Mostly | Takes time, has conditions |
| Investors | Partly | They expect fast growth |

Many good companies never take an investor. If you plan a steady business with 200 customers, you may not need one.

**Ten slides for an investor:** problem, solution, demo, customers, market, competition, how you earn, numbers so far, team, what you need. Show real use. "12 shops use it weekly, and 9 pay" beats any big forecast.

**Dependence.** Your model provider can raise prices, change the model or offer your function itself. Keep the model replaceable, keep your own test data and save old prompt versions.

**Trust is hard to win back.** Before you take company customers, be ready to answer:

- Where's our data stored, and who sees it?
- Is it used for training?
- What happens if you're offline?
- How do we get our data out?

Rules such as India's data protection law, the GDPR and the EU AI Act can apply to small companies as well. Get professional advice for contracts, shares and data protection.

**Look after yourself.** Working every night isn't a strategy. Tired people make poor decisions. A company is a long walk, and you need to arrive healthy.
--- quiz
? What is an MVP?
- The most valuable player
* The smallest version that really helps someone
- A perfect final product
- A type of AI model
> You use it to learn from real people before building more.
? Which is the strongest sign that people need your product?
- Friends say it's nice
- The website looks modern
- Many people read about it
* They come back by themselves and pay
> What people do tells you more than what they say.
? An AI product works in the demo. What usually takes the most time after that?
* Making it reliable with messy, real data
- Choosing a name
- Drawing a logo
- Writing a press release
> Real photos, documents and questions are far less tidy than a demo.
