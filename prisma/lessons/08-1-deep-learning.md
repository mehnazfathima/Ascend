=== perceptron
title: Perceptron
line: The simplest artificial neuron.
minutes: 7
tags: deep-learning
needs: neural-networks
used: Yes or no decisions | Understanding bigger networks | The history of AI
--- simple
Should you go out to play? You think about three things:

- Is the weather nice?
- Is your homework done?
- Is a friend free?

Some matter more than others. If the good reasons are strong enough, you go.

A **perceptron** decides in the same way. It takes inputs, gives each a **weight** (how much it matters), adds them up and checks whether the total is high enough. Then it answers yes or no.

It was invented by **Frank Rosenblatt** in the late 1950s. Today's huge networks are made of units that grew out of this idea.
--- understand
**The sum:**

total = input1 × weight1 + input2 × weight2 + ... + bias

If the total is above 0, the answer is 1 (yes). Otherwise it's 0 (no).

The **bias** says how easily it says yes. A very negative bias means that it needs strong reasons.

```python
def go_out(weather, homework, friend):
    total = weather * 2 + homework * 3 + friend * 1 - 4
    return 1 if total > 0 else 0

print(go_out(1, 1, 0))  # 1
print(go_out(1, 0, 1))  # 0
```

Here, homework has the largest weight. Without it, the answer is no.

**How does it learn?** It starts with any weights and looks at examples:

1. Make a guess.
2. If it's right, change nothing.
3. If it's wrong, move the weights a little in the right direction.
4. Repeat.

**What it can't do.** A perceptron separates two groups with **one straight line**. If no straight line can separate them, it fails, however long it trains.

**How this connects to AI:** connect many neurons in layers and bend the results with an activation function, and the network can draw almost any shape.
--- deep
**Learning the AND rule from examples:**

```python
data = [((0, 0), 0), ((0, 1), 0), ((1, 0), 0), ((1, 1), 1)]
w, b = [0.0, 0.0], 0.0

def predict(x):
    return 1 if x[0] * w[0] + x[1] * w[1] + b > 0 else 0

for epoch in range(20):
    mistakes = 0
    for x, target in data:
        error = target - predict(x)
        if error:
            mistakes += 1
            w[0] += 0.1 * error * x[0]
            w[1] += 0.1 * error * x[1]
            b += 0.1 * error
    if mistakes == 0:
        break

print([predict(x) for x, _ in data])  # [0, 0, 0, 1]
```

If a straight line **can** separate the groups, this method is guaranteed to find one after a limited number of steps. That's the perceptron convergence theorem.

**The XOR problem.** Change the targets to "exactly one input is 1", that is 0, 1, 1, 0. No line separates those points, and the loop never reaches zero mistakes. In 1969, Minsky and Papert described such limits in their book *Perceptrons*. It's often named as one reason why interest and money for neural networks dropped in the following years.

**Two layers solve XOR.** One neuron learns "at least one", another learns "both", and a third combines them: "at least one, but not both".

**From perceptron to modern neuron:**

| | Perceptron | Modern neuron |
|---|---|---|
| Output | A hard 0 or 1 | A smooth value (ReLU, sigmoid, GELU) |
| Learning | The simple rule above | Gradient descent |
| Why? | | A hard step has a slope of zero, so it gives no hint about which way to go |

**Like the brain?** Only loosely. Real neurons send pulses over time and are far more complex. "Inspired by" is fair. "Works like a brain" isn't.
--- quiz
? What does a weight in a perceptron mean?
- How heavy the computer is
* How important an input is
- How many inputs there are
- The final answer
> A larger weight gives that input more influence on the total.
? When does the perceptron change its weights?
* When its guess is wrong
- After every correct guess
- Never
- Once a day
> Correct guesses leave the weights as they are.
? What can't a single perceptron learn?
- Anything with two inputs
- AND
- OR
* Groups that one straight line can't separate
> XOR is the famous example. Several layers can solve it.

=== tensorflow
title: TensorFlow
line: Google's toolkit for building and running neural networks.
minutes: 7
tags: deep-learning, python
needs: perceptron, backpropagation
used: Training image models | AI inside phone apps | Running models in a browser
--- simple
Writing a neural network from scratch is slow. **TensorFlow** gives you the parts, ready to use. It's a free library made by Google and released in 2015.

Think of building with blocks instead of making each brick yourself.

A **tensor** is a box of numbers: a single number, a list, a table, or more dimensions. They **flow** through the network from one step to the next. That explains the name.

You normally don't write TensorFlow directly. You use **Keras**, its friendly front door. That's the next lesson.
--- understand
**What does it do for you?**

1. **Fast maths** on the processor or the graphics card.
2. **Automatic gradients:** it works out how to change each weight.
3. **Ready-made layers,** losses and optimisers.
4. **Export** to phones and browsers.

**Tensors look like NumPy arrays:**

```
import tensorflow as tf

a = tf.constant([[1.0, 2.0], [3.0, 4.0]])
print(a.shape)        # (2, 2)
print(a * 10)
print(tf.matmul(a, a))
```

**Automatic gradients.** TensorFlow records your steps on a "tape" and then works backwards:

```
x = tf.Variable(3.0)
with tf.GradientTape() as tape:
    y = x ** 2
print(tape.gradient(y, x))   # 6.0, since the slope of x² is 2x
```

**TensorFlow or PyTorch?**

| | TensorFlow | PyTorch |
|---|---|---|
| Started by | Google | Meta (Facebook) |
| Strong in | Existing company systems, phones | Research, language models |
| Feels like | Keras makes it simple | Ordinary Python |

Most new research and most large language models use **PyTorch**. TensorFlow is still found in many companies and apps. The ideas are the same, so once you know one, you can learn the other quickly.

**No strong computer?** Google Colab runs in your browser, and you can often use a graphics card for free, with limits.

**How this connects to AI:** tools change, but tensors, layers, losses and gradients stay.
--- deep
**Graph or step by step?** In TensorFlow 1, you first described the whole calculation and then ran it. That was fast but hard to debug. Since version 2, it runs line by line like ordinary Python. Put `@tf.function` above a function to turn it into a fast graph.

**A trap with `@tf.function`:** Python code such as `print` runs only while the graph is being built, not on every call. Use `tf.print`. If you pass ordinary Python numbers, each new value can build a new graph, which becomes slow. Pass tensors instead.

**A training step by hand:**

```
@tf.function
def train_step(x, y):
    with tf.GradientTape() as tape:
        prediction = model(x, training=True)
        loss = loss_fn(y, prediction)
    grads = tape.gradient(loss, model.trainable_variables)
    optimizer.apply_gradients(zip(grads, model.trainable_variables))
    return loss
```

`training=True` matters. Dropout and batch normalisation behave differently while training.

**Feeding data.** If the graphics card waits for data, you waste it. `tf.data` prepares the next batch in the background:

```
ds = tf.data.Dataset.from_tensor_slices((x, y)).shuffle(1000).batch(32).prefetch(tf.data.AUTOTUNE)
```

**Windows.** Newer TensorFlow versions use an NVIDIA card on Windows only through WSL2. Installed directly on Windows, they use the CPU. Also check which Python versions are supported before installing, because the newest one often isn't yet.

**Memory.** By default, it takes nearly all of the graphics memory at once. `tf.config.experimental.set_memory_growth` makes it take only what it needs.

**On small devices.** TensorFlow Lite, now called LiteRT, runs models on phones. Converting weights to 8 bits makes them about four times smaller.

**JAX** is another library from Google, with NumPy-like code and very fast compilation. It's popular in research and on Google's TPU chips.
--- quiz
? What is a tensor?
- A type of computer
* A container of numbers with any number of dimensions
- A trained model
- A graph of results
> A number, a list and a table are all tensors.
? What does GradientTape do?
- It saves files
- It records sound
* It records calculations so that gradients can be worked out
- It makes the model smaller
> That tells the optimiser how to change each weight.
? Which library do most new research projects use today?
* PyTorch
- TensorFlow 1
- Matplotlib
- Excel
> TensorFlow is still used a lot, and the main ideas are the same in both.

=== keras
title: Keras
line: Build a neural network in a few readable lines.
minutes: 8
tags: deep-learning, python
needs: tensorflow
used: Your first image classifier | Quick experiments | Teaching deep learning
--- simple
**Keras** is the friendly way to build neural networks. You stack layers like pancakes:

```
from tensorflow import keras

model = keras.Sequential([
    keras.layers.Dense(16, activation="relu"),
    keras.layers.Dense(1, activation="sigmoid"),
])
```

This network has two layers. The first has 16 neurons, and the second has one that answers with a number between 0 and 1.

Keras was created by **François Chollet** in 2015. The idea was to make deep learning easy for people, not only for machines.
--- understand
**The five steps,** with pictures of handwritten digits:

```
from tensorflow import keras

# 1. Data
(x_train, y_train), (x_test, y_test) = keras.datasets.mnist.load_data()
x_train, x_test = x_train / 255.0, x_test / 255.0

# 2. Model
model = keras.Sequential([
    keras.Input(shape=(28, 28)),
    keras.layers.Flatten(),
    keras.layers.Dense(128, activation="relu"),
    keras.layers.Dense(10, activation="softmax"),
])

# 3. Compile
model.compile(optimizer="adam",
              loss="sparse_categorical_crossentropy",
              metrics=["accuracy"])

# 4. Train
model.fit(x_train, y_train, epochs=5, validation_split=0.1)

# 5. Test
print(model.evaluate(x_test, y_test))
```

After a few minutes, expect around 97% correct.

**What do these words mean?**

| Word | Meaning |
|---|---|
| `/ 255.0` | Pixels from 0–255 become 0–1 |
| `Flatten` | The 28 × 28 picture becomes one row of 784 numbers |
| `Dense(128)` | 128 neurons, each connected to every input |
| `softmax` | Ten probabilities that add up to 1 |
| `epochs=5` | Look at all the data five times |

**Which last layer and loss?**

| Task | Last layer | Loss |
|---|---|---|
| Yes or no | `Dense(1, "sigmoid")` | `binary_crossentropy` |
| One of several classes | `Dense(n, "softmax")` | `sparse_categorical_crossentropy` |
| A number | `Dense(1)` | `mse` |

**How this connects to AI:** this small network works on the same principle as very large ones: layers, a loss and many small improvements.
--- deep
**Watch both numbers.** If the training accuracy rises while the validation accuracy stops or falls, the model is memorising. Stop at the best moment:

```
stop = keras.callbacks.EarlyStopping(
    monitor="val_loss", patience=3, restore_best_weights=True)
model.fit(x_train, y_train, epochs=50, validation_split=0.1, callbacks=[stop])
```

Other remedies are more data, data augmentation, `Dropout(0.3)` or a smaller model.

**`validation_split` takes the last part of the data,** before shuffling. If your data is sorted by class, the validation set contains only one class. Shuffle it first.

**Sparse or not?** With labels such as 3 and 7, use `sparse_categorical_crossentropy`. With one-hot labels such as `[0,0,0,1]`, use `categorical_crossentropy`. Mixing them up gives a confusing shape error.

**Branches need the functional style:**

```
image = keras.Input((224, 224, 3))
numbers = keras.Input((4,))
x = keras.layers.GlobalAveragePooling2D()(base(image))
x = keras.layers.Concatenate()([x, numbers])
out = keras.layers.Dense(1)(x)
model = keras.Model([image, numbers], out)
```

**Keras 3 runs on TensorFlow, PyTorch or JAX.** Set the environment variable `KERAS_BACKEND` before you import it. Code that uses only Keras functions then works on all three.

**Saving:** `model.save("digits.keras")`. Loading a file with custom or Lambda layers can run code, so open only files you trust, and leave `safe_mode` on.

**If it doesn't learn,** try to overfit ten examples on purpose. If the loss doesn't reach almost zero, there's a bug in the data, the labels or the loss, and more training won't help. Then check the learning rate. It's the setting that matters most.

**Start from a trained model.** With `keras.applications`, you can load one trained on millions of photos and train only a new last layer. With a few hundred pictures, this is much better than starting from nothing.
--- quiz
? What does Dense(128) create?
- 128 pictures
- 128 epochs
* A layer with 128 neurons
- A model with 128 layers
> Each of them is connected to all the inputs of the layer.
? What does epochs=5 mean?
* The model looks at all the training data five times
- It trains for five minutes
- It has five layers
- It uses five pictures
> Too many epochs can lead to memorising.
? Training accuracy is 99%, but validation accuracy is 70%. What is happening?
- The model is perfect
* The model is memorising the training data
- The computer is too slow
- The loss is zero
> That's overfitting. Early stopping or more data can help.
