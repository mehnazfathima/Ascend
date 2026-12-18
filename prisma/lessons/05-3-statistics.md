=== median
title: Median
line: The value in the middle.
minutes: 5
tags: maths, statistics
needs: stats-essentials
used: A typical salary | A typical house price | How long a page usually takes to load
--- simple
Line your friends up from shortest to tallest. The one in the **middle** has the **median** height.

To find it, sort the numbers and take the middle one:

3, 7, **8**, 12, 40 → the median is 8

If there are two in the middle, take the point between them:

2, 4, 6, 8 → (4 + 6) ÷ 2 = **5**

Why use it? One extreme value can pull the average far away. The median hardly moves.
--- understand
**Average against median.** Five people in a café earn these amounts, in thousands of rupees a month:

20, 25, 30, 35, 40 → average 30, median 30

Now a film star walks in, earning 5,000:

20, 25, 30, 35, 40, 5000 → average **858**, median **32.5**

Nobody in the café earns anything close to 858. The median still describes a normal person there.

```python
import statistics
pay = [20, 25, 30, 35, 40, 5000]
print(round(statistics.mean(pay)))  # 858
print(statistics.median(pay))       # 32.5
```

**Which should I use?**

| Data | Better choice |
|---|---|
| Incomes, house prices, waiting times | Median |
| Heights, marks in a normal class | Either. They'll be close |
| You need a total, such as total cost | Average |

If the average is much higher than the median, a few very large values are pulling it up.

**Sort first!** The middle of an unsorted list means nothing.

**How this connects to AI:** when a column has missing values, people often fill the gaps with the median. One crazy value doesn't spoil it.
--- deep
**Percentiles.** The median is the 50th percentile: half the values are below it. The 95th percentile, or **p95**, is the value that 95% stay under.

```python
import numpy as np
times = np.array([100] * 94 + [3000] * 6)   # milliseconds
print(times.mean(), np.median(times), np.percentile(times, 95))  # 274.0 100.0 3000.0
```

Most users wait 100 ms, but 6 in 100 wait three seconds. The median hides that, and p95 shows it. Teams that run AI services watch p95 and p99 for this reason.

**The IQR** is the distance between the 25th and 75th percentiles, so it covers the middle half. A common rule marks anything more than 1.5 × IQR outside that range as a possible outlier. A box plot draws this. "Possible" is important: an outlier can be a typing mistake or your best customer.

**Link to loss functions.** If you must describe a list with a single number:

- the **mean** makes the sum of **squared** errors smallest
- the **median** makes the sum of **absolute** errors smallest

So a model trained with mean squared error aims for the average, and one trained with mean absolute error aims for the median. If your data has wild values, the second is often steadier.

**Medians can't be combined.** From the medians of ten cities, you can't work out the median of the country. For averages, you can, if you know how many there are in each. For that reason, monitoring systems store histograms and not just medians.

**Cost.** An average needs one pass and two numbers in memory. An exact median needs sorting or a smart selection method, and it's hard to do over a stream of data. Large systems use approximations such as t-digest.
--- quiz
? What is the median of 9, 1, 5?
- 9
- 1
* 5
- 15
> Sorted, it's 1, 5, 9, and the middle one is 5.
? One person in a group is extremely rich. Which number describes a typical person better?
* The median
- The average
- The total
- The maximum
> The very large income pulls the average up, but hardly moves the median.
? What is the median of 2, 4, 6, 8?
- 4
- 6
- 20
* 5
> With an even count, take the point halfway between the two middle values.

=== mode
title: Mode
line: The value that appears most often.
minutes: 4
tags: maths, statistics
needs: median
used: The most popular shoe size | The most common answer in a survey | The most frequent word in a text
--- simple
The **mode** is the value you see most often.

Shoe sizes in a class: 5, 6, 6, **7, 7, 7**, 8 → the mode is **7**.

A shop owner loves the mode. An average size of 6.57 is useless, since nobody makes that shoe. "Most people wear a 7" tells them what to order.

It also works for things that aren't numbers: the most popular colour, the most common name or the favourite fruit.
--- understand
**Three ways to say "typical":**

| | Meaning | Good for |
|---|---|---|
| Mean | Add and divide | Numbers without extremes |
| Median | The middle | Numbers with extremes |
| Mode | The most frequent | Categories, sizes |

**In Python:**

```python
import statistics
from collections import Counter

print(statistics.mode([5, 6, 6, 7, 7, 7, 8]))        # 7
print(statistics.mode(["tea", "coffee", "tea"]))     # tea
print(Counter("banana").most_common(2))              # [('a', 3), ('n', 2)]
```

**There can be more than one.** In 1, 1, 2, 2, 3, both 1 and 2 are modes:

```python
print(statistics.multimode([1, 1, 2, 2, 3]))  # [1, 2]
```

**Two peaks are a clue.** Suppose the visitors of a restaurant are mostly around 8 years old or around 38. The average is 23, but hardly anyone is that age. Two peaks often mean that two groups are mixed, here children and their parents.

**For exact decimals, the mode is little help.** Heights such as 152.31 and 152.47 hardly ever repeat. Put them into groups first, for example by 5 cm.

**How this connects to AI:** when several models vote, the most common answer wins. A **random forest** does something like this with hundreds of decision trees.
--- deep
*The Python examples on this tab continue from the Understand tab, so run those lines first.*

**The simplest baseline.** Before you build a classifier, see how good it is to always guess the most common class:

```python
labels = ["ok"] * 90 + ["broken"] * 10
guess = statistics.mode(labels)
accuracy = sum(l == guess for l in labels) / len(labels)
print(guess, accuracy)  # ok 0.9
```

If your clever model reaches 91%, it has learned almost nothing. scikit-learn has `DummyClassifier` for this comparison.

**Filling gaps.** For categories, people often fill missing values with the mode. It's quick but makes the common group look even larger. A separate category called "unknown" is often more honest, and the fact that it's missing may itself be useful.

**Ties.** `statistics.mode` returns the first one it meets, so the result can depend on the order of the data. pandas returns all of them, and in sorted order. If you take `df["x"].mode()[0]`, you've made a hidden choice.

**Mode and language models.** Always taking the most likely next word is called **greedy decoding**. It sounds like the best plan, but longer texts can become dull and repeat themselves. Choosing with a bit of chance, through temperature, gives more natural writing. For facts and code, a low temperature is usually better.

**Self-consistency** uses the mode in a clever way. Ask a model the same maths question several times, with some randomness, and take the most common final answer. It's often more reliable than a single try, but it costs several times as much.

**Mode collapse** is a failure in image generators known as GANs: the model finds one kind of picture that works and produces it again and again, instead of the full variety.
--- quiz
? What is the mode of 2, 3, 3, 5, 9?
* 3
- 5
- 9
- 4.4
> It appears twice, more often than any other.
? Which one can you use for favourite colours?
- Mean
- Median
* Mode
- None of these
> You can't add or sort colours in a useful way, but you can count them.
? Your data has two clear peaks. What might that mean?
- The computer is broken
* Two different groups are mixed together
- There are no data
- The average is wrong by law
> Look at the groups separately to understand them.

=== standard-deviation
title: Standard Deviation
line: How spread out the numbers are.
minutes: 7
tags: maths, statistics
needs: median
used: Is a player steady or unpredictable? | How reliable is a bus? | Preparing data for a model
--- simple
Two batters both average 50 runs:

- Asha: 48, 50, 52
- Ravi: 0, 50, 100

The average is the same, but they're very different players. Asha is steady. With Ravi, anything can happen.

**Standard deviation** is a number for this difference. It tells you how far the values usually are from the average.

- Small: the numbers are close together.
- Large: they're spread out.

Here, Asha's is about 2, and Ravi's is about 50.
--- understand
**How to work it out,** for 2, 4, 6:

1. The average is 4.
2. The distance of each from it: -2, 0, 2.
3. Square them: 4, 0, 4.
4. The average of these: 8 ÷ 3 ≈ 2.67. This is the **variance**.
5. The square root: √2.67 ≈ **1.63**.

Why square? Otherwise, -2 and 2 would cancel out. Why take the root at the end? To get back to the original unit, such as runs or centimetres.

```python
import statistics
print(round(statistics.pstdev([2, 4, 6]), 2))  # 1.63
print(round(statistics.stdev([2, 4, 6]), 2))   # 2.0
```

**Why two versions?** `pstdev` is for when you have **all** the data. `stdev` divides by one less (2 instead of 3) and is for a **sample**, because a small sample usually looks less spread out than the whole. With many values, the two are almost the same.

**The bell curve.** Many natural things, such as heights, follow a bell shape. Then:

| Within | Share of values |
|---|---|
| 1 standard deviation | About 68% |
| 2 | About 95% |
| 3 | About 99.7% |

**How this connects to AI:** before training, numbers are often changed to "how many standard deviations from the average?". Then age (0 to 100) and income (0 to 1,000,000) are on the same scale.
--- deep
**Standardising, or z-scores:**

```python
import numpy as np
ages = np.array([20.0, 30.0, 40.0])
z = (ages - ages.mean()) / ages.std()
print(z.round(2))  # [-1.22  0.    1.22]
```

The result has an average of 0 and a standard deviation of 1. **Use the average and deviation from the training data** for the test data too. If you calculate them over everything, information leaks from the test set.

**A trap between libraries:** `np.std` divides by n, while pandas' `.std()` divides by n - 1. The same column gives two answers. In NumPy, `ddof=1` switches.

```python
x = np.array([2, 4, 6])
print(round(float(np.std(x)), 2), round(float(np.std(x, ddof=1)), 2))  # 1.63 2.0
```

**The standard error** is something else. It says how sure you are about the **average**: the deviation divided by √n. Four times as much data halves it. Always write which of the two your chart's error bars show.

**Repeat your experiments.** Training with five different seeds might give 81%, 84%, 82%, 85% and 83%. Write 83% ± 1.6, not "85%". If two models are closer than this natural spread, the winner may be luck.

**The 68-95-99.7 rule needs a bell shape.** Incomes, city sizes and stock market moves have "heavy tails", where extreme values are far more common. Treating them as a bell curve makes disasters look impossible. For any shape at all, Chebyshev's inequality promises only that at least 75% lie within 2 deviations.

**Sensitive to outliers.** Distances are squared, so one wrong value of 9,999 can dominate everything. The IQR is sturdier.

**Inside networks,** batch normalisation and layer normalisation keep the average and spread of the signals under control from layer to layer, which makes training more stable.
--- quiz
? What does a small standard deviation mean?
- The average is small
* The values are close to each other
- There are few values
- The values are wrong
> It measures the spread, not the size of the numbers.
? Which list has the largest standard deviation?
- 5, 5, 5
- 4, 5, 6
* 0, 5, 10
- 100, 100, 101
> Its values are the farthest from their average.
? Heights follow a bell curve. About how many people are within 2 standard deviations of the average?
* 95%
- 50%
- 68%
- 100%
> It's about 68% within one and 99.7% within three.
