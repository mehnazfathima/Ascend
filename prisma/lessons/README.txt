HOW TO EDIT LESSONS

Each .md file here is one section of a module (01-2 = module 1, section 2).
After editing, run:  npx tsx prisma/seed.ts

Each lesson looks like this:

=== lesson-slug                 (the web address: /learn/lesson-slug)
title: Full title
card: Short name on the card    (optional)
line: One sentence under the title
minutes: 8
tags: computer-basics
needs: other-lesson-slug        (optional, separate with commas)
used: Example one | Example two | Example three
--- simple
Text for the Simple tab.
--- understand
Text for the Understand tab.
--- deep
Text for the Deep dive tab.
--- quiz
? The question
- Wrong answer
* Right answer
- Wrong answer
- Wrong answer
> Why the right answer is right.

Every lesson needs exactly 3 questions with 4 answers each.
A new lesson also needs its place in prisma/curriculum.ts.

These files are the master copy: running the seed replaces changes made to
these lessons in /admin.
