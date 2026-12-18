=== building-a-portfolio
title: Building a Portfolio
line: Show your work, so people don't have to take your word for it.
minutes: 7
tags: career
needs: github-readme, html
used: Applying for a first job | Showing a client what you can do | Getting an internship without experience
--- simple
"I know Python" is a claim. "Here's an app I built, try it" is proof.

A **portfolio** is a small collection of your best work that anyone can look at.

A baker doesn't write "I'm good at cakes" on the shop window. They put the cakes there.

You need only three things to start:

- two or three finished projects
- a page that explains them
- a way to contact you

Finished is the important word. One small app that works is better than ten big ones that don't.
--- understand
**Choose projects that answer different questions:**

| Project | Shows that you can |
|---|---|
| A data analysis with charts | Ask good questions and explain results |
| A model with an honest test | Train and evaluate |
| An online app with AI | Build something people can use |

**Solve a real problem, even a tiny one.** Thousands of people have copied the same tutorial about the Titanic. An app that sorts your uncle's shop bills is smaller, but it's yours, and you can talk about it.

**Explain each project in six lines:**

1. What problem does it solve, and for whom?
2. What did you build?
3. A picture or a short video
4. A link to try it, and a link to the code
5. One difficult part, and how you solved it
6. What you'd improve next

Line 5 is the one that employers remember. It shows how you think.

**Where to put it:** a free page with GitHub Pages or Vercel is enough. Your name in the address is nice, but not necessary.

**How this connects to AI:** AI can now write a nice-looking demo in minutes. So a demo alone proves less than it used to. Your explanation, your tests and your choices are what make the difference.
--- deep
**Numbers make a project believable.** Compare:

- "The model is very accurate."
- "It finds 41 of 50 spam messages and wrongly marks 3 of 200 normal ones. A simple word list found 28 of 50."

The second one names the test size and a simple **baseline**. Only then can a reader judge the result.

**A good case study has this order:**

1. Problem and limits
2. Data: where from, how much, what's wrong with it
3. The simplest solution, and its result
4. What you changed, and why
5. Final result on data the model hadn't seen
6. Where it still fails

Number 6 builds trust. Every real system has weak spots, and you show that you know yours.

**Test your portfolio like a stranger:**

- Open it on a phone.
- Open it in a private window, where you aren't signed in.
- Does each link work?
- Can a friend tell you within 30 seconds what you do?

**Keep demos alive.** Free hosting may put your app to sleep or delete it. Add a short video, so a visitor sees something even when the app is down. If the demo uses a paid AI service, set a limit on requests and spending. Otherwise, a stranger can use up your money.

**Before you publish, check:**

- no API keys, including in the old Git history
- no private data, for example from a customer or a past employer
- you're allowed to use the dataset and the pictures
- tutorials and other people's code are named

**Say what AI did.** If a coding agent wrote much of the project, be open about it. Then show what you decided, tested and corrected. In an interview, you'll be asked about details, and "the AI did it" is a weak answer.
--- quiz
? Which portfolio is stronger for a beginner?
- Twenty unfinished projects
- A list of courses
* Two finished projects with clear explanations
- A long text about your dreams
> Finished work that people can open and understand is the best proof.
? Why mention where your project still fails?
- To fill the page
* It shows that you tested it honestly
- To avoid questions
- Visitors don't read it
> Every system has limits, and knowing them is a professional skill.
? What should you check before making a project public?
- That it has the most modern colours
- That it uses a large model
- That it has many files
* That it contains no keys or private data
> Look at the old Git history too, because deleted keys can still be found there.

=== github-profile
title: GitHub Profile
line: Make your profile page explain who you are in ten seconds.
minutes: 6
tags: career, git
needs: creating-github-account, github-readme
used: A link at the top of your CV | Showing your three best projects | Helping others find your work
--- simple
When you apply for a tech job, someone may open your GitHub page. They might stay for less than a minute.

Think of a shop window. People passing by look quickly and decide whether to come in. So put your best things in front and clean the glass.

Three quick steps:

1. Add a clear photo or picture and your name.
2. Write one line about yourself, such as "Learning AI engineering. I build small tools for shops."
3. **Pin** your best projects, so they appear first.

That takes 15 minutes, and your page already looks much better.
--- understand
**A README for yourself.** GitHub has a hidden trick. If you create a public repository with **exactly your username** as its name and add a README, the text appears at the top of your profile.

```
# Hi, I'm Asha

I'm learning AI engineering and building small, useful tools.

**Now:** a chatbot that answers questions about school rules
**Best project:** [Bill Sorter](https://github.com/your-name/bill-sorter)
**Tools:** Python, SQL, FastAPI
**Contact:** your LinkedIn or email address
```

Short is good. You don't need 40 logos and moving pictures.

**Pinned projects.** You can pin up to six. For each one, check:

- the name says what it does: `bill-sorter`, not `project2`
- it has a one-line description
- the README starts with a picture and a "How to run" part
- there's a link to the live version, if there is one

**Tidy up.** Old practice repositories can be made private or archived. Archiving keeps them, but shows that you no longer work on them.

**The green squares** show your activity. Don't worry about empty days, and don't make pointless commits to fill them. People who know GitHub look at the work.

**How this connects to AI:** AI models and demos often live on Hugging Face. If you have a project there, link to it from GitHub, and the other way round.
--- deep
**What an experienced person looks at.** After the README, they may open one project and check:

| Where | What it says about you |
|---|---|
| Commit messages | Whether you work in clear steps |
| Folder structure | Whether others could find their way |
| Tests | Whether you check your work |
| `requirements.txt` or `pyproject.toml` | Whether it can run on another computer |
| Issues and pull requests | Whether you work with others |

You don't need to be perfect. One project with all five is enough.

**Make it run on a new computer.** Try it: clone the repository into an empty folder and follow your own README word for word. You'll probably find a missing step.

```
git clone https://github.com/your-name/bill-sorter test-copy
cd test-copy
python -m venv .venv
```

Then activate the environment, install the requirements and start the app.

**Search your history for secrets.** A key that you deleted last month is still in an old commit. This looks through all commits for a word:

```
git log --all -p -S "API_KEY" --oneline
```

If you find a real key, replace it at the provider **first**. Cleaning the history comes afterwards, because someone may already have copied it.

**Your email address is in your commits.** Git stores it with each one. In GitHub's email settings, you can keep the address private and use a "noreply" address for commits.

**Contributions aren't counted everywhere.** Squares appear only if the commit's email address belongs to your account, and normally only for the default branch. If your squares are missing, check `git config user.email`.

**Don't buy stars or copy projects.** It's easy to notice, and it destroys trust faster than an empty profile. If you build on someone's work, fork it, name the source and describe your own part.
--- quiz
? How do you get a README at the top of your GitHub profile?
* Create a public repository with your username as its name
- Pay for a special account
- Send an email to GitHub
- Make 100 commits
> The README from that repository appears on your profile page.
? Which project name is best?
- project2-final
- test
- my-code
* bill-sorter
> A visitor should know what the project does from its name.
? You find a real API key in an old commit. What comes first?
- Deleting your account
- Writing a better README
* Replacing the key at the provider
- Waiting to see what happens
> Someone may have copied it already, so the old key must stop working.

=== linkedin-optimization
title: LinkedIn Optimization
card: LinkedIn
line: Help the right people find you and understand what you do.
minutes: 7
tags: career
needs: building-a-portfolio
used: Being found by a recruiter | Writing to someone at a company you like | Showing a project to people in your field
--- simple
**LinkedIn** is a network for work. Recruiters use it to search for people, in the same way you search for a video.

If you search for "Python cooking video" and the title says only "My video 7", you won't find it. It's the same with your profile. Use the words people search for.

Start with the line under your name, called the **headline**:

- Weak: "Student"
- Better: "Learning AI engineering | Python, SQL | Built a chatbot for school rules"

It says what you do, which tools you use and what you've made. And it's true, which matters most.
--- understand
**The parts that count most**

| Part | What to do |
|---|---|
| Photo | Clear face, quiet background, friendly |
| Headline | Role, tools, one result |
| About | Four or five short sentences |
| Featured | Links to your best projects |
| Experience | What you did, with results |
| Skills | The ones you can really explain |

**A simple "About" text:**

> I build small AI tools that save time for local businesses. My latest project reads shop bills and sorts them by month. I work with Python, SQL and FastAPI. I'm looking for an internship in Pune or online. The best way to reach me is a message here.

Who you help, what you've made, which tools, what you want, how to reach you.

**No job yet?** Add your projects. Give each one a title, a date and two lines. Volunteer work counts too, such as building a page for a club.

**Writing to someone.** Keep it short and personal:

> Hello Ravi, I read your post about testing chatbots. I tried your idea on my own project and found two wrong answers. One question: how many test questions do you use?

This works better than "Please give me a job", because it's easy to answer.

**How this connects to AI:** AI can help you improve your text, but many AI-written profiles sound the same. Write the facts yourself first. Then ask for shorter sentences, and delete anything you'd never say out loud.
--- deep
**Find the right words from real adverts.** Collect ten job adverts that you'd like. Count which skills appear most often:

```python
from collections import Counter

adverts = [
    "Python, SQL, Docker",
    "Python, RAG, SQL",
    "Python, Docker, FastAPI",
]
words = Counter(w.strip() for a in adverts for w in a.split(","))
print(words.most_common(1))  # [('Python', 3)]
```

Use the common words that are true for you, in your headline and your skills. The common ones that are missing are your learning plan.

**What to post.** You don't need to become an influencer. One honest post every week or two is plenty:

- a problem you solved this week, and how
- a mistake and what it taught you
- a small result with a number and a picture

Write for one person who is a step behind you.

**Comments often do more than posts.** A useful comment under an expert's post is read by their audience. "Great post!" isn't useful. Add an example, a question or a different experience.

**Beware of false job offers.** Warning signs:

- you have to pay for training, equipment or "registration"
- they ask for bank details, a one-time password or identity papers very early
- the talk moves quickly to a private messenger
- the salary is very high for little work
- you're asked to download and run a "test project" from an unknown person

The last one is aimed at developers. Such projects can contain harmful code, and it's easy to miss when you read through them. If you aren't sure who sent it, don't run it. Otherwise, use a throwaway virtual machine or cloud environment without any passwords, keys or private files.

Check the company on its own website and write to the address given there.

**Privacy.** You don't need to show your phone number, birthday or home address. Look at your profile while signed out to see what strangers see.
--- quiz
? Which headline helps you most?
- Student
- Looking for opportunities
* Learning AI engineering, Python and SQL, built a school chatbot
- The best programmer in India
> It contains true, searchable words and shows a result.
? A recruiter asks you to pay a fee before an interview. What is it probably?
- A normal step
- A test of your honesty
- A tax
* A scam
> Real employers don't ask you to pay for a job.
? What makes a message to a stranger more likely to get a reply?
* It's short, personal and has one clear question
- It's very long
- It's sent to 500 people
- It asks for a job in the first line
> Make it easy to answer, and show that you know who you're writing to.

=== resume-writing
title: Resume Writing
line: One page that shows what you did and why it mattered.
minutes: 7
tags: career
needs: building-a-portfolio
used: Applying for an internship | Changing to an AI job from another field | Preparing for an interview
--- simple
A **resume**, also called a CV, has one job: to get you an interview. It doesn't have to tell your whole life.

Think of a film trailer. It shows the best scenes in two minutes, so that you want to see the film.

For a beginner, **one page** is enough:

1. Name and contact, with GitHub and LinkedIn
2. Two lines about you
3. Skills
4. Projects
5. Work or volunteer experience
6. Education

If you have little work experience, put your projects above it. They're your strongest part.
--- understand
**Write results, not duties.** A simple pattern:

> **Did** something, **with** some tool, **so that** something got better.

| Weak | Strong |
|---|---|
| Responsible for data | Cleaned 12,000 sales rows with pandas and found 300 double entries |
| Made a chatbot | Built a chatbot with FastAPI that answers 40 common school questions |
| Good at teamwork | Built a club website with two classmates, using pull requests |

Use only true numbers that you can explain. "How did you measure that?" is a common question in interviews.

**Skills: only what you can talk about.** If you write "Docker", be ready for "Tell me how you used it". You can split the list honestly:

- **Confident:** Python, SQL, Git
- **Have used:** Docker, React

**Fit it to each job.** Read the advert and mark the five most important things. Move the matching projects and words to the top. This takes about ten minutes and helps more than sending the same page to 100 companies.

**Last checks:**

- Save it as a PDF, unless they ask for something else.
- Name the file `Asha-Patil-Resume.pdf`.
- Click every link.
- Ask someone else to look for mistakes.

**How this connects to AI:** ask a language model to play the employer: "Here's the advert and here's my resume. What's unclear? What would you ask me?" Use the questions to improve it. Don't let it invent experience for you.
--- deep
**A computer may read it first.** Many companies use an **applicant tracking system**, or ATS. It turns your file into text and stores it, and people can then search and filter. So the text must be easy to extract:

- one column, normal headings such as "Education"
- real text, not a picture of text
- no important details only in icons or in the page header
- common terms in both forms: "natural language processing (NLP)"

You can test it. Open the PDF, select everything and copy it into a text editor. If the order is confused there, a program may read it wrongly too.

**Hidden white keywords are a bad idea.** They become visible as soon as the text is extracted, and look like cheating. The same goes for hidden instructions to an AI.

**What recruiters often look for first:** your name, the current or last role, dates, and words that match the job. Put the strongest part in the top third of the page. Start each line with a verb: built, tested, cleaned, explained, reduced.

**Gaps and career changes.** State them simply. "2024 to 2026: cared for a family member, and completed an AI course" is enough. Experience from other fields counts if you translate it:

- A teacher explains difficult things and plans.
- A shopkeeper knows stock, customers and prices.
- A nurse works carefully under pressure and writes things down.

This knowledge is valuable in AI projects for those fields.

**Rules differ between countries.** A photo, birthday or marital status is usual in some places and unwanted in others. If you aren't sure, leave them out and look up what's normal there.

**Your data.** A resume contains a lot about you. Don't upload it to every unknown "free check" website. Before you paste it into an AI tool, remove your address and phone number.

**Keep a master copy** with everything you've done, as long as you like. For each application, choose one page from it.
--- quiz
? Which line is the strongest?
- Responsible for data
- Very hardworking person
* Cleaned 12,000 sales rows and found 300 double entries
- Knows computers
> It says what you did and gives a result that you can explain.
? You used Docker once, a year ago. What is the honest way to list it?
- Docker expert
* Under "have used", and be ready to say what you did
- As your top skill
- With five stars
> Anything on the page can become an interview question.
? How can you check whether software can read your PDF?
* Copy all its text into a text editor and look at the order
- Print it in colour
- Make the file larger
- Turn the page into a photo
> If the copied text is jumbled, use a simpler layout.

=== freelancing
title: Freelancing
line: Work for clients on your own, one project at a time.
minutes: 8
tags: career, business
needs: building-a-portfolio
used: Building a website for a local shop | Cleaning a company's spreadsheet | Setting up a chatbot for a clinic
--- simple
A **freelancer** works for different clients instead of one employer. You find the work, agree on the price, do it and send the bill.

It's like a tailor. A customer says what they need, you measure, agree on a price and a date, and then you sew.

The good side: you choose your work and your hours.

The hard side: your income changes every month, and you do everything yourself, including the office work.

You don't have to quit a job or stop studying. Many people start with **one small project** for someone they know.
--- understand
**Offer a result, not a technology.** A shop owner doesn't buy "an LLM with RAG". They buy "customers get an answer at night as well".

| You say | Client hears |
|---|---|
| "I do Python automation" | ? |
| "I turn your 200 monthly bills into one clean table" | "That saves me two days!" |

**The path of a project**

1. **Listen.** What takes time? What goes wrong? What happens today?
2. **Write it down.** One page: what you'll deliver, what isn't included, the price and the date.
3. **Take part of the money first.** 30% to 50% is common for small projects.
4. **Show it early.** Half-finished and corrected is better than finished and wrong.
5. **Hand over.** Files, access, a short guide and the final bill.

**A simple price calculation.** Say you need ₹40,000 a month and can sell 80 hours. The other hours go into finding clients, learning and paperwork.

```python
needed = 40000
costs = 8000          # internet, tools, tax advice
hours_sold = 80
print((needed + costs) / hours_sold)  # 600.0
```

So ₹600 an hour is your lower limit, before tax. Beginners often forget the unsold hours and end up with far too little.

**How this connects to AI:** small businesses hear about AI every day but don't know where to start. A person who finds one boring task and solves it reliably is worth more to them than a person with big words.
--- deep
**Stop endless extras.** A client says, "Just one more little button." Ten little buttons later, you work for free. This is called **scope creep**. Write in the agreement:

- what's included, in numbers: "five pages, two rounds of changes"
- what isn't included
- what extra work costs

Then you can say kindly, "Happy to do it. It's outside our list, so it would be ₹3,000. Shall I add it?"

**Fixed price or by the hour?**

| | Good when | Risk |
|---|---|---|
| Fixed price | The task is clear | You carry it if it takes longer |
| By the hour | The task is open | The client worries about the cost |
| Monthly fee | You look after something | Unclear how much is included |

For unclear AI projects, sell a small paid **test phase** first: "In one week, I'll test with 50 of your real documents whether this works." The result decides the next step.

**Never promise perfect AI.** Write down how you'll measure it: "At least 45 of 50 test questions answered correctly. Uncertain cases go to a person." Also agree who pays the running costs for the model, and who checks the answers.

**Put in writing:**

- who owns the code after payment
- how private data is handled and deleted
- what happens if someone stops early
- how long you'll fix mistakes for free

A short agreement in simple words is far better than none. For larger sums, ask a lawyer. Rules for tax and registration depend on your country, so ask an accountant early.

**Access and passwords.** Let the client create a separate account for you, which they can remove later. Don't collect passwords in chats. When the project ends, ask them to remove your access.

**Warning signs:** no written agreement, "you'll be paid in exposure", a big rush, or bad words about all earlier freelancers. Saying no is part of the job.

**The best source of new work** is a satisfied client. After each project, ask two things: "May I show this in my portfolio?" and "Do you know someone with the same problem?"
--- quiz
? What does a small business want to buy most?
- A large language model
* A solved problem
- Difficult words
- As many hours as possible
> Describe the result in the client's own words.
? What is scope creep?
- A computer virus
- A payment method
- A design style
* A project that keeps growing without extra pay
> A clear list of what's included protects both sides.
? A client asks, "Is the AI always right?" What is a good answer?
- "Yes, always."
- "Nobody can know."
* "No. We'll measure it on real examples and send unsure cases to a person."
- "Ask the AI."
> Honest limits and a test are more professional than a promise you can't keep.

=== personal-branding
title: Personal Branding
line: Become known for something useful.
minutes: 6
tags: career
needs: linkedin-optimization
used: Being remembered after an event | Getting asked for help with a topic you know | Clients who come to you
--- simple
What do people say about you when you aren't in the room? "Meera? She's the one who explains SQL so well." That's a **personal brand**.

It isn't a logo, and you don't need to show off. It's simply what people connect with your name.

You probably know someone like this: "For phone problems, ask Ravi." Ravi didn't plan a campaign. He helped people with the same thing again and again.

So there are two steps:

1. Choose something you want to be known for.
2. Be helpful with it, where others can see it.
--- understand
**Find your topic.** Complete this sentence:

> I help **(who)** to **(do what)** with **(how)**.

Examples:

- I help small shops to save time with simple AI tools.
- I help beginners to understand data with clear pictures.

"AI" alone is too big. "AI for dentists' appointment calls" is small, and that's why people remember it. You can change it later.

**What can I share as a beginner?** More than you think. You remember exactly what was confusing last week. An expert has forgotten it.

| You did | You can share |
|---|---|
| Fixed an error | The message, the cause, the solution |
| Finished a project | Three pictures and one lesson learned |
| Read a difficult topic | A simple drawing of it |
| Compared two tools | A small table with your result |

**Be regular, but go gently.** One useful post a week for a year is better than one a day for two weeks.

**Choose one place,** for example LinkedIn, YouTube or a blog. Do it well there before you add another.

**How this connects to AI:** AI can write endless general tips, so general tips have lost their value. What AI doesn't have is **your** experience: your project, your mistake, your numbers, your photo of the whiteboard.
--- deep
**Trust grows from small proofs.** Say what you know, how you know it and where you aren't sure:

- "I tested this on 30 documents." (clear limits)
- "This worked for me. I haven't tried it with large files." (honest)
- "I was wrong last week. Here's the correction." (rare, and strong)

Wrong claims spread quickly in AI. If you only repeat big headlines, you'll sometimes spread nonsense. Read the original source first.

**One piece of work, many forms.** Write one good article about a project. From it, you can make:

1. a short post with the main result
2. a picture with the steps
3. a five-minute talk for a local meeting
4. an answer to someone's question, with a link

That saves time, and people need to hear things more than once anyway.

**Your own place.** A platform can change its rules or close your account. Keep the originals on your own website or in a repository. Social networks then lead people there.

**Measure the right thing.** Likes feel good, but what did they change? Better signs are:

- people write to you with real questions
- someone used your guide
- you get invited, hired or recommended

**Limits protect you.**

- Don't post about customers or colleagues without asking.
- Check your contract before you write about your employer's work.
- Keep family, address and daily routes private.
- Don't answer when you're angry. Wait a day.

**Say when something is paid.** If a company gives you money or a free product, tell your readers. In many countries, the law requires it. And it protects the thing your name is built on, which is trust.

**Use AI as an editor, not as a ghost.** Let it find unclear sentences. But if your posts are written by a machine and your talks aren't, people notice the gap when they meet you.
--- quiz
? What is a personal brand?
- An expensive logo
- A famous family name
* What people connect with your name
- A type of advert
> It grows from what you do for others again and again.
? Why can a beginner share something useful?
* They still remember what was confusing
- They know everything
- Beginners have more time
- Experts aren't allowed to write
> A clear explanation from someone one step ahead is often the easiest to follow.
? Which is the best sign that your posts help?
- Many likes from strangers
- A long text
- Many hashtags
* People use your guide or ask you real questions
> Likes are nice, but real use shows real value.

=== networking
title: Networking
line: Get to know people before you need their help.
minutes: 6
tags: career
needs: personal-branding
used: Hearing about a job before it's advertised | Finding a mentor | Meeting a partner for a project
--- simple
**Networking** sounds like business cards and fake smiles. It's really just getting to know people who care about the same things.

Think of a garden. You can't plant a seed today and eat tomatoes tonight. Plant early, water a little and often, and don't pull at the plant.

Many jobs are found through someone who knows someone. But the better reason is this: learning with others is faster and more fun.

Start small. This week, do one of these:

- ask a question in an online group
- thank someone whose video helped you
- help one person who's a step behind you
--- understand
**Where to find people**

| Place | Good for |
|---|---|
| Local tech meetings | Real conversations in your city |
| Online groups on Discord, Reddit or WhatsApp | Quick questions |
| Hackathons | Building something together in a weekend |
| Open-source projects | Working with experienced people |
| Your old school or college | People who like to help you |

**At a meeting, if you're shy:**

1. Arrive early. It's easier to talk when only a few people are there.
2. Ask: "What are you working on at the moment?"
3. Listen. Ask one more question about the answer.
4. Leave kindly: "Nice to meet you. I'd like to hear the next talk."

Two good talks are better than twenty cards.

**The next day,** send a short message:

> Hello Meera, thanks for explaining how you test your models yesterday. I tried it, and it found an error at once. Here's the article I mentioned.

**Ask for something small.** Not "Can you get me a job?" but "Could you look at my resume for five minutes?" or "Which of these two projects would you show first?"

**How this connects to AI:** the field moves so fast that nobody can follow all of it. A few people who share what they've tried will save you many hours.
--- deep
**Why distant contacts matter.** Your close friends mostly know what you know. People you know only a little move in other circles, so they hear about other jobs and ideas. The sociologist Mark Granovetter described this in 1973 as "the strength of weak ties". So stay in light contact: a message every few months is enough.

**Give first, without keeping score.** Things that cost you little:

- send an article that fits someone's project
- introduce two people, after asking both
- test a friend's app and report one clear mistake
- write a public thank-you

**A good request answers four questions:**

1. Who are you, in one line?
2. Why this person?
3. What exactly do you want, and how long will it take?
4. How can they easily say no?

> I'm learning data engineering and liked your talk about broken pipelines. Could I ask you two questions by email? It's fine if you don't have time.

No reply? Write once more after a week or two. Then leave it. Silence usually means "busy".

**Keep simple notes.** Name, where you met, what they're working on and when you last spoke. A small table is enough. Keep it private, because it's information about other people.

**Finding a mentor.** "Will you be my mentor?" is a big question for a stranger. Ask one small question, use the answer and report what happened. After three or four rounds, you have a mentor, even if nobody used the word.

**Safety.** Meet people you know only from the internet in public places, and tell a friend where you are. Be careful when a new contact quickly talks about investments, asks for money or wants you to run unknown files. If you're under 18, involve a parent or teacher.

**For quiet people.** Writing counts too. Clear answers in a forum, a tidy bug report or good notes from a talk are all networking, and nobody has to enter a loud room.
--- quiz
? When is the best time to start networking?
- The day you lose your job
* Before you need something
- After you become famous
- Never
> Trust needs time to grow, so begin early and keep it small.
? Which request is easiest to answer?
- "Can you get me a job?"
- "Teach me everything about AI."
* "Which of these two projects would you show first?"
- "Please call me as soon as possible."
> It's specific, quick and needs little effort.
? Why are people you know only a little often helpful in a job search?
- They have more money
- They must help you
- They know you best
* They hear about things that your close friends don't
> They move in different circles, so their news is new to you.

=== open-source-contributions
title: Open Source Contributions
line: Help a real project, starting with something small.
minutes: 8
tags: career, git
needs: open-source-basics, pull-requests
used: Fixing a mistake in a project's instructions | Adding a missing test | Showing teamwork on your resume
--- simple
In Module 3, you learned what **open source** is: software whose code is public and can be used and improved under its licence.

Now you can take part. Your first contribution doesn't have to be code. Correcting a confusing sentence in the instructions helps everyone who reads it.

It's like a shared park. You don't need to plant a forest. Picking up one piece of litter counts.

Why do it?

- You see how real projects work.
- Experienced people read your work.
- You have public proof of teamwork.
--- understand
**Find something that fits.** Start with a tool that **you already use**. You know it, and you've probably met a problem with it. Many projects mark easy tasks with the label `good first issue`.

**Is the project friendly and alive?** Check:

- Was something changed in the last few weeks?
- Do people get answers to their issues?
- Is there a `CONTRIBUTING.md` file with rules?

**The steps:**

```
git clone https://github.com/YOUR-NAME/project.git
cd project
git switch -c fix-install-guide
git add README.md
git commit -m "Fix Windows path in install guide"
git push -u origin fix-install-guide
```

Before the first line, press **Fork** on GitHub. Make your change before `git add`. After the last line, GitHub offers to open a **pull request**.

**Ask before big changes.** Write in the issue: "I'd like to work on this. My idea is to… Is that all right?" This saves you from working for days on something nobody wants.

**A good pull request:**

- changes one thing
- says what and why, in two or three sentences
- links to the issue
- passes the project's tests

**Then wait, kindly.** Most maintainers do this in their free time. After a week or two, one friendly question is fine.

**How this connects to AI:** much of the AI world stands on open source: PyTorch, scikit-learn, Hugging Face Transformers and many more. Their documentation and examples often need help from people who still see them with fresh eyes.
--- deep
**Stay up to date with the original.** While you work, the project moves on. Connect your copy to the original, usually called `upstream`:

```
git remote add upstream https://github.com/ORIGINAL/project.git
git fetch upstream
git rebase upstream/main
```

If your branch is already online, you need `git push --force-with-lease` after a rebase. This overwrites your branch, but stops if someone else has pushed to it. Use it only on your own branch, and check whether the project prefers merging.

**A bug report that gets solved** contains:

1. what you did, in steps that can be repeated
2. what you expected
3. what happened, with the full error message
4. versions: operating system, Python, library

The most valuable part is a **minimal example**: the shortest code that still shows the problem. While making it, you'll sometimes find that the mistake was yours.

**Reviews aren't personal.** "Please rename this and add a test" is normal. Answer each comment, change what makes sense and ask if something is unclear. If your change is refused, you've still learned how the project thinks.

**AI-written contributions.** Many projects are flooded with automatic pull requests that nobody has tested. Some have rules about AI, and some don't accept it. Read the rules. If you use AI, say so, run everything yourself and be ready to explain each line. Don't report a "security hole" that you haven't confirmed.

**Security problems stay private at first.** If you find a real one, don't open a public issue. Look for a `SECURITY.md` file or the private reporting button, so the project can repair it before attackers read about it.

**Licences matter.** Don't paste code from your employer or from another project without checking that you may. Some projects ask you to sign a contributor agreement. Read it before you accept, and check your work contract too.

**On your resume,** write the result and link to it: "Added Windows instructions to project X, merged in March 2027." One accepted, useful change says more than a long list of open attempts.
--- quiz
? What is a good first contribution?
* Correcting an unclear sentence in the instructions
- Rewriting the whole project
- Changing every file's style
- Deleting old tests
> Small and useful changes are easy to review and accept.
? What should you do before starting a big change?
- Send it without a message
- Post it on every social network
* Ask in the issue whether the idea is welcome
- Open five pull requests
> A short question can save you days of work.
? You find a serious security hole in a project. What should you do?
- Describe it in a public issue
- Use it to test other websites
- Ignore it
* Report it privately in the way the project describes
> The project needs time to fix it before attackers learn about it.
