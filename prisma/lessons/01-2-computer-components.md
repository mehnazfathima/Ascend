=== hardware-vs-software
title: Hardware vs Software
card: Hardware vs Software
line: The parts you can touch, and the instructions that tell them what to do.
minutes: 7
tags: computer-basics
needs: what-is-a-computer
used: A phone getting new features from an update, with no new parts | Replacing a cracked laptop screen | An AI app running on a graphics card
--- simple
A computer is made of two things working together.

- **Hardware** is everything you can touch: the screen, the keyboard, the chips inside.
- **Software** is the set of instructions that runs on it: apps, games, the browser.

Think of a music player and a song. The speaker is the hardware. The song is the software. A speaker with no song is silent, and a song with no speaker can't be heard.

A quick test: if you could drop it on your foot, it's hardware.
--- understand
Software comes in layers. Each layer uses the one below it.

| Layer | What it does | Example |
|---|---|---|
| **Application software** | Helps you do a task | Browser, WhatsApp, VS Code |
| **System software** | Runs the computer and manages its parts | Windows, Linux, macOS |
| **Hardware** | Does the physical work | Processor, memory, disk |

When you press Save, the app asks the operating system to store the file, and the operating system tells the disk to write it. The app never touches the disk itself.

Two small pieces of software connect the layers:

- A **driver** teaches the operating system how to talk to one piece of hardware, such as a printer.
- **Firmware** is software stored inside a device that controls its basic behaviour.

**How this connects to AI:** an AI model is software. It's mostly a very large file of numbers, plus code that uses them. But it needs suitable hardware to run at a useful speed, which is why people talk about AI models and graphics cards together.
--- deep
Hardware and software are more interchangeable than they look. Many jobs can be done by either one.

Take video playback. A general processor can decode a video by running a program. Most phones also have a small circuit built only for that job, which does it using far less battery. The trade-off is simple:

- **Software** is flexible. You can fix or improve it with an update.
- **Dedicated hardware** is fast and efficient, but it's fixed once it's made.

This is how AI hardware developed. Neural networks first ran on general processors, then on graphics cards, and now also on chips designed mainly for AI maths, such as Google's **TPUs** and the **NPUs** inside many phones and laptops.

Between your code and the hardware sits a stack of translators. Python code calls a library such as PyTorch, the library calls tuned low-level code, and that code drives the chip. You can write one line of Python and have thousands of operations run on a GPU without knowing its details. Each layer hides the complexity below it. Programmers call this idea **abstraction**, and you'll meet it everywhere.
--- quiz
? Which of these is software?
- A keyboard
- A memory chip
* A web browser
- A charging cable
> A browser is a program, a set of instructions. The other three are physical things you can touch.
? Your phone gets a new camera mode after an update. What changed?
* Only the software
- Only the hardware
- The lens was replaced
- The battery became bigger
> An update sends new instructions to the same physical camera. No parts changed.
? You plug in a printer and the computer can't talk to it. What might be missing?
- A bigger screen
- More storage
- A faster processor
* The driver for that printer
> A driver is the software that teaches the operating system how to use one specific device.

=== input-devices
title: Input Devices
line: How information gets into a computer.
minutes: 7
tags: computer-basics
needs: hardware-vs-software
used: Scanning a QR code to pay | A voice assistant listening through a microphone | A fingerprint sensor unlocking a phone
--- simple
An **input device** sends information into the computer. It's how the computer hears, sees and feels what you want.

Common ones:

- **Keyboard:** for typing.
- **Mouse and touchpad:** for pointing and clicking.
- **Touchscreen:** for tapping and swiping.
- **Microphone:** for sound.
- **Camera and scanner:** for pictures.

Think of them as the computer's senses. Your eyes and ears bring the world to your brain. A camera and a microphone bring the world to a computer.
--- understand
Whatever the device, its job is the same: turn something from the real world into **numbers**, because numbers are all a computer can work with.

| Device | Real world | What the computer receives |
|---|---|---|
| Keyboard | A key press | A code for that key |
| Mouse | Hand movement | How far it moved, and any clicks |
| Microphone | Sound waves | Thousands of volume readings per second |
| Camera | Light | Colour values for millions of dots |
| GPS | Satellite signals | Your position |

Phones are full of input devices you rarely notice: sensors for movement, direction and brightness. That's how the screen turns when you tilt the phone.

**How this connects to AI:** AI models learn from this data. Speech recognition starts with microphone readings, and face unlock starts with camera data. If the input is poor, such as a blurry photo or a noisy recording, even a good model will struggle.
--- deep
Turning a smooth real-world signal into numbers is called **digitising**, and it involves two choices.

1. **How often to measure.** A music CD stores 44,100 sound measurements per second for each channel. This is the **sample rate**.
2. **How finely to measure.** A common photo uses 256 possible levels each for red, green and blue. This is the **bit depth**.

Higher values capture more detail but create more data. A 12-megapixel photo has 12 million dots with 3 colour values each, which is 36 million numbers before compression.

That's why AI systems usually shrink the input first. Many image models resize photos to a few hundred dots on each side. Many speech models use 16,000 samples per second, because that's enough for voices even though it would sound dull for music.

A useful rule when you build AI projects: **match the input used in training**. If a model learned from 16,000-sample audio and you send it 44,100-sample audio without converting it, results can get much worse, and you may not see any error message.
--- quiz
? Which of these is an input device?
- Speaker
* Microphone
- Printer
- Projector
> A microphone sends sound into the computer. The other three give results out to you.
? What do all input devices do?
- Show results on a screen
- Make the computer faster
- Store files for later
* Turn something from the real world into data the computer can use
> Key presses, sound and light all end up as numbers the computer can process.
? A voice app keeps misunderstanding you in a noisy street. What is the most likely cause?
* The microphone is picking up poor input
- The screen is too bright
- The phone has too many apps
- The speaker is too loud
> The app works with whatever sound it receives. If your voice is mixed with traffic noise, the input is poor, so the result suffers.

=== output-devices
title: Output Devices
line: How a computer gives its results back to you.
minutes: 7
tags: computer-basics
needs: input-devices
used: A phone vibrating when a message arrives | A shop printing your bill | A screen reader speaking text aloud
--- simple
An **output device** gives you the result of the computer's work.

- **Screen:** shows text, pictures and video.
- **Speaker and headphones:** play sound.
- **Printer:** puts the result on paper.
- **Vibration motor:** lets you feel an alert.

Input goes **in** to the computer. Output comes **out** to you. If input devices are the computer's senses, output devices are its voice and hands.
--- understand
An output device does the reverse of an input device: it turns numbers back into something you can see, hear or feel.

| Device | Receives | Produces |
|---|---|---|
| Screen | Colour values for each dot | Light |
| Speaker | A stream of volume values | Sound |
| Printer | A page description | Ink on paper |
| Robot motor | How far to turn | Movement |

Some devices do both jobs:

- A **touchscreen** shows a picture (output) and senses your finger (input).
- A **headset** has speakers (output) and a microphone (input).

Two words you'll see when buying a screen: **resolution** is how many dots it has, such as 1920 × 1080. **Refresh rate** is how many times per second the picture updates, such as 60 Hz.

**How this connects to AI:** AI output isn't always text. A model can produce a picture, a voice or a robot's movement. In each case it creates numbers, and an output device makes them real.
--- deep
A screen's picture lives in a part of memory called the **framebuffer**, which holds the colour of every dot. At 1920 × 1080 there are about 2 million dots. At 60 updates per second, that's over 120 million dots to send every second. This heavy, repetitive work is the reason graphics processors exist.

Output design matters as much as output hardware. The same result can be useful or useless depending on how it's shown:

- A medical tool that shows only "positive" hides how sure it is.
- A tool that shows "positive, 62% sure, please confirm" helps a doctor decide.

Good output also works for everyone. **Screen readers** speak the content of a page for people who can't see it, so developers add text descriptions to images. Captions do the same for people who can't hear a video.

When you build AI apps later, spend time on this step. People judge your project by what comes out: whether it's clear, quick and honest about uncertainty.
--- quiz
? Which device is both input and output?
- Printer
- Mouse
* Touchscreen
- Speaker
> A touchscreen shows the picture (output) and senses your finger (input).
? What does a screen's resolution tell you?
* How many dots it has
- How loud it is
- How heavy it is
- How many apps it can open
> Resolution is the number of dots across and down, such as 1920 × 1080.
? A printer makes a paper copy of your essay. In this step, the printer is...
- giving input to the computer
* producing output from the computer
- processing your essay
- storing your essay
> The computer sends the page out, and the printer makes it physical. That's output.

=== cpu
title: CPU (Central Processing Unit)
card: CPU
line: The part that follows the instructions.
minutes: 9
tags: computer-basics
needs: hardware-vs-software
used: A laptop opening a large spreadsheet | A phone switching between apps | A server answering many website visitors
--- simple
The **CPU** is the part of the computer that follows instructions. People often call it the brain of the computer.

Think of a cook in a kitchen. The recipe is the program. The cook reads one step, does it, then moves to the next. The CPU does the same, but it can do billions of simple steps every second.

Two things affect how quickly it works:

- **Speed:** how fast the cook works.
- **Cores:** how many cooks are in the kitchen.

A CPU with 8 cores is like a kitchen with 8 cooks. It can work on several dishes at the same time.
--- understand
A CPU repeats one loop: **fetch** an instruction, **decode** it, **execute** it.

Inside, a few parts share the work:

| Part | Job |
|---|---|
| **Control unit** | Directs what happens next |
| **ALU** (arithmetic logic unit) | Does sums and comparisons |
| **Registers** | Hold the few values being used right now |
| **Cache** | Keeps recently used data very close by |

When you compare CPUs, you'll see:

- **Clock speed**, in gigahertz (GHz). 3 GHz means 3 billion ticks per second.
- **Cores**, which can each run their own work.

More cores don't always make a program faster. If step 2 needs the answer from step 1, a second cook has to wait.

**How this connects to AI:** a CPU has a few powerful cores that handle varied work well. A **GPU** has thousands of simpler ones that do the same sum on lots of data at once. Training a neural network is mostly that kind of repeated sum, so GPUs do it much faster. The CPU still runs your program and prepares the data.
--- deep
Clock speed alone doesn't tell you how fast a CPU is. Two chips at 3 GHz can perform very differently, because one may finish more work per tick. This is called **IPC**, instructions per cycle.

Modern CPUs use several tricks to raise it:

- **Pipelining:** starting the next instruction before the current one finishes, like an assembly line.
- **Branch prediction:** guessing which way an "if" will go, and starting that work early.
- **SIMD:** one instruction that works on several numbers at once.

Often the real limit is waiting for data. Getting a value from the fastest cache takes a few ticks. Getting it from main memory can take hundreds. So programs that use data in order, from nearby places, can run many times faster than ones that jump around.

This has a direct effect on your Python code. Adding a million numbers in a Python loop is slow, because Python does extra work at every step. The **NumPy** library hands the whole list to fast low-level code that uses cache and SIMD well, and is often dozens of times faster. You'll use that in the Data Analysis module.
--- quiz
? What does a CPU do?
- Stores your photos permanently
* Follows the instructions in programs
- Shows the picture on the screen
- Connects to Wi-Fi
> The CPU reads instructions and carries them out. Storage, screens and Wi-Fi are handled by other parts.
? What does it mean if a CPU has 8 cores?
- It's 8 years old
- It can store 8 files
- It uses 8 batteries
* It has 8 units that can each work on something
> Each core is like one cook in the kitchen, so several jobs can move forward at the same time.
? Why are GPUs popular for training neural networks?
* They do the same simple sum on lots of data at once
- They never get hot
- They're always cheaper than CPUs
- They can store more photos
> Training repeats the same kind of maths a huge number of times, and a GPU has thousands of small units to share it.

=== ram-vs-rom
title: Memory (RAM vs ROM)
card: RAM vs ROM
line: A desk you clear every night, and a note that never leaves the wall.
minutes: 8
tags: computer-basics
needs: cpu
used: A laptop slowing down with 50 browser tabs open | Losing unsaved work in a power cut | A computer knowing how to start when you press the power button
--- simple
Computers have two kinds of memory that beginners often mix up.

**RAM** is like your desk. Whatever you're working on now sits there, so you can reach it quickly. When you leave for the day, the desk is cleared. RAM is emptied when the power goes off.

**ROM** is like a notice fixed to the wall. It holds the basic instructions the computer needs to start up, and it stays there even with no power.

This is why you can lose an essay you didn't save. It was only on the desk. Saving puts it in the cupboard, which is your storage.
--- understand
| | RAM | ROM |
|---|---|---|
| Full name | Random Access Memory | Read-Only Memory |
| Holds | Programs and data in use now | Start-up instructions |
| Without power | Emptied | Kept |
| Can you change it? | Constantly | Rarely |
| Typical size | Several gigabytes | A few megabytes |

Memory that empties without power is called **volatile**. Memory that keeps its contents is **non-volatile**.

What happens when RAM is full? The computer moves some data to the disk and brings it back when needed. The disk is much slower, so everything starts to lag. Closing apps or browser tabs clears space on the desk.

A common mix-up: a phone box may say "8 GB + 128 GB". The 8 GB is RAM, for running apps. The 128 GB is storage, for keeping files. Some sellers call that storage "ROM", but it isn't really read-only.

**How this connects to AI:** a model has to fit in memory to run well. If it's bigger than your available memory, it may be very slow or not run at all.
--- deep
You can estimate how much memory a model needs with simple maths: **number of parameters × bytes per parameter**.

Take a model with 7 billion parameters:

| Precision | Bytes each | Memory for the model |
|---|---|---|
| 32-bit | 4 | about 28 GB |
| 16-bit | 2 | about 14 GB |
| 8-bit | 1 | about 7 GB |
| 4-bit | 0.5 | about 3.5 GB |

Real use needs more than this, because the model also needs room for the text it's working on. Training needs several times more.

Storing parameters with fewer bits is called **quantisation**. It usually costs a little quality, and it's how people run capable models on ordinary laptops.

On many computers, the graphics card has its own memory, called **VRAM**, separate from RAM. When someone says a model "doesn't fit", they usually mean VRAM. Some computers, including recent Macs, share one pool of memory between the CPU and GPU.

As for ROM, true read-only chips are now uncommon. Modern computers keep their start-up code, called **firmware**, in flash memory that can be updated. The name ROM has stayed.
--- quiz
? You lose power before saving your document. Why is it gone?
- The screen was off
- ROM was full
* It was only in RAM, which empties without power
- The CPU deleted it
> RAM is volatile. Saving copies your work to storage, which keeps it without power.
? A phone is sold as "8 GB + 256 GB". What is the 8 GB?
* RAM, for apps running now
- Space for photos
- Battery size
- Screen quality
> The smaller number is RAM, the desk. The larger one is storage, the cupboard.
? Your laptop gets slow with many programs open. What is the simplest thing to try?
- Buy a new screen
- Delete the ROM
- Turn up the brightness
* Close some programs to free up RAM
> Each open program uses RAM. When it runs out, the computer uses the slower disk instead.

=== storage-devices
title: Storage Devices (HDD, SSD, USB, Cloud)
card: Storage Devices
line: Where your files live when the power is off.
minutes: 8
tags: computer-basics
needs: ram-vs-rom
used: Keeping family photos on an external drive | Opening the same document on your phone and laptop | A company backing up its data every night
--- simple
**Storage** keeps your files safe when the computer is off. If RAM is your desk, storage is your cupboard.

Four kinds you'll meet:

- **HDD (hard disk):** a spinning disk. Cheap and roomy, but slower.
- **SSD:** chips with no moving parts. Much faster, and it handles bumps better.
- **USB drive:** small storage you carry in your pocket.
- **Cloud storage:** space on a company's computers that you reach over the internet, like Google Drive.

If a computer feels slow and still uses an HDD, moving to an SSD is often the biggest improvement you can make.
--- understand
| Type | Speed | Good for | Watch out for |
|---|---|---|---|
| **HDD** | Slow | Large backups | Can break if dropped |
| **SSD** | Fast | Your main drive | Costs more per GB |
| **USB drive** | Varies a lot | Moving files | Easy to lose |
| **Cloud** | Depends on your internet | Sharing, access anywhere | Needs an account and a connection |

Why is an HDD slower? It has a moving arm that must travel to the right spot on a spinning disk, like finding a song on a vinyl record. An SSD has no moving parts, so it can jump straight to the data.

**Every storage device can fail.** A common rule for anything important is **3-2-1**:

- **3** copies of the file
- on **2** different kinds of storage
- with **1** copy somewhere else, such as the cloud

Syncing isn't quite the same as a backup. If you delete a synced file on your laptop, it may be deleted from the cloud too.

**How this connects to AI:** datasets and models are big. One model can take several gigabytes, so check your free space before you download.
--- deep
Storage speed has two sides, and they matter at different times.

- **Throughput:** how much data moves per second when reading one big file. An HDD manages roughly 100 to 250 MB per second. A basic SSD manages around 500, and a modern **NVMe** SSD can manage several thousand.
- **Random access:** how quickly it can jump between many small files. An HDD may manage only a hundred or so jumps per second. An SSD can manage tens of thousands or more.

Random access explains why an SSD makes a computer feel so much quicker. Starting Windows or opening an app means reading thousands of small files.

It also matters in AI. If you train on a million small images from a slow disk, the expensive GPU may sit idle waiting for the next batch. This is called an **input bottleneck**. Teams fix it by packing many small files into a few large ones, or by loading the next batch while the current one is being processed.

Cloud providers usually offer **object storage** for this kind of data, such as Amazon S3. It's cheap and nearly unlimited, but each request takes longer than reading from a local disk. A common pattern is to keep the full dataset in object storage and copy what you need to a fast SSD before training.
--- quiz
? Why is an SSD usually faster than an HDD?
* It has no moving parts to wait for
- It's always bigger
- It uses the internet
- It's painted differently
> An HDD must move an arm to the right place on a spinning disk. An SSD can go straight to the data.
? Which plan protects your project best?
- One copy on your laptop
- Two copies in the same folder
* A copy on your laptop, one on an external drive and one in the cloud
- One copy on a USB drive
> That follows 3-2-1. If the laptop is lost or a drive fails, you still have another copy.
? What do you need to open a file that is stored only in the cloud?
- A printer
* An internet connection
- A second screen
- An HDD
> The file sits on a company's computer, so you need the internet to reach it, unless you saved a copy for offline use.
