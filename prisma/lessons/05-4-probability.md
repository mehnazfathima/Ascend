=== conditional-probability
title: Conditional Probability
line: How a chance changes once you know something.
minutes: 6
tags: maths, probability
needs: probability-basics
used: Will it rain, now that it's cloudy? | Is it spam, given that it says "free"? | Predicting the next word
--- simple
How likely is rain today? Perhaps 20%.

Now look out of the window. The sky is dark. How likely is it now? Much more, perhaps 70%.

Nothing about the weather changed. **What you know** changed.

**Conditional probability** is the chance of something, **given that** you know something else. We write:

P(rain | dark sky) = 0.7

Read the line `|` as "given". So: "the probability of rain, given a dark sky".
--- understand
**Count within the smaller group.** Here are 100 emails:

| | Says "free" | Doesn't | Total |
|---|---|---|---|
| Spam | 30 | 10 | 40 |
| Not spam | 5 | 55 | 60 |
| **Total** | **35** | **65** | **100** |

- P(spam) = 40 / 100 = **40%**
- P(spam | "free") = 30 / 35 ≈ **86%**

Once you know that the email says "free", only those 35 emails matter. Of them, 30 are spam.

```python
spam_free, normal_free = 30, 5
print(round(spam_free / (spam_free + normal_free), 2))  # 0.86
```

**The direction matters a lot!** P("free" | spam) = 30 / 40 = **75%**. That isn't 86%. The first question looks at the emails with "free", and the second looks at the spam.

Another example: nearly all professional basketball players are tall. But very few tall people are professional basketball players.

**Independent** events don't affect each other. If a coin lands on heads five times, the sixth toss is still 50%. The coin has no memory.

**How this connects to AI:** a language model answers one conditional question again and again: "Given all these words, how likely is each possible next word?"
--- deep
**The formula:** P(A | B) = P(A and B) / P(B)

For the emails: P(spam and "free") = 0.30, P("free") = 0.35, and 0.30 / 0.35 ≈ 0.86.

Turn it around to get the **chain rule**: P(A and B) = P(B) × P(A | B). For a whole sentence:

P(the cat sat) = P(the) × P(cat | the) × P(sat | the cat)

That's how a language model gives a probability to a text.

**A tiny language model:**

```python
from collections import Counter, defaultdict

text = "the cat sat on the mat the cat ran".split()
following = defaultdict(Counter)
for a, b in zip(text, text[1:]):
    following[a][b] += 1

counts = following["the"]
total = sum(counts.values())
print({w: round(c / total, 2) for w, c in counts.items()})  # {'cat': 0.67, 'mat': 0.33}
```

It looks only one word back. Modern models look at thousands, and instead of counting, they've learned patterns, so they can deal with sentences nobody has written before.

**Mixing up the direction does harm.** In court, "the chance of this match if the person is innocent is 1 in a million" isn't the same as "the chance that the person is innocent is 1 in a million". In a country with many millions of people, several would match by accident. This is the **prosecutor's fallacy**.

**Conditional isn't causal.** P(drowning | many ice creams sold) is higher, but ice cream doesn't cause drowning. Hot days cause both. A model trained on such data predicts well until you **act** on it. Banning ice cream would save nobody.

**Who's in the condition?** P(likes the app | answered the survey) may be high simply because unhappy people left long ago. That's **selection bias**, and it hides in very many datasets.
--- quiz
? How do you read P(A | B)?
- A divided by B
- A and B
* The probability of A, given B
- A or B
> You already know that B is true.
? Of 35 emails with the word "free", 30 are spam. What is P(spam | free)?
- 30%
- 35%
* About 86%
- 100%
> Look only at the 35 emails: 30 divided by 35.
? A fair coin shows heads five times in a row. What is the chance of heads next?
* 50%
- Less than 50%, because tails is due
- 0%
- 100%
> The tosses are independent, and the coin has no memory.

=== bayes-theorem
title: Bayes' Theorem
line: How to change your mind by the right amount.
minutes: 8
tags: maths, probability
needs: conditional-probability
used: What a positive medical test really means | Filtering spam | Deciding whether an alarm is real
--- simple
A test for a rare illness is right 99% of the time. Your result is positive. Are you 99% likely to be ill?

Surprisingly, **no**.

Picture 10,000 people. Only 1 in 1,000 has the illness, so **10** are ill and 9,990 are healthy.

- Of the 10 ill people, about **10** test positive.
- Of the 9,990 healthy ones, 1% get a wrong result. That's about **100**.

So around 110 people test positive, and only 10 of them are ill. That's about **9%**.

**Bayes' theorem** is the rule behind this. It says: don't look only at the test. Also think about how common the thing was **to begin with**.
--- understand
**The formula:**

P(ill | positive) = P(positive | ill) × P(ill) ÷ P(positive)

| Part | Name | In the example |
|---|---|---|
| P(ill) | **Prior**: what you believed before | 0.001 |
| P(positive \| ill) | **Likelihood**: how well the evidence fits | 0.99 |
| P(positive) | How common the evidence is overall | about 0.011 |
| P(ill \| positive) | **Posterior**: your new belief | about 0.09 |

```python
prior = 0.001
true_positive = 0.99
false_positive = 0.01

evidence = true_positive * prior + false_positive * (1 - prior)
posterior = true_positive * prior / evidence
print(round(posterior, 3))  # 0.09
```

**Test again.** If a second, independent test is positive as well, your new prior is 9%:

```python
prior = posterior
evidence = true_positive * prior + false_positive * (1 - prior)
print(round(true_positive * prior / evidence, 2))  # 0.91
```

Now it's 91%. That's why doctors repeat tests.

**The message:** rare things stay fairly unlikely, even after good evidence. "When you hear hooves, think of horses, not zebras."

**If you have a real test result, talk to a doctor.** People usually get tested because of symptoms, and then the starting chance is much higher than 1 in 1,000.

**How this connects to AI:** the first good spam filters worked this way. Each word changed the chance a little: "free" pushed it up, and "meeting" pushed it down.
--- deep
**Odds make it easy to do in your head.** New odds = old odds × how much better the evidence fits:

- Prior odds: 1 to 999.
- The factor: 0.99 / 0.01 = 99.
- New odds: 99 to 999, or about 1 to 10.

**Naive Bayes** combines many words and assumes that they're independent. That's "naive", since "credit" and "card" clearly belong together. It works surprisingly well anyway:

```python
import math

# P(word | spam), P(word | normal)
words = {"free": (0.30, 0.02), "meeting": (0.01, 0.15), "win": (0.20, 0.01)}

def spam_chance(text, prior=0.4):
    score = math.log(prior / (1 - prior))
    for w in text.split():
        if w in words:
            s, n = words[w]
            score += math.log(s / n)
    return round(1 / (1 + math.exp(-score)), 3)

print(spam_chance("win a free phone"))  # 0.995
print(spam_chance("meeting at ten"))    # 0.043
```

It adds logs instead of multiplying tiny numbers. A word that never appeared in spam would give a zero and destroy everything, so real filters add 1 to each count. That's **Laplace smoothing**.

**The same problem in AI products.** A fraud detector catches 99% of frauds and gives a false alarm in 1% of normal payments. If 1 payment in 1,000 is fraud, more than nine out of ten alarms are wrong. For rare events, look at **precision** and not at accuracy. The same warning applies to tools that claim to detect AI-written text: accusing a student because of one score is unfair.

**When the world changes, so does the prior.** A model trained on half spam and half normal mail expects 50%. If only 5% of real mail is spam, its probabilities are too high and need correcting.

**Where does a prior come from?** From data, or from careful judgement. Two people with different priors can look at the same evidence and disagree at first. With enough evidence, they move closer. But if your prior is exactly 0 or 1, no evidence can ever change your mind.
--- quiz
? Why can a positive result from a good test still be probably wrong?
- The test is always broken
* The illness is so rare that false alarms outnumber real cases
- Doctors make mistakes
- 99% is a small number
> Among many healthy people, even a 1% error gives a lot of false alarms.
? What is the "prior"?
* What you believed before seeing the evidence
- The final answer
- The first test result
- The error rate
> Bayes' theorem combines it with the evidence to get the posterior.
? A second independent test is also positive. What happens to the chance of being ill?
- It stays the same
- It falls
- It becomes exactly 100%
* It rises a lot
> The result of the first test becomes the new starting point.
