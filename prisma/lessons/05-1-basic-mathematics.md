=== arithmetic-for-ai
title: Arithmetic
line: The four simple operations that all of AI is built from.
minutes: 5
tags: maths
used: Splitting a bill | Working out an average | What a neuron does inside a model
--- simple
**Arithmetic** is adding, subtracting, multiplying and dividing. You know it from school.

Here's the surprise: the biggest AI models in the world do mostly this. They don't use secret magic. They multiply and add, billions of times a second.

Imagine scoring a film. The story is worth 3 points out of 5 to you, and the music is worth 2. You multiply each by how much you care, and add them up. A model makes decisions in much the same way.
--- understand
**The most important pattern in AI: multiply, then add.**

You want to guess whether a friend will like a film:

| What | Score | How important | Score × importance |
|---|---|---|---|
| Story | 4 | 3 | 12 |
| Music | 5 | 1 | 5 |
| Length | 2 | -1 | -2 |
| **Total** | | | **15** |

```python
scores = [4, 5, 2]
importance = [3, 1, -1]
total = sum(s * i for s, i in zip(scores, importance))
print(total)  # 15
```

The importance numbers are called **weights**. Training a model means finding good weights.

**Order matters:** brackets first, then multiply and divide, then add and subtract. `2 + 3 * 4` is 14.

**Negative numbers** push the total down. Here, a long film is a minus point.

**Averages** are arithmetic too: add everything, then divide by how many there are.

**How this connects to AI:** this multiply-and-add is called a **weighted sum**. One artificial neuron does exactly this, then passes the answer on.
--- deep
**Counting the work.** A layer with 1,000 inputs and 1,000 outputs needs 1,000 × 1,000 = one million multiplications, and about as many additions. People measure this in **FLOPs**, floating-point operations. Large models need trillions of them for each answer. GPUs were made for exactly this: many simple sums at once.

**Computers round.** Numbers are stored with limited digits:

```python
print(0.1 + 0.2 == 0.3)        # False
print(1e16 + 1 - 1e16)         # 0.0
```

In the second line, the 1 is lost, because it's too small next to a huge number. The order of adding can change the result slightly. That's one reason why two runs on a GPU may not agree in the last digits.

**Smaller numbers, faster models:**

| Format | Bits | Used for |
|---|---|---|
| float32 | 32 | The traditional choice |
| bfloat16 / float16 | 16 | Most training today |
| int8, int4 | 8 or 4 | Running models on small computers |

Storing weights with fewer bits is called **quantisation**. A model with 7 billion weights takes 28 GB at 32 bits and only about 3.5 GB at 4 bits. It loses a little quality.

**Dividing by zero** gives `nan` or `inf` in number libraries instead of an error, and then spreads through all later results. So formulas in AI code often add a tiny number to the bottom: `x / (total + 1e-8)`.

**Guess before you calculate.** If you expect about 50 and get 5,000, something is wrong. This habit finds more bugs than any tool.
--- quiz
? What do large AI models mostly do inside?
- Look up answers on the internet
* Multiply and add numbers
- Draw pictures
- Ask people
> Simple operations, repeated an enormous number of times.
? The scores are 2 and 3, and the weights are 10 and 1. What is the weighted sum?
- 5
- 16
* 23
- 60
> 2 × 10 is 20, and 3 × 1 is 3. Together that's 23.
? What does a negative weight do?
* It pushes the total down
- It causes an error
- It does nothing
- It doubles the total
> The larger that input is, the lower the total becomes.

=== percentages
title: Percentages
line: A fair way to compare parts of different wholes.
minutes: 5
tags: maths
needs: arithmetic-for-ai
used: 20% off in a sale | 85% in an exam | A model that's right 92% of the time
--- simple
**Percent** means "out of 100". 25% is 25 out of 100, or a quarter.

Why is it useful? Suppose you got 18 out of 20 in maths and 40 out of 50 in science. Which is better? As percentages:

- Maths: 18 ÷ 20 × 100 = **90%**
- Science: 40 ÷ 50 × 100 = **80%**

Now it's easy to compare.

To find a percentage of something, turn it into a decimal. 20% of ₹500 is 0.20 × 500 = **₹100**.
--- understand
**Three questions, three sums:**

| Question | Sum | Answer |
|---|---|---|
| What is 18% of 1,000? | 0.18 × 1000 | 180 |
| 45 is what percent of 60? | 45 ÷ 60 × 100 | 75% |
| From 80 to 100, what's the rise? | (100 − 80) ÷ 80 × 100 | 25% |

For a change, always divide by the **old** value.

**Quick ways:**

- Add 18% tax: multiply by 1.18.
- Take 20% off: multiply by 0.80.

```python
price = 500
print(round(price * 1.18, 2))  # 590.0
print(round(price * 0.80, 2))  # 400.0
```

**Up 50%, then down 50% isn't the same as before.** ₹100 becomes ₹150, and half of that is ₹75.

**Percent or percentage points?** If a model goes from 80% to 90% correct, that's **10 percentage points**. As a share of the old value, it's a rise of 12.5%. News stories often mix these up.

**How this connects to AI:** accuracy is a percentage. But be careful. If 99% of emails are normal, a "model" that always says "normal" is 99% accurate and catches nothing.
--- deep
**Think about errors, not only accuracy.** Going from 98% to 99% sounds tiny. But the mistakes fall from 2% to 1%, so there are **half as many**. With a million predictions a day, that's 10,000 fewer mistakes.

**Small groups mislead.** "100% of customers loved it" may mean three people. Always ask: percent of what, and how many? With 10 tests, one extra correct answer changes the result by 10 points.

```python
def margin(p, n):
    """Rough 95% margin of error for a share p from n examples."""
    return 1.96 * (p * (1 - p) / n) ** 0.5

print(round(margin(0.9, 100) * 100, 1))    # 5.9
print(round(margin(0.9, 10000) * 100, 1))  # 0.6
```

A model with 90% on 100 test examples could really be anywhere from about 84% to 96%. If another model gets 92% on the same 100, you can't say that it's better.

**The base rate.** A test for a rare illness is 95% accurate, and only 1 in 1,000 people have it. Most positive results will still be false. The lesson on Bayes' theorem shows why.

**Relative numbers sound bigger.** "Doubles the risk" can mean from 1 in a million to 2 in a million. An honest report gives both: the relative change **and** the real numbers.

**Averaging percentages** works only when the groups are equally large. 90% of 10 and 50% of 100 isn't 70% overall. It's 59 out of 110, or about 54%.

**In code,** store shares as decimals from 0 to 1, and multiply by 100 only when you show them. Mixing 0.85 and 85 in one dataset is a classic bug.
--- quiz
? What is 25% of 200?
- 25
* 50
- 75
- 225
> 0.25 × 200 = 50, which is a quarter.
? A price rises from ₹50 to ₹60. What is the rise in percent?
- 10%
- 60%
* 20%
- 16%
> The change is 10, and 10 ÷ 50 is 0.20.
? Only 1 in 100 emails is spam. A filter says "not spam" every time. What is its accuracy?
- 1%
- 50%
- 0%
* 99%
> It sounds great, but the filter never catches any spam. One number isn't enough.

=== exponents
title: Exponents
line: Multiplying a number by itself, again and again.
minutes: 6
tags: maths
needs: arithmetic-for-ai
used: How fast a video spreads | Money growing in a bank | Computer memory sizes
--- simple
An **exponent** says how many times to multiply a number by itself:

2³ = 2 × 2 × 2 = **8**

The small number is the exponent. We say "2 to the power of 3".

Exponents grow surprisingly fast. Tell a secret to 2 friends. Each tells 2 more, and so on. After 10 rounds, 2¹⁰ = **1,024** people hear it in that round alone. After 20 rounds, it's over a million.

In Python, use two stars: `2 ** 10`.
--- understand
**Rules worth knowing:**

| Rule | Example |
|---|---|
| Anything (except 0) to the power 0 is 1 | 5⁰ = 1 |
| A negative exponent means "one divided by" | 2⁻³ = 1/8 |
| The exponent ½ is the square root | 9^½ = 3 |
| When you multiply, add the exponents | 2³ × 2⁴ = 2⁷ |

```python
print(2 ** 10)    # 1024
print(2 ** -3)    # 0.125
print(9 ** 0.5)   # 3.0
```

**Very big and very small numbers** are easier with powers of 10:

| Number | Short | In Python |
|---|---|---|
| 3,000,000 | 3 × 10⁶ | `3e6` |
| 0.001 | 10⁻³ | `1e-3` |

**Straight growth or exponential growth?** Add ₹100 a day, and after 30 days you have ₹3,000. Start with ₹1 and double it every day, and after 30 days it's over ₹100 crore.

```python
print(2 ** 30)  # 1073741824
```

People are bad at feeling this. At first, doubling looks slow. Then it explodes.

**How this connects to AI:** you'll see `1e-3` or `3e-4` as a learning rate all the time. They mean 0.001 and 0.0003.
--- deep
**The number e.** In nature and in AI, one base appears everywhere: e ≈ 2.718. The function eˣ is special, because its slope at any point equals its own value. That makes the calculus simple.

**Softmax** turns any scores into probabilities with the help of eˣ:

```python
import math

def softmax(scores):
    top = max(scores)
    powers = [math.exp(s - top) for s in scores]
    total = sum(powers)
    return [round(p / total, 3) for p in powers]

print(softmax([2.0, 1.0, 0.1]))  # [0.659, 0.242, 0.099]
```

All results are positive and add up to 1. Larger scores win clearly, because the exponent makes differences bigger. It's the final step when a language model chooses the next word. Subtracting the largest score first avoids enormous numbers, since `math.exp(1000)` is an overflow error.

**Temperature** divides the scores before softmax. With a low temperature, the differences grow, and the model nearly always takes the top word. With a high one, the choices become more even and more surprising.

**Vanishing and exploding.** In a deep network, values are multiplied again and again:

```python
print(round(0.9 ** 100, 6))  # 2.7e-05
print(round(1.1 ** 100))     # 13781
```

A factor only slightly below 1 disappears after 100 steps, and one slightly above explodes. Careful starting weights, normalisation and skip connections were invented to deal with this.

**The curse of dimensions.** If you split each feature into 10 parts, 2 features give 100 boxes and 10 features give 10 billion. No dataset can fill them all. Extra features need far more data.

**Nothing grows exponentially for ever.** Real growth slows when it runs out of people, money or energy, and the curve turns into an S shape.
--- quiz
? What is 3 to the power of 4?
- 12
- 7
- 64
* 81
> 3 × 3 × 3 × 3 = 81.
? What does 1e-3 mean?
- 1,000
* 0.001
- -3
- 0.3
> It's 1 divided by 10 three times.
? A number doubles every day. What is true?
* It looks slow at first and then gets huge
- It grows by the same amount each day
- It stops after 10 days
- It becomes smaller
> Each step adds more than all the steps before it.

=== logarithms
title: Logarithms
line: The question that undoes an exponent.
minutes: 6
tags: maths
needs: exponents
used: The strength of an earthquake | How loud a sound is | Measuring how wrong a model is
--- simple
An exponent asks: "What is 2 × 2 × 2?" The answer is 8.

A **logarithm** asks the opposite: "How many 2s do I multiply to get 8?" The answer is **3**.

We write log₂(8) = 3.

Try another: how many 10s make 1,000? 10 × 10 × 10, so log₁₀(1000) = **3**.

A quick trick for base 10: count the zeros. 1,000,000 has six, so its logarithm is 6.

Logarithms turn enormous numbers into small ones that are easy to handle.
--- understand
**Three common bases:**

| Name | Base | In Python |
|---|---|---|
| log₂ | 2 | `math.log2(8)` |
| log₁₀ | 10 | `math.log10(1000)` |
| ln, the natural log | e ≈ 2.718 | `math.log(x)` |

```python
import math
print(math.log2(8))      # 3.0
print(math.log10(1000))  # 3.0
print(math.log(1))       # 0.0
```

Watch out: `math.log` is the **natural** log, not base 10.

**A scale for big differences.** Each step on the earthquake scale means ten times more shaking. So an earthquake of 7 shakes the ground ten times as much as a 6.

**Logs turn multiplying into adding:**

log(a × b) = log(a) + log(b)

Before calculators, people used tables of logarithms to multiply large numbers this way.

**Limits:** you can't take the log of 0 or of a negative number. `math.log(0)` gives an error.

**Between 0 and 1, the log is negative.** ln(0.5) is about -0.69.

**How this connects to AI:** finding a word in a sorted list by halving it takes about log₂(n) steps. With a million words, that's only 20.
--- deep
**Why models are trained with logs.** A language model gives a probability to each word. For a sentence of 1,000 words, you'd multiply 1,000 small numbers, and the computer rounds the result to zero:

```python
import math
p = 0.1
print(p ** 400)                    # 0.0
print(round(400 * math.log(p), 1)) # -921.0
```

The sum of the logs keeps the information. That's why code works with **log probabilities**.

**Cross-entropy,** the most common loss for classification, is simply the negative log of the probability given to the right answer:

```python
for p in [0.99, 0.5, 0.01]:
    print(p, round(-math.log(p), 2))
```

| Probability for the right answer | Loss |
|---|---|
| 0.99 | 0.01 |
| 0.50 | 0.69 |
| 0.01 | 4.61 |

Being confidently wrong is punished hard. Exactly 0 would give an infinite loss, so libraries calculate from the raw scores and avoid it.

**Perplexity** is e to the power of the average loss. A language model with a perplexity of 20 is, roughly, as unsure as if it had to choose between 20 equally likely words.

**Information.** With base 2, -log₂(p) is measured in **bits**. A coin toss has 1 bit. A rare event carries more information than a common one.

**Taming skewed data.** Incomes, prices and view counts often have a few giant values. The log pulls them in:

```python
views = [10, 100, 1_000_000]
print([round(math.log10(v)) for v in views])  # [1, 2, 6]
```

If there are zeros, use `math.log1p(x)`, which calculates log(1 + x). Remember to turn predictions back afterwards. Also say clearly when a chart has a log scale, since many readers don't notice.
--- quiz
? What is log₂(16)?
- 8
- 2
* 4
- 32
> 2 × 2 × 2 × 2 = 16, so you need four 2s.
? What does a logarithm undo?
* An exponent
- An addition
- A percentage
- A square
> If 10³ = 1,000, then log₁₀(1,000) = 3.
? A model gives the right answer a probability of 0.01. What happens to the log loss?
- It's close to zero
- It's negative
- It stays the same
* It's large
> Being confident and wrong is punished strongly.
