=== what-is-a-computer
title: What is a Computer?
card: What is a Computer?
line: A machine that takes something in, follows instructions, and gives something back.
minutes: 8
tags: computer-basics
used: A phone turning your tap into a sent message | An ATM checking your PIN and giving you cash | A washing machine running the cycle you picked | A laptop running an AI model on a photo
--- simple
A **computer** is a machine that follows instructions to turn information into a result.

Think of a kitchen. Ingredients come in, the cook follows a recipe, and a dish goes out. A computer works the same way:

1. **Input:** you give it something, like a tap, a typed word or a photo.
2. **Process:** it follows instructions to work on it.
3. **Output:** it gives you a result, like text on the screen or a sound.

It can also **store** things, so it can use them again later.

The instructions are called a **program**. The computer doesn't know what you want. It only does what the program says, very fast.
--- understand
Every computer, from a smartwatch to a giant server, does four jobs:

| Job | What it means | Example: a calculator app |
|---|---|---|
| **Input** | Receive data | You press 7 × 6 |
| **Process** | Work on the data | It multiplies the numbers |
| **Store** | Keep data | It remembers the last answer |
| **Output** | Show the result | 42 appears on the screen |

**Data** is the raw material: numbers, letters, clicks, pixels. A **program** is the list of steps that says what to do with that data.

This is what makes a computer different from most machines. A toaster can only toast. A computer can be a calculator, a camera or a game, because you can change its program without changing the machine.

**How this connects to AI:** an AI app is still input, process, output. You give it a photo, it processes the numbers inside that photo, and it outputs "this is a cat". The special part is the process step, where some of the rules were learned from examples instead of being written by hand.
--- deep
The formal idea behind this is the **stored-program computer**. Instructions and data are both kept in memory as numbers, so a program can be loaded, replaced or even produced by another program. Most computers today still follow this design, often called the **von Neumann architecture**.

The processor repeats a simple loop, billions of times per second:

1. **Fetch** the next instruction from memory.
2. **Decode** it to see what it asks for.
3. **Execute** it, such as adding two numbers or moving a value.

Each instruction is tiny. Everything you see on a screen is built from huge numbers of these small steps.

This design has a well-known weakness. Data has to travel between memory and the processor, and that trip is often slower than the calculation itself. It's called the **von Neumann bottleneck**. It matters a lot in AI, where models have millions or billions of numbers to move, and it's one reason AI hardware is built with very fast memory close to the processor.
--- quiz
? You say "What's the weather?" to your phone and it reads the forecast aloud. Which part is the output?
- Your voice
- The phone working out what you said
* The forecast being read aloud
- The microphone
> The output is the result you get back. Your voice is the input, and working out what you said is the process. The microphone is the device that receives the input.
? What is a program?
- A part inside the computer
* A list of instructions for the computer
- A type of screen
- The electricity it uses
> The computer follows the program step by step. Change the program and the same machine does a different job.
? Why can one computer be a calculator, a camera and a game?
* You can change its program without changing the machine
- It has a separate machine inside for each one
- It guesses what you want
- It's always connected to the internet
> The hardware stays the same. Each app gives it different instructions to follow.

=== history-of-computers
title: History of Computers
card: History
line: How room-sized calculators became the phone in your pocket.
minutes: 10
tags: computer-basics
needs: what-is-a-computer
used: Banks in the 1960s using mainframes to process accounts | The first home computers bringing games and typing to families | Graphics chips made for games now training AI models
--- simple
Early electronic computers filled whole rooms. Today, a far more powerful one fits in your pocket. The main reason is that the parts inside kept getting **smaller, faster and cheaper**.

The story in five steps:

1. **1940s: vacuum tubes.** Huge, hot machines that broke down often.
2. **1950s: transistors.** Tiny switches that replaced the tubes.
3. **1960s: integrated circuits.** Many transistors on one small chip.
4. **1970s onwards: microprocessors.** A whole processor on one chip, which made personal computers possible.
5. **Today: phones, cloud and AI.** Computers are everywhere, and some can learn from data.

You don't need to memorise the dates. Remember the pattern: each step packed more power into less space.
--- understand
Some moments worth knowing:

| Year | What happened | Why it mattered |
|---|---|---|
| 1837 | Charles Babbage describes the Analytical Engine | A design for a general-purpose machine, never fully built |
| 1843 | Ada Lovelace publishes notes on it | Includes what is often called the first computer program |
| 1945 | ENIAC is completed | An early general-purpose electronic computer, filling a large room |
| 1947 | The transistor is invented | Small, reliable switches replace vacuum tubes |
| 1971 | Intel releases the 4004 | The first commercial microprocessor |
| 1981 | IBM releases its PC | Personal computers spread through offices and homes |
| 1991 | The World Wide Web opens to the public | Computers become a way to share information |
| 2007 | The first iPhone | A full computer in your pocket |

People often group this into **generations**: vacuum tubes, transistors, integrated circuits, then microprocessors. AI is sometimes called the fifth generation.

**How this connects to AI:** many ideas behind neural networks are decades old. They became useful much later, once computers were fast enough and there was enough data to learn from.
--- deep
In 1965, Gordon Moore noticed that the number of components on a chip was doubling about every year. In 1975 he revised that to about every two years. This became known as **Moore's Law**. It's an observation and an industry target, not a law of nature.

For a long time, smaller transistors also meant faster chips at similar power. That stopped working well in the mid-2000s, because chips became too hot to keep raising their speed. Designers changed direction:

- **Multiple cores:** several processors on one chip, working side by side.
- **Specialised chips:** hardware built for one kind of work.

The second change is central to AI. **GPUs** were made to draw game graphics, which means doing the same simple maths on many pixels at once. Training a neural network needs a very similar kind of maths. In 2012, a neural network called **AlexNet**, trained on two gaming GPUs, won a major image recognition contest by a wide margin and helped start the modern deep learning boom.

So AI progress isn't only about clever algorithms. It's the meeting of three things: algorithms, data and hardware.
--- quiz
? Why did computers shrink from the size of a room to the size of a phone?
- Programs became shorter
* Their parts became much smaller, so more fit on one chip
- People stopped needing powerful computers
- Screens became thinner
> Vacuum tubes gave way to transistors, and then to chips holding huge numbers of tiny transistors. More power fits in less space.
? Which came first?
- Microprocessors
- Transistors
- Smartphones
* Vacuum tubes
> Early electronic computers used vacuum tubes. Transistors replaced them, and microprocessors came later.
? Many ideas behind neural networks are decades old. Why did they become so useful only recently?
- They were kept secret
* Computers became fast enough, and there was enough data
- Nobody had electricity before
- Phones needed better cameras
> The ideas had to wait for hardware and data to catch up.

=== types-of-computers
title: Types of Computers
card: Types
line: From the chip in your microwave to machines that fill a building.
minutes: 8
tags: computer-basics
needs: what-is-a-computer
used: A smartwatch counting your steps | A server sending you a web page | A supercomputer running a weather forecast | A small chip controlling a microwave
--- simple
Computers come in many sizes, and each type is built for a different job.

- **Personal computers:** laptops and desktops, for one person's everyday work.
- **Mobile devices:** phones, tablets and watches you carry around.
- **Servers:** computers that serve many people over a network, such as the ones behind a website.
- **Embedded computers:** small ones hidden inside other things, like cars, TVs and microwaves.
- **Supercomputers:** giant machines for extremely heavy calculations.

Think of vehicles. A scooter, a bus and a cargo ship all move things, but you wouldn't use a cargo ship to buy milk. The best computer is the one that fits the job.
--- understand
| Type | Built for | Example |
|---|---|---|
| **Embedded** | One fixed job, low cost, low power | A washing machine controller |
| **Mobile** | Carrying around, long battery life | A phone |
| **Personal computer** | General work by one person | A laptop |
| **Workstation** | Heavy professional work | A video editing or 3D design machine |
| **Server** | Serving many users, running all day | The computer behind a website |
| **Mainframe** | Huge numbers of reliable transactions | Bank payment systems |
| **Supercomputer** | Massive calculations | Climate simulation |

Two words you'll hear often:

- A **client** asks for something. Your phone opening a website is a client.
- A **server** answers. It finds the page and sends it back.

**The cloud** isn't a separate type of computer. It means renting servers that sit in someone else's building and using them over the internet.

**How this connects to AI:** you can learn and write code on an ordinary laptop. Large AI models are usually trained on servers with many GPUs, and people often rent these in the cloud instead of buying them.
--- deep
The lines between types are blurry. A modern phone is faster than supercomputers from a few decades ago. What really separates the types is which **trade-off** they make:

- **Latency or throughput:** a laptop is tuned to respond quickly to one person. A server is tuned to handle many requests over time.
- **Power:** an embedded chip may run for months on a battery. A data centre needs its own serious electricity and cooling.
- **Reliability:** mainframes are designed to keep running even while parts are being replaced.

Today's supercomputers are mostly **clusters**: thousands of separate computers, called nodes, joined by a very fast network and working on one problem. Large AI models are trained in a similar way, with the work split across many GPUs.

That creates a choice you'll meet later in this course. You can run a finished AI model in the **cloud**, where there's plenty of power, or on the **edge**, meaning directly on a phone or camera. Edge is more private and works offline, but the model has to be small enough to fit.
--- quiz
? You open a shopping website on your phone. Which computer is acting as the server?
- Your phone
- Your Wi-Fi router
- Your phone's screen
* The shop's computer that sends you the page
> The server is the one that answers the request. Your phone is the client because it asks for the page. The router only passes messages between them.
? What does "the cloud" really mean?
- A new kind of computer chip
- Computers that work without electricity
* Renting servers in someone else's building over the internet
- Saving files on a USB drive
> The cloud is made of ordinary servers that belong to someone else.
? Which of these contains an embedded computer?
* A microwave
- A paper notebook
- A wooden chair
- A glass bottle
> A small chip inside the microwave does one fixed job: running the timer and the heating.

=== characteristics-of-computers
title: Characteristics of Computers
card: Characteristics
line: What computers are brilliant at, and what they can't do on their own.
minutes: 8
tags: computer-basics
needs: what-is-a-computer
used: A payment system checking a card in seconds | A search engine looking through a huge index of pages | A backup job running every night without getting tired
--- simple
Computers are very good at some things:

- **Speed:** billions of small steps every second.
- **Accuracy:** they follow instructions exactly.
- **Tirelessness:** they can repeat a job a million times without getting bored.
- **Storage:** they can keep huge amounts of information.
- **Versatility:** one machine can do many different jobs.

They also have limits:

- **No common sense:** they don't notice when an instruction is silly.
- **No judgement of their own:** people decide the goal.

There's a famous saying: **garbage in, garbage out**. If you give a computer wrong data, it will give you a wrong answer, quickly and confidently.
--- understand
It helps to compare computers with people:

| | Computer | Person |
|---|---|---|
| Repeating a task | Excellent | Gets tired and makes slips |
| Exact calculation | Excellent | Slow |
| Understanding a vague request | Weak | Good |
| Noticing something "feels wrong" | Weak | Good |
| Deciding what matters | Can't do it alone | Good |

When a computer gives a wrong result, the hardware is rarely the cause. It's usually one of these:

- **Wrong data:** someone typed 500 instead of 50.
- **Wrong instructions:** the program has a mistake, called a **bug**.
- **Wrong question:** the program works, but it solves a different problem from the one you had.

**How this connects to AI:** garbage in, garbage out matters even more here, because an AI model learns from its data. If the examples are wrong or one-sided, the model learns that too. AI can also handle vague requests much better than ordinary programs, but it can still be confidently wrong, so people need to check important results.
--- deep
"Computers are accurate" needs some care. They're **precise at following instructions**, but the numbers they store have limits. In Python, this surprises many beginners:

```python
print(0.1 + 0.2)
# 0.30000000000000004
```

The computer isn't broken. It stores numbers in binary, and 0.1 can't be written exactly in binary, just as 1/3 can't be written exactly as a decimal. It keeps the closest value it can.

This is usually harmless, but it has practical effects:

- Programs that handle money often count whole paise or cents, or use special decimal types.
- AI models often use **less** precise numbers on purpose, because smaller numbers need less memory and run faster. Many models still work well this way.

Another useful idea is **determinism**. An ordinary program given the same input normally gives the same output. Many AI chat tools deliberately add some randomness when choosing words, so the same question can get different answers. That changes how you test them: instead of checking for one exact answer, you check whether the answers are good enough.
--- quiz
? A shop's computer says a ₹50 pen costs ₹500. The computer is working perfectly. What most likely happened?
* Someone entered the wrong price
- The computer got tired
- The computer guessed the price
- The screen is too small
> Garbage in, garbage out. The computer showed exactly what it was given, and the data was wrong.
? What does "garbage in, garbage out" mean?
- Computers should be cleaned often
- Old computers are useless
- Deleted files come back
* Wrong data gives wrong results
> A computer doesn't notice that its data is wrong. It works on whatever it's given.
? Which task is a person usually better at than an ordinary program?
- Adding a million numbers
* Noticing that a request doesn't make sense
- Repeating a job all night
- Remembering a long list exactly
> Computers win on speed, repetition and exact memory. People bring common sense.
