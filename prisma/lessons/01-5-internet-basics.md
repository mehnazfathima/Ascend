=== what-is-the-internet
title: What is the Internet?
card: The Internet
line: Billions of devices, joined so they can pass messages to each other.
minutes: 8
tags: internet
needs: types-of-computers
used: A video call with family abroad | A card payment in a shop | A chatbot answering from a faraway data centre
--- simple
The **internet** is a worldwide network of connected computers. A network is simply computers that can talk to each other.

Think of the postal system. You write an address on a letter, it passes through several post offices, and it arrives. On the internet, your message passes through several machines until it reaches the right computer.

It mostly travels through real cables, including very long ones on the ocean floor. Wi-Fi and mobile signals usually cover only the last short step to your device.

The internet and the web aren't the same thing. The **internet** is the roads. The **web** is one kind of traffic on them, along with email, video calls and games.
--- understand
**What happens when you open a website**

1. You type an address, such as `example.com`.
2. Your device looks up the number that belongs to that name.
3. Your request goes through your **router**, then your internet provider, then across other networks.
4. A **server** receives it and sends the page back.
5. Your browser puts the page together and shows it.

All of this usually takes less than a second or two.

Data doesn't travel as one big piece. It's cut into small **packets**. Each one carries the destination address, and they can take different routes. Your device puts them back in order.

Two words for speed:

- **Bandwidth:** how much data can pass per second, like the width of a road.
- **Latency:** how long one message takes, like the length of the road.

Video downloads need bandwidth. Games and video calls need low latency.

**How this connects to AI:** most AI chat tools run on distant servers. Your question travels there and the answer travels back, so they need a connection and you should think about what you send.
--- deep
The internet works because everyone follows shared rules, called **protocols**. They're stacked in layers, and each handles one problem:

| Layer | Solves | Example |
|---|---|---|
| **Application** | What the message means | HTTP, email |
| **Transport** | Getting it to the right program, reliably if needed | TCP, UDP |
| **Internet** | Finding the right machine | IP |
| **Link** | Moving bits over one connection | Wi-Fi, Ethernet |

**TCP** checks that every packet arrives and sends missing ones again. It's used for web pages and files. **UDP** skips the checking to save time. It's often used for live calls, where a late packet is useless anyway.

Nobody owns the whole internet. It's thousands of independent networks that agree to pass each other's traffic. It was designed to route around damage, so if one path fails, packets can often take another.

Distance still matters. Light in a fibre cable covers about 200 km per millisecond, so a trip from India to the US and back takes well over 100 milliseconds, however good your connection is. That's why companies place servers close to their users. When you deploy an AI app, choosing a region near your users is one of the easiest ways to make it feel faster.
--- quiz
? What is the internet?
- A single giant computer
* A worldwide network of connected computers
- A web browser
- A company
> It's many networks joined together. No single computer or company is the internet.
? Why is data split into packets?
- To make it secret
- To make it more colourful
- Because computers can only read one letter
* So small pieces can travel separately and be put back together
> Small pieces can take different routes, and only missing ones need to be sent again.
? Your video call keeps lagging, though downloads are fast. Which is likely the problem?
* High latency
- Too much storage
- A small keyboard
- Too much bandwidth
> Calls need each message to arrive quickly. You can have a wide road that's still very long.

=== browser-vs-search-engine
title: Browser vs Search Engine
line: One opens web pages. The other helps you find them.
minutes: 6
tags: internet
needs: what-is-the-internet
used: Using Chrome to open Google | Using Google inside Safari | Typing an address directly when you already know the site
--- simple
These two get mixed up all the time.

- A **browser** is an app on your device that opens web pages. Examples are Chrome, Safari, Firefox and Edge.
- A **search engine** is a website that helps you find other pages. Examples are Google, Bing and DuckDuckGo.

Think of a library. The browser is how you walk in and read the books. The search engine is the librarian who tells you which book to read.

You can use a browser without a search engine: just type the address. But you need a browser or an app to reach a search engine.
--- understand
| | Browser | Search engine |
|---|---|---|
| What is it? | An app you install | A website or service |
| Job | Opens and shows pages | Finds pages about a topic |
| Examples | Chrome, Firefox, Safari | Google, Bing, DuckDuckGo |

The confusion has a reason. The bar at the top of a browser does both jobs. Type `wikipedia.org` and it goes to the site. Type `how do plants grow` and it sends your words to a search engine.

**Search tips that help when you code**

- Put exact words in quotes: `"list index out of range"`.
- Search inside one site: `site:python.org lists`.
- Remove a word with a minus sign: `python -snake`.
- Copy the main line of an error message, without your own file names.

Results marked **Sponsored** are adverts. They may not be the best or safest link, so check the address before you click.

**How this connects to AI:** AI chat tools can also answer questions, but they can be wrong. For facts that matter, open the original source.
--- deep
A search engine does three big jobs, mostly before you type anything.

1. **Crawling.** Programs called crawlers follow links from page to page and collect what they find.
2. **Indexing.** The engine builds a huge list of which words appear on which pages, like the index at the back of a book.
3. **Ranking.** When you search, it picks matching pages and sorts them by how useful they seem.

Google's early advantage was **PageRank**, which treated a link to a page as a kind of vote, with votes from important pages counting more. Modern ranking uses many signals, including machine learning models that try to understand meaning as well as matching words.

A browser has a hard job too. It must turn code into something you can see. It reads **HTML** for the content, **CSS** for the style, and runs **JavaScript** for the behaviour. Press **F12** in most browsers to open the developer tools and see this for yourself. You'll use them a lot in the web development module.

The idea of crawl, index and rank returns later in this course. In **RAG**, you give an AI model your own documents by splitting them up, indexing them and fetching the best matches. You're building a small search engine for the model.
--- quiz
? Which of these is a browser?
- Google Search
- Wikipedia
* Firefox
- Bing
> Firefox is an app that opens web pages. The others are websites you visit with a browser.
? You know a site's exact address. What is the quickest way there?
* Type the address into the browser
- Ask a friend to search for it
- Install a new browser
- Restart your router
> If you know the address, you don't need a search engine at all.
? What does putting quotes around a search do?
- Makes it louder
- Hides your search
- Searches only for pictures
* Looks for those exact words together
> Quotes are very useful for finding an exact error message.

=== http-vs-https
title: HTTP vs HTTPS
line: One letter that decides whether others can read what you send.
minutes: 8
tags: internet, security
needs: browser-vs-search-engine
used: Logging in to your bank | Paying online | Using Wi-Fi in a café
--- simple
When your browser and a website talk, they follow a set of rules called **HTTP**.

**HTTPS** is the same thing with protection added. The S stands for secure.

- HTTP is like a **postcard**. Anyone who handles it can read it.
- HTTPS is like a **locked box**. Only you and the website can open it.

Never type a password or card number on a page that doesn't use HTTPS. Your browser helps by showing a **Not secure** warning.

One caution: HTTPS means the connection is private. It doesn't prove the website is honest. A fake shop can use HTTPS too.
--- understand
**HTTPS gives you three things**

| Protection | What it stops |
|---|---|
| **Encryption** | Others reading your data |
| **Integrity** | Others changing it on the way |
| **Authentication** | Someone else pretending to be that address |

The third works through a **certificate**. A trusted organisation confirms that whoever runs the server controls that address, and your browser checks it automatically.

**What HTTPS doesn't do**

- It doesn't mean the site is trustworthy. `paypa1-login.com` can have a valid certificate.
- It doesn't hide which site you're visiting from your internet provider.
- It doesn't protect your data once the website has it.

So read the address carefully. Attackers like addresses that look almost right.

HTTP messages are requests and answers. Each answer has a number called a **status code**. You've probably met **404**, which means the page wasn't found. **200** means it worked, and **500** means the server had a problem.

**How this connects to AI:** when your code uses an AI service, it sends HTTPS requests. Your secret key travels inside, so it must never go over plain HTTP.
--- deep
HTTPS is ordinary HTTP sent through an encrypted channel called **TLS**. It solves an interesting puzzle: how can two computers that have never met agree on a secret while others are listening?

The answer combines two kinds of encryption:

1. **Public-key methods** let the two sides agree on a shared secret in the open and check the server's identity. They're clever but slow.
2. **Symmetric encryption** then uses that shared secret for the real data. It's very fast.

This set-up is called the **TLS handshake**, and it happens each time you connect to a new site.

Each HTTP request has a **method** that says what you want. The most common are **GET**, to fetch something, and **POST**, to send something. You can see both in your browser's developer tools, under Network.

When you call an AI service from Python, it looks roughly like this:

```python
import os
import requests

response = requests.post(
    "https://api.example.com/v1/chat",
    headers={"Authorization": f"Bearer {os.environ['API_KEY']}"},
    json={"message": "Hello"},
)
print(response.status_code)
```

Notice that the key is read from the environment and isn't written in the code. Notice also that it's in a **header**, not in the address. HTTPS encrypts addresses on the way, but servers often save them in logs.
--- quiz
? What does the S in HTTPS stand for?
- Speed
* Secure
- Server
- Search
> HTTPS is HTTP with a secure, encrypted connection.
? A site uses HTTPS. What can you be sure of?
- The shop is honest
- The prices are fair
- The site has no mistakes
* Others on the network can't easily read what you send
> HTTPS protects the connection. It says nothing about whether the people behind the site are honest.
? A page shows the code 404. What does it mean?
* The page wasn't found
- Your password is wrong
- Your computer has a virus
- The page is loading
> The server answered, but it has nothing at that address. Check the link for a mistake.

=== ip-address
title: IP Address
line: The number that lets other computers find yours.
minutes: 8
tags: internet
needs: what-is-the-internet
used: Your router giving an address to each phone in the house | A website guessing which city you're in | Opening your own app at 127.0.0.1 while you build it
--- simple
Every device on a network has an **IP address**. It's a number that tells other computers where to send things, like a home address for letters.

It often looks like this:

```
192.168.1.10
```

That's four numbers with dots between them. Each one can be from 0 to 255.

When you open a website, your request carries your IP address, so the website knows where to send the page. It can also give a rough idea of your area, but not your exact house.
--- understand
**Two versions**

| | IPv4 | IPv6 |
|---|---|---|
| Looks like | `192.168.1.10` | `2001:db8::1` |
| How many | About 4.3 billion | An enormous number |

There are more devices than IPv4 addresses, which is the reason IPv6 was created. Both are in use today.

**Public and private addresses**

- Your router has a **public** address, which the internet sees.
- Inside your home, each device gets a **private** address, often starting with `192.168`.

It's like an office with one phone number and many extensions. The router remembers who asked for what and passes each answer to the right device.

Most home addresses are **dynamic**, so they can change. Servers usually have a **static** address that stays the same.

One address to remember is `127.0.0.1`, also called **localhost**. It always means "this computer".

**How this connects to AI:** when you run an AI app on your laptop, you'll open it at an address like `http://127.0.0.1:8000`. Only your own computer can see it.
--- deep
An IPv4 address is really one 32-bit number, split into four 8-bit parts so people can read it. That's why each part stops at 255, the largest value 8 bits can hold. IPv6 uses 128 bits.

The trick that lets many devices share one public address is **NAT**, network address translation. The router rewrites the address on packets as they leave, and uses a table to reverse it when answers return. A side effect is that outside computers normally can't start a connection to your laptop, so an app running on it isn't reachable from the internet by default.

An address finds the machine, but a machine runs many programs. A **port** picks the program. Think of a building and a flat number. Some ports have standard uses:

| Port | Used for |
|---|---|
| 80 | HTTP |
| 443 | HTTPS |
| 22 | SSH (remote control of servers) |
| 5432 | PostgreSQL database |

So `127.0.0.1:8000` means port 8000 on this computer.

A detail that confuses many beginners: a program listening on `127.0.0.1` accepts only connections from the same computer. One listening on `0.0.0.0` accepts connections from other machines too. When an app works on your laptop but can't be reached inside Docker or on a server, this is often the cause.
--- quiz
? What is an IP address for?
* Telling other computers where to send data
- Storing your photos
- Making the screen brighter
- Keeping your password
> It works like a postal address, so answers can find their way back to your device.
? What does 127.0.0.1 mean?
- Google's server
- Your neighbour's router
* This computer itself
- The first website ever made
> It's also called localhost. Developers use it to test apps on their own machine.
? Why was IPv6 created?
- IPv4 was too colourful
* There weren't enough IPv4 addresses
- IPv4 only worked on phones
- To make websites free
> About 4.3 billion addresses isn't enough for all the devices in the world.

=== dns
title: DNS
line: The internet's phone book, turning names into numbers.
minutes: 8
tags: internet
needs: ip-address
used: Typing a website name instead of a number | Connecting your own domain to your website | A whole site vanishing because of one wrong setting
--- simple
People remember names. Computers use numbers. **DNS** connects the two.

DNS stands for **Domain Name System**. When you type `example.com`, your computer asks DNS, "What's the IP address for this name?" DNS answers with the number, and your browser goes there.

It works like the contacts on your phone. You tap "Mum", and the phone dials the number for you.

This happens every time you visit a new site, and it usually takes a tiny fraction of a second.
--- understand
**Reading a domain name.** Take `blog.example.com` and read it from right to left:

| Part | Name | Meaning |
|---|---|---|
| `.com` | Top-level domain | The ending |
| `example` | Domain | The name someone registered |
| `blog` | Subdomain | A section the owner created |

This helps you spot fake sites. `yourbank.com.login-check.net` belongs to `login-check.net`, not to your bank. Look at the part just before the final ending.

**Common DNS records**

| Record | Says |
|---|---|
| **A** | This name goes to this IPv4 address |
| **AAAA** | This name goes to this IPv6 address |
| **CNAME** | This name is another name for that one |
| **MX** | Send email for this name here |
| **TXT** | Extra text, often used to prove you own the name |

Answers are remembered for a while, which is called **caching**. That's why a change to a domain can take from minutes to a day or two to reach everyone.

**How this connects to AI:** when you put your AI app online with your own domain, you'll set one or two of these records.
--- deep
No single computer knows every name. The job is split up, and a lookup can go through several steps:

1. Your device checks its own **cache**.
2. If it has no answer, it asks a **resolver**, usually run by your internet provider or a public service such as `8.8.8.8` (Google) or `1.1.1.1` (Cloudflare).
3. The resolver asks a **root** server, "Who handles .com?"
4. It asks the **.com** server, "Who handles example.com?"
5. It asks that domain's **authoritative** server, which gives the final address.

Each answer has a **TTL**, time to live, which says how many seconds it may be cached. Before moving a website, people lower the TTL in advance so the change spreads faster.

You can watch a lookup yourself:

```bash
nslookup example.com
```

DNS was designed in the 1980s, when the internet was small and friendly, so normal lookups aren't encrypted. Newer options such as **DNS over HTTPS** hide them from others on your network.

When a website is down, a useful check is to try its IP address, or to ask a different resolver. If the server responds but the name doesn't resolve, the problem is DNS. Some of the largest internet outages have come from DNS mistakes rather than broken servers.
--- quiz
? What does DNS do?
- Protects you from viruses
- Makes websites look nice
- Stores your emails
* Turns website names into IP addresses
> You use the name, and DNS finds the number that computers need.
? Who controls shop.example.com?
* The owner of example.com
- The owner of shop.com
- Anyone who wants it
- Your internet provider
> Read from the right. The registered domain is example.com, and its owner creates subdomains such as shop.
? You update your website's DNS, but some friends still see the old site. Why?
- Their screens are old
- The internet is full
* Their devices or providers still remember the old answer
- DNS works only at night
> Answers are cached for a while. Once the cache expires, they'll see the new site.

=== cloud-computing-basics
title: Cloud Computing Basics
card: Cloud Computing
line: Renting someone else's computers, and paying for what you use.
minutes: 9
tags: internet, cloud
needs: what-is-the-internet
used: Opening your photos on any device | A shopping site adding servers for a big sale | Renting a GPU for a few hours to train a model
--- simple
**The cloud** means using computers that belong to someone else, over the internet.

Think of electricity. You don't build a power station at home. You plug in and pay for what you use. Cloud computing does the same for computers.

You already use it. Gmail, Google Drive and Netflix all run on computers in big buildings called **data centres**.

Your files aren't floating in the sky. They're on real machines in a real place. You just don't have to look after them.
--- understand
**Three levels of service.** Think about getting a pizza:

| Level | You get | Pizza version | Example |
|---|---|---|---|
| **IaaS** (infrastructure) | A bare computer to set up | Rent a kitchen | Amazon EC2 |
| **PaaS** (platform) | A place to run your code | Pizza base ready, add toppings | Vercel, Render |
| **SaaS** (software) | A finished app | Pizza delivered | Gmail, Canva |

The higher the level, the less you manage, and the less you can change.

**Why people use it**

- Start in minutes with no hardware to buy.
- Grow or shrink when you need to.
- Pay only for what you use.

**What to watch**

- Bills can grow quickly if you forget to switch something off.
- You depend on the internet and on the provider.
- You're trusting someone else with your data.

The largest providers are Amazon Web Services (AWS), Microsoft Azure and Google Cloud.

**How this connects to AI:** a powerful GPU can cost more than a car. Renting one for an hour may cost a few hundred rupees or less. Free tools such as **Google Colab** even let you try one at no cost, within limits.
--- deep
The cloud is possible because of **virtualisation**. One powerful physical server is divided into many **virtual machines**, each behaving like a separate computer. You rent a slice, and your neighbour rents another, without seeing each other.

A further step is **serverless**. You upload a function, and the provider runs it only when someone calls it. There are still servers, but you don't manage them. The trade-off is the **cold start**: after a quiet period, the first request is slower because the environment must start again. This matters for AI, since loading a large model can take many seconds.

Responsibility is shared. The provider protects the buildings, hardware and network. **You** are responsible for your passwords, your settings and your data. Many cloud leaks have come from customers leaving storage open to the public, not from someone breaking into the provider.

Before your first cloud project, do these four things:

1. Turn on two-step verification.
2. Set a **budget alert**.
3. Never put access keys in your code or on GitHub. Automated programs search for them and can run up a huge bill within hours.
4. When you finish, **delete** what you made. Stopping a machine may still leave you paying for its disk.

Cloud isn't always the cheaper choice. For steady, heavy use over years, owning hardware can cost less. The cloud is strongest when your needs change or you're just starting.
--- quiz
? What is the cloud?
- A type of weather app
* Other people's computers that you use over the internet
- A hard disk in your laptop
- A kind of Wi-Fi
> The machines are real and sit in data centres. You reach them through the internet.
? Gmail is an example of which level?
- IaaS
- PaaS
- None of them
* SaaS
> It's a finished app. You just use it, with nothing to install or manage on a server.
? You rent a cloud GPU for practice. What should you do when you finish?
* Shut it down and delete what you don't need
- Leave it on in case you return
- Share the password with friends
- Turn off your laptop's Wi-Fi
> You pay while it exists, even if you aren't using it. Closing your laptop doesn't stop it.
