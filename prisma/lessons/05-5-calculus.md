=== maths-functions
title: Functions
card: Functions in Maths
line: A machine that turns one number into another.
minutes: 5
tags: maths, calculus
needs: exponents
used: Taxi fares | Turning Celsius into Fahrenheit | What a model really is
--- simple
In maths, a **function** is like a machine. You put a number in, and one number comes out.

A taxi charges ₹50 to start and ₹20 for each kilometre:

fare = 20 × km + 50

| km in | fare out |
|---|---|
| 0 | 50 |
| 1 | 70 |
| 5 | 150 |

We write f(x) = 20x + 50, and say "f of x". So f(5) = 150.

The same input always gives the same output. That's what makes it a function.
--- understand
**Draw it,** and you see its shape:

| Function | Shape | Everyday example |
|---|---|---|
| f(x) = 20x + 50 | A straight line | Taxi fare |
| f(x) = x² | A bowl | The area of a square, for x above 0 |
| f(x) = 2ˣ | Slow, then very steep | Doubling |

**The slope** of a line says how steep it is. In 20x + 50, the slope is 20: each extra kilometre costs ₹20 more. The 50 is where the line starts.

**In Python,** it looks almost the same:

```python
def fare(km):
    return 20 * km + 50

print(fare(5))  # 150
```

**Functions inside functions.** The output of one can be the input of the next. First the fare, then 5% tax:

```python
def with_tax(amount):
    return round(amount * 1.05, 2)

print(with_tax(fare(5)))  # 157.5
```

**Several inputs** are fine too. The price of a flat depends on its size, its area and its age.

**How this connects to AI:** a model **is** a function. A photo goes in, and "cat" comes out. Nobody can write that function by hand, so we start with a flexible one full of adjustable numbers and let the computer tune them.
--- deep
**Parameters and inputs.** In y = w·x + b, x is the input, and w and b are the parameters. While you **use** a model, w and b are fixed and x changes. While you **train** it, the data is fixed and w and b change. So the loss is a function of the **parameters**, and training looks for its lowest point:

```python
data = [(1, 3), (2, 5), (3, 7)]   # made with y = 2x + 1

def loss(w, b):
    return sum((w * x + b - y) ** 2 for x, y in data) / len(data)

print(loss(2, 1))            # 0.0
print(round(loss(1, 0), 2))  # 9.67
```

**Why bends are needed.** Put straight lines into each other, and the result is still a straight line. Networks therefore use a bent function between layers, such as ReLU, which is max(0, x). With enough of these small bends, a network can come close to any smooth function within a limited range. This is the **universal approximation theorem**. It says that good weights exist. It doesn't say that training will find them, or how much data you'll need.

**Some shapes to recognise:**

| Function | Formula | Output |
|---|---|---|
| Sigmoid | 1 / (1 + e⁻ˣ) | Between 0 and 1 |
| Tanh | tanh(x) | Between -1 and 1 |
| ReLU | max(0, x) | 0 or more |

**Smooth enough.** To learn step by step, we need a slope that tells us where to go. "Number of mistakes" is a bad training function, since a tiny change in a weight usually changes nothing, and the slope is zero. So models train on a smooth stand-in, such as cross-entropy, and we report the accuracy afterwards.

**Outside the known range,** functions do strange things. A curve that fits perfectly from 0 to 10 may be nonsense at 20. Models interpolate far better than they extrapolate.
--- quiz
? f(x) = 3x + 2. What is f(4)?
- 9
- 24
* 14
- 34
> 3 × 4 is 12, plus 2 makes 14.
? What is true of a function?
* The same input always gives the same output
- It always goes up
- It can have no input
- It works only with whole numbers
> That's what makes it predictable.
? Why can you call an AI model a function?
- It's written in Python
- It has a name
- It's always correct
* It takes an input and gives an output
> The numbers inside were tuned by training instead of being chosen by hand.

=== chain-rule
title: Chain Rule
line: How a change passes through several steps.
minutes: 7
tags: maths, calculus
needs: maths-functions, derivatives-and-gradients
used: Gears on a bicycle | Prices that depend on other prices | How neural networks learn
--- simple
Three gears are connected. When the first turns once, the second turns **2** times. When the second turns once, the third turns **3** times.

Turn the first gear once. How often does the third one turn?

2 × 3 = **6** times.

That's the **chain rule**: when steps are linked, you **multiply** their effects.

Another example: one more hour of study gives 5 more marks, and each mark gives ₹10 of pocket money. So one more hour brings 5 × 10 = ₹50.
--- understand
**In the language of calculus.** A derivative says how strongly the output reacts to a small change in the input. If y depends on u, and u depends on x:

change of y by x = (change of y by u) × (change of u by x)

**An example:** y = (3x + 1)²

Split it into two steps:

1. u = 3x + 1, which changes **3** times as fast as x
2. y = u², which changes **2u** times as fast as u

Multiply: 2u × 3 = 6u = 6(3x + 1). At x = 1, that's 6 × 4 = **24**.

**Check it with a tiny step:**

```python
def y(x):
    return (3 * x + 1) ** 2

step = 0.0001
print(round((y(1 + step) - y(1)) / step, 1))  # 24.0
```

It works for any number of steps. Just keep multiplying.

**How this connects to AI:** a neural network is a long chain: layer 1, layer 2, layer 3, then the loss. To improve a weight in layer 1, you need to know how it affects the loss at the far end. The chain rule gives the answer. Going backwards through the layers with it is called **backpropagation**.
--- deep
**Backpropagation by hand.** One neuron, one example, with input 2 and target 1:

```python
import math

x, target = 2.0, 1.0
w, b = 0.5, 0.0

# forward
z = w * x + b
p = 1 / (1 + math.exp(-z))
loss = (p - target) ** 2

# backward: one factor for each step
dloss_dp = 2 * (p - target)
dp_dz = p * (1 - p)
dz_dw = x
grad = dloss_dp * dp_dz * dz_dw
print(round(loss, 4), round(grad, 4))  # 0.0723 -0.2115

w -= 0.5 * grad
p = 1 / (1 + math.exp(-(w * x + b)))
print(round((p - target) ** 2, 4))  # 0.0526
```

The gradient is negative, so increasing `w` lowers the loss. After one step, the loss fell from 0.0723 to 0.0526.

**Why backwards?** A network has millions of weights and one loss. Going from the loss to the front, you calculate each shared factor once and reuse it. One backward pass gives **all** the gradients for roughly two to three times the cost of a forward pass. Testing each weight separately would need millions of passes.

**When a value is used twice,** the effects of all paths are **added**. If y = x · x, both x's count, which gives 2x. That's why PyTorch adds up gradients, and why you must call `optimizer.zero_grad()` before each step.

**Why deep networks were hard to train.** The slope of the sigmoid is at most 0.25. With ten layers, the product can be as small as 0.25¹⁰, about one in a million, so the first layers hardly learn. ReLU has a slope of exactly 1 for positive numbers. Skip connections add a path with a factor of 1, which lets the signal through.

**You won't do this by hand.** PyTorch and others record every step and apply the chain rule for you. It's called **automatic differentiation**. But if your loss won't go down, knowing what happens inside tells you where to look.
--- quiz
? Gear A makes B turn 4 times as fast. B makes C turn 5 times as fast. How much faster is C than A?
- 9 times
* 20 times
- 1 time
- 45 times
> Linked effects are multiplied.
? What is the chain rule used for in AI?
- Connecting computers
- Saving files
* Finding out how each weight affects the loss
- Choosing colours
> Applied backwards through the layers, it's called backpropagation.
? y = u² and u = 5x. How fast does y change with x?
* 2u × 5
- 2u + 5
- u²
- 5
> Multiply the rate of each step: 2u for the square and 5 for the line.
