=== binary-numbers
title: Binary Numbers
line: How a computer counts with only 0 and 1.
minutes: 9
tags: number-systems
needs: what-is-a-computer
used: Every photo, song and message on your phone | On and off switches inside a chip | Yes or no settings packed into one number
--- simple
You count with ten digits, 0 to 9. A computer counts with only two: **0 and 1**. This is called **binary**.

Why only two? Inside a chip are billions of tiny switches. A switch is easy to read when it's either off or on. Off is 0 and on is 1.

Counting in binary goes like this:

| Normal | Binary |
|---|---|
| 0 | 0 |
| 1 | 1 |
| 2 | 10 |
| 3 | 11 |
| 4 | 100 |
| 5 | 101 |

When you run out of digits, you add a new column, just as you go from 9 to 10 in normal counting. Binary simply runs out sooner.
--- understand
In normal numbers, each column is worth **10 times** the one on its right: ones, tens, hundreds. In binary, each column is worth **2 times** the one on its right: 1, 2, 4, 8, 16 and so on.

**Binary to normal.** Take `1101`:

| Column value | 8 | 4 | 2 | 1 |
|---|---|---|---|---|
| Digit | 1 | 1 | 0 | 1 |

Add the columns that have a 1: 8 + 4 + 1 = **13**.

**Normal to binary.** Take 13 and keep dividing by 2, writing down what's left over:

- 13 ÷ 2 = 6, left over **1**
- 6 ÷ 2 = 3, left over **0**
- 3 ÷ 2 = 1, left over **1**
- 1 ÷ 2 = 0, left over **1**

Read the leftovers from bottom to top: `1101`.

Python can check your answers:

```python
print(bin(13))          # 0b1101
print(int("1101", 2))   # 13
```

The `0b` at the front just means "this is binary".

**How this connects to AI:** everything an AI model sees or produces ends up as binary: words, pictures and the model itself. You won't do this by hand at work, but it explains many limits you'll meet later.
--- deep
Binary is a choice, not a law. Computers with three states have been built. Two states won because they're reliable: a slightly weak signal still clearly reads as on or off.

With **n** binary digits, you can make **2ⁿ** different values. Eight digits give 256 values, from 0 to 255.

**Negative numbers** usually use a system called **two's complement**. With 8 bits, it covers -128 to 127, and adding works with the same circuit for positive and negative numbers.

**Fractions** use columns worth a half, a quarter, an eighth and so on. Some simple decimals can't be written exactly this way, which is why `0.1 + 0.2` in Python gives `0.30000000000000004`. The usual format, **floating point**, works like scientific notation: some bits store the digits and others store the scale.

When a value is too big for its space, it **overflows**. Python's own whole numbers grow as needed, but NumPy's have a fixed size:

```python
import numpy as np
a = np.array([250], dtype=np.uint8)
print(a + np.array([10], dtype=np.uint8))   # [4]
```

250 + 10 is 260, but 8 bits stop at 255, so it wraps round to 4. There's no error message. This is a real bug in image code, where pixel values are stored in 8 bits: making a photo brighter can turn white areas black.
--- quiz
? What is binary 101 in normal numbers?
- 3
* 5
- 101
- 6
> The columns are 4, 2 and 1. There's a 1 under 4 and under 1, so 4 + 1 = 5.
? Why do computers use binary?
* Off and on are easy for tiny switches to represent
- It looks nicer
- People find it easy to read
- It was the only number system known
> Two clear states make the hardware simple and reliable.
? What comes after 11 in binary?
- 12
- 20
- 101
* 100
> 11 is three, and the next number is four, which is written 100.

=== number-systems
title: Decimal, Binary, Octal & Hexadecimal
card: Number Systems
line: Four ways to write the same number.
minutes: 10
tags: number-systems
needs: binary-numbers
used: Colour codes such as #FF5733 on websites | File permissions such as 755 on Linux | Memory addresses in error messages
--- simple
The same amount can be written in different ways, just as "five", "5" and "V" all mean the same thing.

| System | Digits it uses |
|---|---|
| **Decimal** | 0 to 9 |
| **Binary** | 0 and 1 |
| **Octal** | 0 to 7 |
| **Hexadecimal** (hex) | 0 to 9, then A to F |

Decimal is what people use every day. Binary is what computers use. Hex is a short way for people to write long binary numbers.

In hex, the letters are just extra digits: A is 10, B is 11, and so on up to F, which is 15.

You've probably seen hex already. The colour code `#FF0000` means bright red.
--- understand
The number of digits a system uses is its **base**. Each column is worth that many times the one on its right.

**One number, four ways**

| Decimal | Binary | Octal | Hex |
|---|---|---|---|
| 10 | 1010 | 12 | A |
| 15 | 1111 | 17 | F |
| 16 | 10000 | 20 | 10 |
| 45 | 101101 | 55 | 2D |
| 255 | 11111111 | 377 | FF |

**Why hex is handy.** One hex digit stands for exactly four binary digits. So you can convert in groups of four:

```
binary:  0010 1101
hex:       2    D
```

Octal does the same with groups of three.

**Hex colours.** `#FF5733` is three numbers: red `FF`, green `57` and blue `33`. In decimal that's 255, 87 and 51.

Python understands all of them:

```python
print(0xFF, 0b1111, 0o17)    # 255 15 15
print(hex(255), oct(255))    # 0xff 0o377
print(int("2D", 16))         # 45
```

**How this connects to AI:** an image model sees colours as numbers like these. Pure red is the three numbers 255, 0 and 0.
--- deep
Any number in base **b** follows the same rule: multiply each digit by b raised to its position, counting from 0 on the right.

```
0x2D = 2 × 16¹ + 13 × 16⁰ = 32 + 13 = 45
```

Converting between binary and hex is easy because 16 is 2⁴. Converting decimal isn't so neat, because 10 isn't a power of 2.

**Octal today** lives on mainly in Linux permissions. Each digit packs three yes or no answers: read (4), write (2) and execute (1). So `chmod 755` means:

- **7** = 4 + 2 + 1: the owner can read, write and run.
- **5** = 4 + 1: the group can read and run.
- **5** = 4 + 1: everyone else can read and run.

**Hex in practice** turns up wherever raw bytes are shown:

- Commit IDs in Git, such as `134c594`.
- Fingerprints of files, such as SHA-256 hashes, which are 64 hex digits long.
- Memory addresses in crash messages, such as `0x7ffe42`.

File fingerprints are useful in AI work. Large model files sometimes get damaged while downloading. If the site publishes a SHA-256 value, you can calculate your own and compare them. If even one bit is different, the two values will look completely different.
--- quiz
? In hexadecimal, what does the letter A stand for?
- 1
- 16
* 10
- 0
> After 9, hex continues with letters: A is 10, B is 11, up to F, which is 15.
? Why do programmers like hexadecimal?
* It's a short way to write binary
- Computers can't use binary
- It has fewer digits than binary
- It's the newest system
> One hex digit stands for exactly four binary digits, so long binary numbers become short.
? What colour is #FF0000?
- Blue
- White
- Green
* Red
> The three pairs are red, green and blue. Red is at its highest, FF, and the other two are 0.

=== bits-and-bytes
title: Bits & Bytes
line: The tiny units behind every file size and internet speed.
minutes: 8
tags: number-systems
needs: binary-numbers
used: Checking whether a video fits on your phone | Understanding why a 100 Mbps connection downloads 12.5 MB per second | Working out whether an AI model fits in memory
--- simple
A **bit** is a single 0 or 1. It's the smallest piece of information in a computer.

A **byte** is 8 bits together. One byte can hold one English letter.

From there, the names grow with the size:

| Name | Roughly | Example |
|---|---|---|
| **Kilobyte (KB)** | 1,000 bytes | A short text file |
| **Megabyte (MB)** | 1,000 KB | A minute of MP3 music |
| **Gigabyte (GB)** | 1,000 MB | A long video |
| **Terabyte (TB)** | 1,000 GB | A large hard disk |

Each step is about a thousand times bigger than the one before, like grams and kilograms.
--- understand
**Bits or bytes? Look at the letter b.**

- Small **b** means **bits**. Internet speeds use it: 100 M**b**ps.
- Capital **B** means **bytes**. File sizes use it: 100 M**B**.

There are 8 bits in a byte, so divide the internet speed by 8:

```
100 Mbps ÷ 8 = 12.5 MB per second
```

A 1 GB file (1,000 MB) then takes about 80 seconds at best. You're not being cheated. The two numbers use different units.

**Why does my 500 GB disk show 465 GB?** Disk makers count in steps of 1,000. Windows counts in steps of 1,024 but still writes "GB". Nothing is missing.

**What one byte can hold.** With 8 bits there are 2 × 2 × 2 × 2 × 2 × 2 × 2 × 2 = **256** different patterns, so a byte can hold a number from 0 to 255.

**How this connects to AI:** a model's size is easy to estimate. Multiply its number of parameters by the bytes used for each. A model with 1 billion parameters at 2 bytes each needs about 2 GB.
--- deep
To avoid the 1,000 or 1,024 confusion, there are separate names for the second kind:

| Steps of 1,000 | Steps of 1,024 |
|---|---|
| KB = 1,000 bytes | KiB = 1,024 bytes |
| MB = 1,000,000 bytes | MiB = 1,048,576 bytes |
| GB = 1,000,000,000 bytes | GiB = 1,073,741,824 bytes |

1,024 is used because it's 2¹⁰, a round number in binary. The gap grows with size: about 2% at KB and about 7% at GB.

**Common number types in AI**

| Type | Bits | Typical use |
|---|---|---|
| float32 | 32 | Traditional training |
| float16, bfloat16 | 16 | Modern training and running models |
| int8 | 8 | Smaller, faster models |
| int4 | 4 | Running large models on small machines |

**bfloat16** is interesting. It has the same number of bits as float16, but uses more of them for the scale and fewer for the digits. Neural networks turned out to care more about range than fine precision, so this suits training well.

Choosing types matters in data work too. A pandas table with 10 million rows storing ages as 64-bit numbers uses 80 MB for that one column. Ages fit in 8 bits, which needs only 10 MB. Changing types is often the easiest way to make a large dataset fit in memory.
--- quiz
? How many bits are in one byte?
- 2
- 10
* 8
- 100
> One byte is 8 bits, which gives 256 possible patterns.
? Your internet is 80 Mbps. About how many megabytes can you download per second?
- 80
* 10
- 640
- 8
> Mbps is megabits. Divide by 8 to get megabytes: 80 ÷ 8 = 10.
? What is the largest number one byte can hold, starting from 0?
- 8
- 100
- 1,000
* 255
> There are 256 patterns. Starting at 0, the highest is 255.

=== ascii-and-unicode
title: ASCII & Unicode
line: How letters, Hindi, and even emoji become numbers.
minutes: 8
tags: number-systems
needs: bits-and-bytes
used: Sending an emoji from an Android phone to an iPhone | A website showing Hindi, Tamil and English on one page | Fixing a file full of strange symbols
--- simple
Computers only store numbers. So how do they store the letter A? They use an agreed list that gives every character a number.

**ASCII** was an early list. It has 128 characters: English letters, digits and common symbols. In ASCII, **A is 65** and **B is 66**.

But it had no place for हिन्दी, தமிழ், 中文 or 😀.

**Unicode** solved this. It's one huge list for almost all the world's writing systems, plus emoji. Because everyone uses the same list, a message typed on one phone shows correctly on another.
--- understand
**Unicode gives each character a number**, called a code point:

| Character | Code point |
|---|---|
| A | U+0041 (65) |
| ₹ | U+20B9 |
| अ | U+0905 |
| 😀 | U+1F600 |

The first 128 match ASCII, so old English text still works.

**UTF-8 decides how to store those numbers as bytes.** It uses few bytes for common English letters and more for others:

| Character | Bytes in UTF-8 |
|---|---|
| A | 1 |
| é | 2 |
| ₹, अ | 3 |
| 😀 | 4 |

Try it in Python:

```python
print(ord("A"))                  # 65
print(chr(8377))                 # ₹
print(len("₹".encode("utf-8")))  # 3
```

**Strange symbols in your file?** If you see `â‚¹` instead of ₹, the file was saved as UTF-8 but read using a different list. The fix is to say which one to use:

```python
open("prices.csv", encoding="utf-8")
```

**How this connects to AI:** language models don't read letters. Text becomes numbers first, and Unicode is the first step.
--- deep
One character on the screen isn't always one code point. Some are built from several:

```python
print(len("नि"))   # 2: the letter न plus a vowel sign
print(len("👍🏽"))   # 2: a thumbs-up plus a skin tone
```

So "how many characters are in this text?" can have more than one correct answer. Cutting text at a fixed length can split a character in half.

There can also be two ways to write the same thing. The letter é can be one code point, or an e followed by a separate accent. They look identical but aren't equal in code. **Normalisation** fixes this:

```python
import unicodedata
clean = unicodedata.normalize("NFC", text)
```

Do this before comparing or searching text that comes from different sources.

**From bytes to tokens.** Many language models split text into **tokens**, which are common chunks of characters. Their token lists are often built from bytes and shaped mostly by English text. As a result, the same sentence may need noticeably more tokens in Hindi or Tamil than in English. More tokens means higher cost and less room for context. Newer models have improved this, but it's worth measuring if you build something for Indian languages.

Unicode also has a security side. The Cyrillic letter а looks exactly like the Latin a. Attackers have used such look-alikes to create fake website addresses.
--- quiz
? What problem did Unicode solve?
- Computers were too slow
- Files were too small
- Keyboards had too many keys
* ASCII couldn't represent most of the world's languages
> ASCII has only 128 characters. Unicode covers nearly all writing systems, and emoji.
? In ASCII, A is 65. What is C?
* 67
- 3
- 65
- 99
> The letters are in order: A is 65, B is 66 and C is 67.
? You open a file and see strange symbols instead of ₹. What is the likely cause?
- The file has a virus
- The screen is broken
* The file is being read with the wrong encoding
- The file is too large
> The bytes are fine, but the program is using the wrong list. Opening the file as UTF-8 usually fixes it.
