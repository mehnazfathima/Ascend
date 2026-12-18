=== scalars
title: Scalars
line: One single number, and the family it belongs to.
minutes: 4
tags: maths
needs: arithmetic-for-ai
used: Today's temperature | The price of one item | The learning rate of a model
--- simple
A **scalar** is just one number: 5, or 3.7, or -2.

Why does it need a special name? Because in AI, we often work with whole groups of numbers. The name tells you how many there are:

| Name | What it is | Example |
|---|---|---|
| **Scalar** | One number | 7 |
| **Vector** | A list of numbers | [7, 2, 5] |
| **Matrix** | A table of numbers | A photo in black and white |

Think of one egg, a row of eggs and a full tray.

The word comes from "scale". A scalar can make something larger or smaller.
--- understand
**Scaling a vector.** Multiply a list by a scalar, and every number changes:

```python
import numpy as np

v = np.array([1, 2, 3])
print(v * 10)  # [10 20 30]
print(v + 1)   # [2 3 4]
```

With an ordinary Python list, `[1, 2, 3] * 2` repeats the list instead. That's one reason why AI uses NumPy arrays.

**Beyond a matrix.** A colour photo needs three tables: red, green and blue. The general name for any number of dimensions is a **tensor**:

| Dimensions | Name | Shape |
|---|---|---|
| 0 | Scalar | `()` |
| 1 | Vector | `(3,)` |
| 2 | Matrix | `(28, 28)` |
| 3 | A colour photo | `(224, 224, 3)` |

```python
print(np.array(7).shape)          # ()
print(np.array([7, 2]).shape)     # (2,)
print(np.array([[7, 2]]).shape)   # (1, 2)
```

**Scalars you'll meet in AI:** the learning rate, the temperature, the accuracy and the loss.

**How this connects to AI:** however large a model is, its mistakes are boiled down to **one** scalar, the loss. Training tries to make that single number smaller.
--- deep
*The Python examples on this tab continue from the Understand tab, so run those lines first.*

**Why must the loss be a scalar?** To improve, a model has to know whether a change made things better or worse. With one number, "lower is better" is clear. With two, such as speed and accuracy, you can't always say which model wins. So people combine several goals into one: `loss = error + 0.1 * penalty`. Choosing that 0.1 is a decision about what matters to you.

In PyTorch, `loss.backward()` works on a scalar. If your loss is a vector, you get an error, and the usual fix is `.mean()`.

**Broadcasting.** NumPy stretches a scalar over an array without copying it. The same rule also works for other shapes:

```python
table = np.array([[1, 2, 3], [4, 5, 6]])
print(table * np.array([10, 100, 1000]))
# [[  10  200 3000]
#  [  40  500 6000]]
```

It compares shapes from the **right**. Two sizes fit if they're equal or if one of them is 1.

**The trap:** shapes `(3,)` and `(3, 1)` combine without an error into a 3 × 3 table:

```python
a = np.array([1, 2, 3])
print((a - a.reshape(3, 1)).shape)  # (3, 3)
```

If `a` is your prediction and the other is the true value, your loss is wrong, and nothing warns you. Print the shapes.

**Getting a plain number out.** `loss.item()` turns a one-element array or tensor into a Python number. In PyTorch, if you keep the tensor itself in a list, it holds on to memory you don't need.

**In physics,** a scalar has size but no direction. Speed is a scalar, while velocity is a vector, because it also says where you're going.
--- quiz
? Which of these is a scalar?
* 42
- [1, 2, 3]
- A table of marks
- A photo
> It's one single number.
? What is [1, 2, 3] as a NumPy array, multiplied by 10?
- [1, 2, 3, 10]
- 60
* [10, 20, 30]
- 10
> The scalar multiplies every element.
? What do you call a table of numbers with rows and columns?
- A scalar
* A matrix
- A vector
- A loss
> A vector has one dimension, and a matrix has two.

=== matrix-operations
title: Matrix Operations
line: Adding, turning and multiplying tables of numbers.
minutes: 8
tags: maths
needs: scalars, vectors-and-matrices
used: Working out the bill for many customers | Turning a picture on the screen | Every layer of a neural network
--- simple
A **matrix** is a table of numbers. You can do sums with whole tables at once.

**Adding** is easy. Add the numbers in the same position:

```
[1 2]   [10 20]   [11 22]
[3 4] + [30 40] = [33 44]
```

**Multiplying** is different. Picture two shoppers and a price list:

| | Pens | Books |
|---|---|---|
| Asha | 2 | 1 |
| Ravi | 0 | 3 |

A pen costs ₹10, and a book costs ₹50.

- Asha: 2 × 10 + 1 × 50 = **70**
- Ravi: 0 × 10 + 3 × 50 = **150**

That's matrix multiplication: take a row, multiply it with the prices, and add.
--- understand
**In NumPy:**

```python
import numpy as np

baskets = np.array([[2, 1],
                    [0, 3]])
prices = np.array([10, 50])

print(baskets @ prices)  # [ 70 150]
```

The `@` sign means matrix multiplication. The star `*` does something else: it multiplies number by number.

**When does it fit?** The number of **columns** on the left must equal the number of **rows** on the right:

| Left | Right | Result |
|---|---|---|
| (2, **3**) | (**3**, 4) | (2, 4) |
| (2, **3**) | (**2**, 3) | Error |

The inner numbers must match, and the outer ones give the size of the result.

**The order matters.** With normal numbers, 2 × 3 = 3 × 2. With matrices, `A @ B` is usually not `B @ A`.

**Transpose** turns rows into columns:

```python
a = np.array([[1, 2, 3],
              [4, 5, 6]])
print(a.T.shape)  # (3, 2)
```

**The identity matrix** has ones on the diagonal and zeros elsewhere. Multiplying by it changes nothing, just like multiplying by 1.

**How this connects to AI:** one layer of a neural network is `output = inputs @ weights + bias`. With one multiplication, it processes a whole group of examples at the same time.
--- deep
*The Python examples on this tab continue from the Understand tab, so run those lines first.*

**Inside, it's all dot products.** Each number in the result is one row of the left combined with one column of the right. A dot product is large when two vectors point in a similar direction, so `A @ B` compares every row with every column. **Attention** in a transformer uses precisely this: every word's query against every word's key.

```python
queries = np.array([[1.0, 0.0], [0.0, 1.0]])
keys = np.array([[1.0, 0.0], [0.7, 0.7], [0.0, 1.0]])
print(queries @ keys.T)
# [[1.  0.7 0. ]
#  [0.  0.7 1. ]]
```

For a text of n words, that's n × n comparisons, and it's why very long texts are expensive.

**Brackets change the cost, not the result.** For shapes (1000, 2), (2, 1000) and (1000, 1), `(A @ B) @ C` needs about 3 million multiplications. `A @ (B @ C)` needs 4,000. The small middle size is also the idea behind **LoRA**: instead of changing a huge weight matrix, you train two thin ones and add their product.

**Two layers without something in between are one layer.** `(x @ W1) @ W2` equals `x @ (W1 @ W2)`. That's why networks need an activation function between layers. Otherwise, depth adds nothing.

**Inverse.** Some square matrices can be undone, with `np.linalg.inv`. If one row is a multiple of another, there's no inverse. To solve equations, use `np.linalg.solve(A, b)`, which is faster and more accurate:

```python
A = np.array([[2, 1], [1, 3]])
b = np.array([5, 10])
print(np.linalg.solve(A, b))  # [1. 3.]
```

**Batches.** With three or more dimensions, `@` uses the last two and repeats over the rest. A shape of (32, 10, 64) times (64, 8) gives (32, 10, 8). When shapes don't fit, write them down on paper. It's quicker than guessing with `.T`.
--- quiz
? Which sign does matrix multiplication in NumPy?
- *
- x
* @
- &
> The star multiplies number by number in the same position.
? Can you multiply a (2, 3) matrix by a (3, 5) matrix?
* Yes, and the result is (2, 5)
- No, never
- Yes, and the result is (3, 3)
- Only if both are square
> The inner sizes are both 3, and the outer ones give the result.
? What does a transpose do?
- Deletes a row
- Doubles the numbers
- Sorts the table
* Turns rows into columns
> A (2, 3) matrix becomes (3, 2).
