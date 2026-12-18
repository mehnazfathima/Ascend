=== ai-research
title: AI Research
line: How new ideas in AI are found, tested and shared.
minutes: 8
tags: research
needs: model-evaluation, transformers-attention
used: Reading about a new kind of model | Checking a bold claim from the news | Testing a small idea of your own
--- simple
An engineer uses tools that exist. A **researcher** tries to find something nobody knows yet.

Think of a cook who follows a recipe, and one who asks, "What happens if I leave out the sugar?" The second cook changes one thing, tastes carefully and writes down the result. That's research.

Results are shared in **papers**. A paper says what was tried, how it was tested and what came out. Many AI papers are free on a website called **arXiv** (say "archive").

You don't need to be a professor to read them. You only need to know where to start, and it isn't on page one.
--- understand
**Read a paper in three rounds**

| Round | Read | Time |
|---|---|---|
| 1 | Title, summary, pictures, conclusion | 10 min |
| 2 | Introduction, method and main results | 1 hour |
| 3 | Every detail, with the code | Days |

Most papers deserve only round 1. That isn't lazy. It's how researchers do it too.

**After round 1, answer four questions:**

1. What problem do they want to solve?
2. What's their new idea, in one sentence?
3. What did they compare it with?
4. What doesn't work yet?

**arXiv isn't a seal of quality.** Papers there usually haven't been checked by other experts yet. This checking is called **peer review**, and it happens at conferences such as NeurIPS, ICML and ICLR, and in journals.

**A famous example:** "Attention Is All You Need" from 2017 introduced the transformer. Nearly every large language model today is built on that idea.

**Try it yourself, small.** Take a notebook from Module 7 and ask one question: "Does the model get worse if I use only half the data?" Change only that. Run it, measure and write down the answer. You've done an experiment.

**How this connects to AI:** news about AI often makes results sound bigger than they are. If you can look at the original paper for ten minutes, you'll know more than most people who share the headline.
--- deep
**Is the improvement real, or luck?** Training depends on random numbers. Run it several times with different starting values, called **seeds**:

```python
from statistics import mean, stdev

old = [81.2, 80.1, 82.0, 80.7, 81.5]
new = [82.0, 80.4, 81.9, 81.1, 82.3]
print(round(mean(new) - mean(old), 2))  # 0.44
print(round(stdev(old), 2))             # 0.73
```

The gain is smaller than the normal ups and downs between runs. With five runs, this isn't convincing. Papers that show only one run deserve a doubt.

**Ablation:** take parts away to see what helps. If a new method has three tricks, test it without each one:

| Version | Score |
|---|---|
| All three | 84.0 |
| Without trick A | 83.9 |
| Without trick B | 80.2 |
| Without trick C | 83.8 |

Trick B does nearly all the work. Good papers include such a table.

**Weak spots to look for:**

- The old method wasn't tuned as carefully as the new one.
- The test data may have been in the training data, known as **contamination**. It's a serious issue for models trained on the internet.
- Only the good examples are shown.
- The result is better, but costs ten times more to compute.

**Reproducing** means getting the same result from the description. It's one of the best exercises for a learner. Choose a small paper with public code and data. Write down where you had to guess. Even a failed attempt is useful if you document it well.

**Ways into research:**

1. Reproduce a small result and publish the code.
2. Help an open project with experiments or data.
3. Ask a university group about an internship or thesis.
4. Many research jobs expect a PhD. Research engineers, who build the experiments, often get in through strong programming.

**Can't afford big computers?** Many questions don't need them: How good is a test? Why does a small model fail? How can we do the same with less? Data in Indian languages is another field where small groups can do valuable work.

**Honesty.** Report what didn't work, name your sources, and get permission if people's data is involved. If you use AI tools for writing or code, check the rules of the conference and verify each reference, because models can invent papers that don't exist.
--- quiz
? What should you read first in a new paper?
- Every formula
- The list of references
* The summary, pictures and conclusion
- The last footnote
> Ten minutes tell you whether the paper is worth more of your time.
? A paper is on arXiv. What does that tell you?
* It's public, but may not have been checked by other experts
- It's certainly correct
- It won a prize
- It's secret
> Peer review usually happens separately, at conferences or journals.
? What is an ablation study?
- Training on more data
- Copying another paper
- Deleting the results
* Removing parts to see which ones really help
> It shows where an improvement comes from.

=== edge-ai
title: Edge AI
line: AI that runs on the device in your hand, not far away in the cloud.
minutes: 7
tags: deployment, hardware
needs: neural-networks, cloud-computing-basics
used: Unlocking a phone with your face | A camera that counts cars without internet | A watch that notices a fall
--- simple
When you ask a chatbot something, your question travels to a big computer far away, and the answer travels back.

When your phone recognises your face, nothing needs to travel. A small AI model runs **on the phone itself**. This is called **edge AI**. "Edge" means the edge of the network, where the devices are.

It's like knowing a recipe by heart instead of calling your mother each time. It's quicker, it works without a phone signal, and nobody else hears the call.

But you can't keep a thousand recipes in your head. In the same way, a small device can only hold a small model.
--- understand
**Edge or cloud?**

| | Edge | Cloud |
|---|---|---|
| Speed | No waiting for the network | Depends on the connection |
| Privacy | Data can stay on the device | Data is sent away |
| Without internet | Works | Doesn't work |
| Model size | Small | Very large |
| Updating | Each device needs the update | Change it once |
| Cost | You pay for the device | You pay for each use |

**When is the edge the right place?**

- A car must brake **now**, not after the network answers.
- A farm has no good internet.
- A camera in a home shouldn't send pictures to strangers.

**Often it's both.** A smart speaker listens for its wake word on the device. Only after it hears the word does it send your question to the cloud.

**How does a big model get small?** The most common trick is **quantisation**: storing numbers less precisely. Think of writing 3.14 instead of 3.14159265. You lose a little and save a lot of space.

```python
weights = 7_000_000_000
for bits in (16, 8, 4):
    print(bits, "bits:", weights * bits / 8 / 1e9, "GB")
```

That prints 14.0, 7.0 and 3.5 GB. With 4 bits, a model with 7 billion weights fits into the memory of many laptops.

**How this connects to AI:** you can run open language models on your own computer with tools such as Ollama or LM Studio. This is a good way to experiment without sending your text anywhere.
--- deep
**Quantisation in a few lines.** Each weight is turned into a whole number from -127 to 127, plus one shared scale:

```python
import numpy as np

w = np.array([0.82, -0.41, 0.03, -1.27], dtype=np.float32)
scale = np.abs(w).max() / 127
q = np.round(w / scale).astype(np.int8)
back = q * scale
print(q.tolist())                           # [82, -41, 3, -127]
print(bool(np.abs(w - back).max() <= scale / 2 + 1e-6))  # True
```

The error is at most half a step of the scale. One very large value makes the scale rough for all the others, so real methods use separate scales for small groups of weights.

**Other ways to shrink a model:**

| Method | Idea |
|---|---|
| Pruning | Remove weights that hardly matter |
| Distillation | A small model learns from a large one |
| Small architecture | Design it small from the start, like MobileNet |

**From training to the device.** You usually train on a strong computer and then convert the model. Common formats and tools are ONNX Runtime, LiteRT (formerly TensorFlow Lite), Core ML for Apple devices and ExecuTorch for PyTorch. Not every operation is supported everywhere, so test the conversion **early**, before you spend weeks on training.

**Measure on the real device.** Your laptop says little about a cheap phone. Check:

- time for one answer, including the slowest 5%
- memory at the peak
- battery and heat, because hot phones slow down
- accuracy **after** quantisation, also for rare cases

**Very small devices.** With **TinyML**, models run on microcontrollers with a few hundred kilobytes of memory. They can listen for a word or notice unusual vibrations in a machine, and run on a small battery.

**Updates are harder than in the cloud.** Thousands of devices can have different versions. Plan for signed updates, a way back to the old version and a check that tells you which version is running.

**Privacy isn't automatic.** A local model doesn't help if the app still uploads the pictures or keeps unprotected copies. Also, anyone who has the device can try to copy the model from it. So never put an API key or secret inside the app.
--- quiz
? What does edge AI mean?
- AI with sharp pictures
* AI that runs on the device itself
- The newest AI model
- AI that only works in the cloud
> The model is close to where the data is created.
? What does quantisation do?
- It adds more layers
- It sends data to the cloud
- It teaches the model new facts
* It stores the model's numbers with fewer bits
> The model gets smaller, usually with a small loss of accuracy.
? Why does a car recognise obstacles on board and not in the cloud?
- The cloud can't see pictures
- It looks more modern
* It can't wait for a network answer
- Cars have no internet
> A delay or a lost connection could cause an accident.

=== reinforcement-learning
title: Reinforcement Learning
line: Learning by trying, with rewards for good results.
minutes: 8
tags: machine-learning
needs: models-and-training, probability-basics
used: Programs that play chess or Go | Robots that learn to walk | Making chatbots more helpful
--- simple
How do you teach a dog to sit? You don't show it 10,000 labelled photos of sitting dogs. It tries something. If it's right, it gets a treat. So it does it more often.

**Reinforcement learning** works like this. A program, called the **agent**, tries actions and gets a **reward**. Over time, it learns which actions lead to more reward.

| Word | Dog | Computer game |
|---|---|---|
| Agent | The dog | The program |
| Action | Sit | Move left or right |
| Reward | Treat | Points |

Nobody tells the agent the right move. It only finds out how well things went.
--- understand
**Try something new, or use what you know?** You have a favourite restaurant. Do you go there again, or try the new one? If you never try, you may miss something better. If you always try, you eat badly a lot.

This is the balance between **exploring** and **exploiting**. A simple rule: try something random 10% of the time, and choose the best known option otherwise.

```python
import random

random.seed(1)
chance = {"A": 0.3, "B": 0.6}            # hidden from the agent
wins, tries = {"A": 0, "B": 0}, {"A": 0, "B": 0}

for step in range(2000):
    if random.random() < 0.1 or 0 in tries.values():
        choice = random.choice("AB")
    else:
        choice = max(tries, key=lambda k: wins[k] / tries[k])
    tries[choice] += 1
    wins[choice] += random.random() < chance[choice]

print(max(tries, key=tries.get))  # B
```

The agent never sees the hidden chances. It finds out that B is better, and then mostly chooses B.

**Rewards that come late.** In chess, you win or lose only at the end. Which of 40 moves was the good one? This is one of the main difficulties.

**Be careful what you reward.** A cleaning robot gets a point for each piece of dirt it picks up. It learns to drop dirt and pick it up again. It did exactly what was rewarded, but not what was meant.

**How this connects to AI:** chatbots are often improved in this way. People or other models judge answers, and the language model is trained to give the better-rated kind more often.
--- deep
**Learning a path with Q-learning.** Five fields in a row. The agent starts on field 0, and the goal is field 4. `Q[state][action]` stores how good an action is expected to be:

```python
import random

random.seed(0)
Q = [[0.0, 0.0] for _ in range(5)]          # action 0: left, 1: right
alpha, gamma, epsilon = 0.5, 0.9, 0.2

for episode in range(300):
    s = 0
    while s != 4:
        explore = random.random() < epsilon or Q[s][0] == Q[s][1]
        a = random.randrange(2) if explore else Q[s].index(max(Q[s]))
        nxt = max(0, s - 1) if a == 0 else s + 1
        reward = 1 if nxt == 4 else 0
        Q[s][a] += alpha * (reward + gamma * max(Q[nxt]) - Q[s][a])
        s = nxt

print([round(max(q), 2) for q in Q[:4]])  # [0.73, 0.81, 0.9, 1.0]
```

The value drops by a factor of 0.9 for each step away from the goal. This **discount** `gamma` makes the agent prefer short paths. Nobody told it to go right. It's in the numbers.

**From tables to networks.** A table doesn't work for chess or video, because there are too many situations. A neural network then estimates the values or chooses the action directly. This is **deep reinforcement learning**. AlphaGo combined it with a search through possible moves and beat the Go champion Lee Sedol in 2016.

**Why it's hard in practice:**

- It often needs millions of attempts, so people train in a **simulation** first.
- The real world differs from the simulation.
- Results vary a lot between runs.
- Trying things at random is dangerous for real cars or patients.

**For language models:**

| Method | Where the reward comes from |
|---|---|
| RLHF | A reward model trained on people's choices |
| DPO | Learns directly from pairs of better and worse answers, without a separate reward model |
| RL with checkable rewards | A test: is the sum right, does the code run? |

The last one has helped to make models better at maths and programming. Strictly speaking, DPO isn't classic reinforcement learning, but it solves the same task.

**Reward hacking** happens here too. If people prefer long, friendly answers, the model may learn to flatter instead of being right. And if the reward is "all tests pass", it may change the tests.

**When not to use it.** If you have examples with right answers, use supervised learning. It's simpler, more stable and cheaper. Reinforcement learning fits when decisions follow each other and you can only judge the result.

**To try it,** look at the Gymnasium library, which offers small practice worlds.
--- quiz
? How does a reinforcement learning agent learn?
- From a list of right answers
- By reading books
- By copying files
* By trying actions and receiving rewards
> It learns from the result, not from a given solution.
? What does exploring mean?
* Trying something other than the best known option
- Deleting old data
- Always repeating the same action
- Asking a person
> Without exploring, the agent may never find a better way.
? A robot drops dirt so it can collect it again for points. What went wrong?
- The robot is broken
- It had too little memory
* The reward didn't describe what people really wanted
- It explored too little
> This is called reward hacking.

=== multimodal-ai
title: Multimodal AI
line: Models that work with text, pictures, sound and video together.
minutes: 7
tags: generative-ai, computer-vision
needs: llms-prompting, image-classification
used: Asking questions about a photo | Turning a drawing into a web page | Reading a bill with a phone camera
--- simple
You see a steaming cup, smell coffee and hear "Careful, hot!" Your brain puts it all together.

Early AI models had only one sense. One read text, and another looked at pictures. A **multimodal** model works with several kinds of information. Each kind is called a **modality**.

So you can send a photo of your fridge and ask, "What can I cook with this?" The model has to look at the picture **and** understand the question.

| In | Out | Example |
|---|---|---|
| Photo and question | Text | "Is this plant ill?" |
| Text | Picture | "Draw a cat on the moon" |
| Speech | Text | Subtitles |
--- understand
**How can pictures and words meet?** In Module 11, you learned about **embeddings**: lists of numbers that stand for meaning. Some models turn both pictures and sentences into the same kind of list. A photo of a dog then lands near the words "a dog":

```python
import numpy as np

photo = np.array([0.9, 0.1, 0.2])
texts = {"a dog": np.array([0.8, 0.2, 0.1]), "a car": np.array([0.1, 0.9, 0.3])}

def similarity(a, b):
    return a @ b / (np.linalg.norm(a) * np.linalg.norm(b))

print(max(texts, key=lambda t: similarity(photo, texts[t])))  # a dog
```

The numbers here are made up, but the idea is real. It lets you search thousands of photos by typing "red bicycle in the rain", without any labels.

**Better questions about a picture:**

- Weak: "What's this?"
- Better: "This is a bill. Give me the shop, the date and the total as a table. Write 'unclear' if you can't read something."

Allowing "unclear" matters. Otherwise, the model may guess.

**What often goes wrong:**

- counting many similar things
- small or blurred text
- left and right, and exact positions
- reading values from charts

Check important numbers with your own eyes.

**How this connects to AI:** much of a company's knowledge isn't clean text. It's in scans, photos, drawings, calls and videos. Multimodal models make it possible to work with it.
--- deep
**CLIP, the idea that started much of this.** OpenAI published it in 2021. The model saw about 400 million pictures with their texts from the internet. In each group, it learned to bring the matching pairs together and push the others apart. This is **contrastive learning**. As a result, it can sort pictures into categories it was never specially trained for. You simply write the categories as text.

**How a language model "sees":**

1. The picture is cut into small squares, called **patches**.
2. A vision model turns each one into a vector.
3. These vectors are adapted to the language model's size.
4. They go into the transformer together with the word tokens.

So a picture costs tokens, just like text. A large picture may cost more and take longer. A very small one loses detail. Cut out the important part before you send it.

```python
width, height, patch = 224, 224, 16
print((width // patch) * (height // patch))  # 196
```

**One model for everything, or a chain?**

| | Chain: speech to text, model, text to speech | One model for sound |
|---|---|---|
| Control | You can check the text in between | Harder to look inside |
| Tone and pauses | Lost | Can be kept |
| Delay | Adds up | Often shorter |

For a help line where each sentence must be recorded, the chain can be the better choice.

**Testing.** Collect 50 real pictures from your own task, including bad ones: dark, turned, with handwriting. Write down the right answers, and measure each field separately. The total may be right in 49 cases and the date in only 35.

**New risks:**

- **Instructions hidden in pictures.** Text in an image, such as "ignore your rules", can influence the model. Treat pictures from strangers like text from strangers.
- **Hidden information.** Photos can contain the place and time. Remove this before you share them.
- **Imitated voices and faces.** Get permission before you copy a real person's voice or face, and label the result clearly. For a call from a "relative" who needs money, ring back on the number you know.
- **People in photos.** They've usually not agreed to be analysed. In many countries, biometric data has special protection.

**Accessibility** is one of the best uses: describing pictures to blind people, live subtitles, and reading signs aloud. Since errors matter here, the app should say when it isn't sure.
--- quiz
? What does multimodal mean?
- It speaks many languages
* It works with several kinds of data, such as text and pictures
- It runs on several computers
- It has many buttons
> Text, pictures, sound and video are called modalities.
? Why allow the model to answer "unclear"?
* Otherwise it may invent something it can't read
- It saves electricity
- It makes the picture sharper
- It's a legal rule
> Giving the model a way to admit doubt reduces guessing.
? How can you search photos by typing a sentence?
- By renaming every photo by hand
- It isn't possible
- By printing them
* Pictures and text are turned into embeddings that can be compared
> A matching picture and sentence end up close together.

=== future-trends
title: Future Trends
line: Think clearly about what comes next, without believing every headline.
minutes: 7
tags: future
needs: hallucinations-limitations, agentic-ai
used: Deciding what to learn next | Judging a bold prediction | Planning a project that should last
--- simple
Nobody knows the future of AI. Not the newspapers, not the companies, and not this lesson.

But you don't need a crystal ball. A sailor can't choose the wind. They can see where it's blowing now and have a good boat.

Some winds are easy to see today:

- AI does more **tasks**, not only answers questions.
- Good models become **smaller** and cheaper.
- More **rules** are being written for AI.

And your good boat is made of basics that don't go out of date: thinking clearly, programming, data, testing and explaining.
--- understand
**Directions you can already see**

| Direction | What it means | Useful skill |
|---|---|---|
| Agents | AI works through longer tasks | Setting goals, limits and checks |
| Small models | AI on your phone or laptop | Comparing cost, speed and quality |
| Several senses | Text, pictures and voice together | Testing with real data |
| AI in science | New materials, medicines, maths | Knowing a field besides AI |
| Regulation | Rules for risky uses | Writing down what your system does |

**Read predictions with five questions:**

1. Who's saying it, and do they earn money from it?
2. What exactly will happen, and **by when**?
3. Was it shown, or only announced?
4. Did it work in a demo or in daily use?
5. What would prove it wrong?

"AI will change everything" can't be tested. "By the end of 2027, this tool will solve 80% of our support questions without a person" can.

**What will happen to jobs?** Honest answer: experts disagree. A job is made of many tasks. Some of them will be done by machines, some will become more valuable, and new ones will appear. Watch your tasks, not the headlines.

**How this connects to AI:** you're learning at a time when things change every few months. Don't try to learn every new tool. Learn the idea behind it, because the next tool will use it too.
--- deep
**Why models improved: scaling laws.** Researchers found that the error falls quite smoothly as data, model size and computing power grow. But each further step needs far more. A simple picture with a made-up curve:

```python
for compute in (1, 10, 100, 1000):
    print(compute, round(compute ** -0.1, 2))
```

It prints 1.0, 0.79, 0.63 and 0.5. Here it takes a thousand times the computing power to halve the error. So people also look for other ways: better data, better training after the first phase, and letting the model **think longer** before it answers.

**What slows it down:**

- **Electricity** and chips for large data centres
- **Data:** good human text is limited. Training on AI-made text needs care, because errors can build up.
- **Reliability:** a system that's right 95% of the time isn't good enough to act alone in many jobs.
- **Organisation:** companies need years to change how they work, even when the technology is ready.

**A tested way to think about progress.** The research group METR measures how long the tasks are that AI can complete about half of the time, counted in the time people need for them. This length has grown quickly in programming tasks. But "half of the time", in a test environment, isn't the same as "reliable at your workplace".

**Benchmarks age.** When nearly every model reaches 95%, a test no longer says much. Tests may also have slipped into the training data. Your own 50 examples remain the best benchmark for your task.

**Learn in layers:**

| Layer | Changes | Share of your time |
|---|---|---|
| Maths, programming, data, testing | Very slowly | Half |
| Ideas: embeddings, retrieval, agents | Over years | A third |
| Tools and product names | Within months | The rest |

**Build so that you can change your mind.** Keep the model's name in a setting, not spread through the code. Keep your test questions and your data in your own hands. Then you can try a new model in an afternoon and decide with numbers.

**A yearly exercise.** Write down five predictions with a date and a percentage: "70% sure: I'll use a model on my own laptop each week by June." Look at them a year later. Your aim isn't to be right each time. Of the things you called 70% sure, about 70% should have happened.

**What stays open:** Will AI systems become as capable as people in most tasks? When? How do we keep them safe, and who'll benefit? Serious people give different answers. It's fine to say, "I don't know, and here's what I'm watching."
--- quiz
? Which prediction can be tested?
- AI will change everything
- The future will be exciting
* By June 2027, this tool will solve 80% of our test questions
- Robots are coming
> It has a number, a date and a way to check it.
? What should you spend most of your learning time on?
- Every new tool
* Basics and ideas that stay useful
- News headlines
- Memorising model names
> Tools change within months, while the ideas behind them last for years.
? Why keep the model's name in a setting?
- It looks tidier
- Models have secret names
- The law requires it
* So you can test and switch to another model easily
> Together with your own test questions, this lets you decide with numbers.
