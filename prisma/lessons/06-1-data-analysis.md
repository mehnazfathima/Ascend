=== data-cleaning
title: Data Cleaning
line: Fix the mess before you trust the numbers.
minutes: 8
tags: data, pandas
needs: numpy-pandas
used: A list where one city is written five ways | Missing ages in a survey | The same customer saved twice
--- simple
Real data is messy:

| name | age | city |
|---|---|---|
| Asha | 15 | Pune |
| asha | 15 | pune |
| Ravi | | Delhi |
| Meera | 999 | Delhi |

Is Asha one person or two? How old is Ravi? Is anyone 999?

**Data cleaning** means finding and fixing problems like these.

Think of washing vegetables before you cook. Nobody enjoys it, but a great recipe can't save a dirty carrot.

People in AI have a saying: **garbage in, garbage out**.
--- understand
**The usual suspects:**

| Problem | Example | Common fix |
|---|---|---|
| Missing values | No age | Fill in, or leave the row out |
| Duplicates | One person twice | Keep one |
| Different spellings | Pune, pune, "PUNE " | Make them the same |
| Impossible values | Age 999 | Check, correct or mark as missing |
| Wrong type | "1,200" as text | Convert to a number |

**With pandas:**

```python
import pandas as pd

df = pd.DataFrame({
    "name": ["Asha", "asha", "Ravi", "Meera"],
    "age": [15, 15, None, 999],
    "city": ["Pune", "pune ", "Delhi", "Delhi"],
})

df["name"] = df["name"].str.strip().str.title()
df["city"] = df["city"].str.strip().str.title()
df = df.drop_duplicates()
df["age"] = df["age"].where(df["age"].between(0, 120))
print(df)
```

Three rows are left, and the age of 999 is now marked as missing.

**Start by looking:**

```python
df.info()               # types and missing values
print(df.describe())    # smallest, largest, average
print(df["city"].value_counts())
```

**Never change the original file.** Read it, clean it in code and save the result under a new name. Then you can repeat every step and fix mistakes.

**How this connects to AI:** people often say that most of the time in a data project goes into preparing the data. Better data usually helps more than a fancier model.
--- deep
*The Python examples on this tab continue from the Understand tab, so run those lines first.*

**Why is it missing?** The reason decides what to do:

| Reason | Example | Risk |
|---|---|---|
| By chance | A sensor failed | Low |
| Linked to something you know | Older people skip a question | Medium. Use the other columns |
| Linked to the value itself | High earners hide their income | High. Any fill will be biased |

**Dropping rows** is easy but can remove one group of people. Compare the dropped rows with the rest first.

**Filling in.** For numbers, the median. For categories, the mode or "unknown". For time series, the last known value, but never a **later** one. Also add a column that says whether it was missing:

```python
df["age_missing"] = df["age"].isna()
df["age"] = df["age"].fillna(df["age"].median())
```

**Avoid leaks.** If you fill gaps with the median of the **whole** table and split afterwards, the test data has influenced the training data. Split first, learn the median from the training part and use it for both.

**Hidden missing values.** `0`, `-1`, `999`, `"N/A"`, `"-"` and 1 January 1970 often mean "unknown". Tell pandas: `pd.read_csv(path, na_values=["-", "N/A", "999"])`. But only do that if 999 can't be a true value in any column.

**Outliers aren't always errors.** A purchase of ₹5,00,000 may be a typing mistake or your best customer. Look at the single row before you delete it. Decide the rule **before** you see how it changes your result.

**Near duplicates** are harder: "R. Kumar, 98765" and "Ravi Kumar, +91 98765". In AI datasets, a resized copy of a photo in both training and test sets makes the results look too good.

**Check automatically.** Write rules such as "age is between 0 and 120" and "id is unique", and run them every time new data arrives. Libraries such as Pandera and Great Expectations help. Also count the rows before and after each step. "We lost 40% here" is something you want to learn today and not after the launch.

**Labels can be wrong too.** Read 100 random examples yourself. It's the cheapest quality check there is.
--- quiz
? What does "garbage in, garbage out" mean?
- Computers produce rubbish
* Bad data leads to bad results
- You should delete all data
- Files must be small
> Even a great model can't fix data that's wrong.
? Someone's age is stored as 999. What is the best reaction?
- Use it as it is
- Delete the whole table
* Treat it as suspicious, and check or mark it as missing
- Change it to 99
> It can't be true. It may be a code for "unknown".
? Why shouldn't you change the original file?
* You may need to go back and repeat the steps
- Computers forbid it
- It takes too long
- It makes the file larger
> Keep the raw data safe, and save the cleaned version separately.

=== data-visualization
title: Data Visualization
line: Turn numbers into pictures that people understand.
minutes: 7
tags: data, charts
needs: data-cleaning
used: A weather app | A map of sales | Watching a model learn
--- simple
Look at these numbers: 12, 14, 13, 15, 14, 38, 15, 13.

Did you spot the strange one? In a chart, you'd see it at once: seven small bars and a tower.

**Data visualization** means showing data as pictures. Our eyes are very good at noticing shapes, heights and colours. They're bad at reading long tables.

A good chart answers **one question** quickly. If people need a minute to understand it, it isn't finished.
--- understand
**Choose the chart by the question:**

| Question | Chart |
|---|---|
| How does it change over time? | Line |
| Which is bigger? | Bar |
| How are the values spread? | Histogram |
| Are two things connected? | Scatter plot |
| What are the parts of a whole? | Stacked bar, or a pie with two or three slices |

**Why are pies risky?** We compare lengths well and angles badly. Which is larger, 22% or 25%? In a pie, you can hardly tell. In bars, you see it at once.

**Five rules:**

1. Say the message in the title: "Sales doubled in March", not "Sales".
2. Label both axes, with units.
3. Start bars at **zero**.
4. Use few colours, and only with a reason.
5. Remove everything that doesn't help.

**Why must bars start at zero?** Imagine 98 and 100. If the axis starts at 97, the second bar looks three times as tall. The numbers are right, but the picture lies. For lines, another start can be fine if it's clearly marked.

**Don't rely on colour alone.** Around 1 in 12 men and 1 in 200 women see some colours differently, most often red and green. Add labels or different shapes.

**How this connects to AI:** people draw the loss during training. A line that goes down and flattens is good. If the training line falls while the test line rises, the model is memorising.
--- deep
**The same numbers, four different stories.** In 1973, Francis Anscombe made four small datasets with nearly the same average, spread and correlation. One is a normal cloud, one is a curve, and two are dominated by a single point. Only the charts show it:

```python
import numpy as np
x = np.array([10, 8, 13, 9, 11, 14, 6, 4, 12, 7, 5])
y1 = np.array([8.04, 6.95, 7.58, 8.81, 8.33, 9.96, 7.24, 4.26, 10.84, 4.82, 5.68])
y2 = np.array([9.14, 8.14, 8.74, 8.77, 9.26, 8.10, 6.13, 3.10, 9.13, 7.26, 4.74])
print(round(float(np.corrcoef(x, y1)[0, 1]), 2), round(float(np.corrcoef(x, y2)[0, 1]), 2))  # 0.82 0.82
```

The first is a noisy line, and the second is a perfect curve. So plot before you calculate.

**What do eyes read best?** Research by Cleveland and McGill found this rough order: position on a common scale, then length, then angle, then area, then colour strength. Put your most important comparison in the first two.

**Ways to mislead,** on purpose or not:

- two y axes, scaled until the lines seem to match
- showing only the months that suit the story
- growing totals ("users ever registered"), which can never fall
- circles whose **diameter** doubles, so the area is four times as big

**Too many points.** With 100,000 dots, a scatter plot becomes a blob. Make the dots transparent, draw a density map or take a sample.

**Colour scales.** For order, use one that goes evenly from light to dark, such as viridis. The rainbow scale creates borders that aren't in the data. For values around a middle, such as a loss and a gain, use two colours that meet at a neutral one.

**Show uncertainty.** A forecast drawn as a single thin line looks certain. Add a band. For model comparisons, show the spread over several runs.

**Maps mostly show where people live.** Use "per 1,000 people" unless you want to know the total.

**Explore or explain?** While exploring, you make fifty ugly charts for yourself. To explain, you choose one and make it clear. Don't show your audience the fifty.
--- quiz
? Which chart suits the temperature over a year?
- Pie
* Line
- A table with 365 rows
- A single number
> Lines show change over time.
? Why should a bar chart start at zero?
- It looks prettier
- Computers need it
- It saves space
* Otherwise small differences look huge
> We compare the lengths of the bars, so cutting them changes the message.
? What is wrong with a chart that uses only red and green to show bad and good?
* Some people can't tell those colours apart
- Red is too bright
- Charts must be black
- Green means danger
> Add labels, symbols or different shapes.

=== matplotlib
title: Matplotlib
line: Python's classic tool for drawing charts.
minutes: 7
tags: data, charts, python
needs: data-visualization
used: A line chart for a report | Comparing models | Pictures in a science paper
--- simple
**Matplotlib** is a Python library that draws charts. Install it in your virtual environment:

```
python -m pip install matplotlib
```

Your first chart takes a few lines:

```python
import matplotlib.pyplot as plt

days = ["Mon", "Tue", "Wed", "Thu"]
visitors = [120, 150, 90, 180]

plt.plot(days, visitors)
plt.title("Visitors this week")
plt.show()
```

`plot` draws a line, and `show` opens the picture.

It's like drawing on paper: first you draw, then you add a title, and then you show it to others.
--- understand
**Other charts** change one word:

| Code | Chart |
|---|---|
| `plt.plot(x, y)` | Line |
| `plt.bar(names, values)` | Bars |
| `plt.scatter(x, y)` | Dots |
| `plt.hist(values, bins=20)` | Histogram |

**A chart you can show to people:**

```python
import matplotlib.pyplot as plt

months = ["Jan", "Feb", "Mar", "Apr"]
shop_a = [40, 45, 60, 80]
shop_b = [50, 48, 47, 45]

fig, ax = plt.subplots(figsize=(7, 4))
ax.plot(months, shop_a, marker="o", label="Shop A")
ax.plot(months, shop_b, marker="o", label="Shop B")
ax.set_title("Shop A overtook Shop B in March")
ax.set_ylabel("Sales (thousand rupees)")
ax.set_ylim(0)
ax.legend()
fig.savefig("sales.png", dpi=150, bbox_inches="tight")
plt.show()
```

**What are `fig` and `ax`?** The **figure** is the whole sheet of paper. The **axes**, `ax`, is one chart on it. This style is better once you have more than one chart.

**Save before you show.** With `plt.show()` first, the saved file may be empty.

**Several charts side by side:**

```python
fig, axes = plt.subplots(1, 2)
axes[0].bar(months, shop_a)
axes[1].bar(months, shop_b)
```

**How this connects to AI:** you'll use it to draw the loss during training, to look at examples from your data and to compare results.
--- deep
*The Python examples on this tab continue from the Understand tab, so run those lines first.*

**Two styles, one library.** `plt.title()` acts on the "current" chart. `ax.set_title()` acts on the chart you name. Mixing them is the most common cause of titles in the wrong place. In functions, take `ax` as a parameter:

```python
def draw_losses(ax, train, test):
    ax.plot(train, label="training")
    ax.plot(test, label="test")
    ax.set_xlabel("epoch")
    ax.set_ylabel("loss")
    ax.legend()

fig, ax = plt.subplots()
draw_losses(ax, [0.9, 0.6, 0.4, 0.3], [0.95, 0.7, 0.6, 0.65])
best = [0.95, 0.7, 0.6, 0.65].index(min([0.95, 0.7, 0.6, 0.65]))
ax.axvline(best, linestyle="--", color="grey")
print("best epoch:", best)
plt.close(fig)
```

**On a server without a screen,** `plt.show()` does nothing or fails. Choose the file-only mode before you draw: `matplotlib.use("Agg")`, and save to a file.

**Memory.** In a loop that makes hundreds of charts, close each with `plt.close(fig)`. Otherwise they stay in memory, and after 20 open figures you get a warning.

**Showing images:** `ax.imshow(array)`. For one channel, add `cmap="gray"`. If colours look strange, the image may come from OpenCV, which stores blue first. If it's all white, your numbers may be floats from 0 to 255, while Matplotlib expects 0 to 1 for floats.

**File types.** PNG is good for screens. SVG and PDF stay sharp at every size and suit print. With many thousands of points, they become huge.

**Hindi and other scripts.** If you see empty boxes, the font lacks those characters. Set one that has them, such as Nirmala UI on Windows or Noto Sans Devanagari, through `plt.rcParams["font.family"]`. Matplotlib doesn't always join complex letters correctly, so check the result.

**Higher-level helpers.** `df.plot()` in pandas and the **seaborn** library use Matplotlib inside. You can draw quickly with them and adjust details with `ax`. `sns.histplot(data=df, x="age", hue="city")` would take far more lines by hand.

**Make it repeatable.** Keep the code that made each chart. Six months later, someone will ask for "the same one with new data".
--- quiz
? Which command draws a bar chart?
* plt.bar
- plt.plot
- plt.hist
- plt.show
> plot draws a line, and hist shows how values are spread.
? Why should you call savefig before show?
- It's faster
* Otherwise the saved picture may be empty
- show deletes your data
- It's only a habit
> After the window is closed, the current figure may be gone.
? In fig, ax = plt.subplots(), what is ax?
- The whole sheet
- The title
- The file name
* One chart on the figure
> The figure can hold several of these.

=== plotly
title: Plotly
line: Charts you can touch, zoom and explore.
minutes: 6
tags: data, charts, python
needs: matplotlib
used: A dashboard on a website | A map you can zoom | Exploring data with a mouse
--- simple
Matplotlib makes **pictures**. **Plotly** makes charts you can **play with**. Move the mouse over a point, and you see its value. You can zoom in, or click a name to hide a line.

It's the difference between a paper map and a map on your phone.

```python
import plotly.express as px

fig = px.bar(x=["Mon", "Tue", "Wed"], y=[120, 150, 90],
             title="Visitors this week")
fig.show()
```

The chart opens in your browser or in your notebook.

Install it with `python -m pip install plotly pandas`.
--- understand
**It loves pandas tables.** Give it the table, and name the columns:

```python
import pandas as pd
import plotly.express as px

df = pd.DataFrame({
    "hours": [1, 2, 3, 4, 5, 6],
    "marks": [40, 50, 55, 70, 78, 85],
    "name": ["Asha", "Ravi", "Meera", "John", "Sara", "Anil"],
    "group": ["A", "B", "A", "B", "A", "B"],
})

fig = px.scatter(df, x="hours", y="marks", color="group",
                 hover_name="name", title="More study, better marks")
fig.show()
```

Each dot shows the student's name when you point at it.

**Useful charts:** `px.line`, `px.bar`, `px.scatter`, `px.histogram`, `px.box`, `px.pie`.

**Share it:**

```python
fig.write_html("marks.html")
```

Send the file to anyone. They only need a browser, and the chart still works.

**Plotly or Matplotlib?**

| Use Plotly for | Use Matplotlib for |
|---|---|
| Websites and dashboards | Print, reports, papers |
| Exploring with the mouse | Full control over each detail |
| Maps with details | Very quick small charts |

**How this connects to AI:** tools such as Streamlit can put Plotly charts and your model on a web page with very little code. It's a nice way to show a project.
--- deep
*The Python examples on this tab continue from the Understand tab, so run those lines first.*

**Two levels.** Plotly Express (`px`) is quick. Below it are **graph objects** (`go`), with more control. A `px` chart is an ordinary figure, so you can start with one and adjust it:

```python
fig.update_layout(yaxis_title="Marks out of 100", legend_title="Group")
fig.update_traces(marker_size=12)
fig.add_hline(y=40, line_dash="dash", annotation_text="pass")
```

**What is it really?** Your Python code creates a JSON description, and a JavaScript library called plotly.js draws it in the browser. This has two effects:

1. **The data is inside the file.** If you send someone `marks.html`, they can read every value, including columns you put in `hover_data`. Remove private data before you share it.
2. **The file is big,** several megabytes, because it contains the library. `include_plotlyjs="cdn"` makes it small, but it then needs the internet.

**Many points.** Above ten thousand or so, the browser becomes slow. `px.scatter(..., render_mode="webgl")` uses the graphics card. With millions, summarise first.

**Saving a picture:** `fig.write_image("chart.png")` needs the extra package `kaleido`, and newer versions of it also need Chrome on the computer.

**Wide or long tables.** Express prefers "long" data, with one row per measurement. If you have one column per month, change it with `df.melt(...)` first.

**Dashboards:**

| Tool | Idea |
|---|---|
| Streamlit | A simple script becomes a page. Quick to learn |
| Dash | From the makers of Plotly, with more control |
| Gradio | Best for trying out a model |

**Interaction isn't a message.** If readers must point at 40 dots to find the story, the chart hasn't told it. Write the main point in the title. Also remember that hovering doesn't work well on phones, in print, or for people who use a screen reader. Put the key numbers in the text as well.
--- quiz
? What can you do with a Plotly chart that you can't do with a saved picture?
- Look at it
* Point at it, zoom and hide parts
- Print it
- Send it by email
> The chart stays interactive in the browser.
? How can you send an interactive chart to a friend without Python?
* fig.write_html("chart.html")
- Send the .py file
- Take a photo
- It isn't possible
> Any browser can open that file.
? What should you check before sharing a Plotly HTML file?
- The colour of the title
- The size of the screen
* That the data inside contains nothing private
- That it has ten charts
> The data used for the chart is stored in the file.

=== exploratory-data-analysis
title: Exploratory Data Analysis (EDA)
card: Exploring Data (EDA)
line: Get to know your data before you use it.
minutes: 8
tags: data, pandas
needs: data-visualization, standard-deviation
used: The first day with a new dataset | Finding out why sales fell | Checking data before training a model
--- simple
You get a new dataset. What do you do first? Not a model. First, you **look around**.

**Exploratory data analysis**, or **EDA**, means getting to know your data: what's in it, what's normal, what's strange and how things are connected.

Be like a detective arriving at a scene. Don't accuse anyone yet. Walk around, look closely and write down your questions.

The name and the idea became known through the statistician **John Tukey** in the 1970s.
--- understand
**A simple plan:**

**1. What do I have?**

```python
import pandas as pd

df = pd.DataFrame({
    "city": ["Pune", "Delhi", "Pune", "Delhi", "Pune", "Pune"],
    "size": [50, 80, 65, 120, 45, 70],
    "price": [40, 90, 52, 150, 38, 400],
})
print(df.shape)
print(df.head())
print(df.dtypes)
```

**2. What's missing, what's repeated?** `df.isna().sum()` and `df.duplicated().sum()`

**3. One column at a time.** `df.describe()` for numbers, `value_counts()` for categories, and a histogram for each.

Here, a price of 400 for a size of 70 stands out. Is it a mistake or a palace?

**4. Two columns together:**

```python
print(df.groupby("city")["price"].median())
print(df[["size", "price"]].corr())
```

**5. Write down** what you found and what you'd like to know next.

**Good questions to ask:**

- Where does this data come from, and who's **not** in it?
- What does one row stand for?
- What does each column mean, and in which unit?
- Does anything look too perfect?

**How this connects to AI:** EDA tells you which features may be useful, what needs cleaning and whether the problem can be solved with this data at all. An hour here can save a week of training.
--- deep
**Split before you explore too deeply.** If you study the test data and choose features to match, your final score is no longer honest. Put the test set aside early and explore the training part.

**Correlation measures straight lines only.** A perfect curve can have a correlation of zero:

```python
import numpy as np
x = np.array([-2, -1, 0, 1, 2])
print(float(np.corrcoef(x, x ** 2)[0, 1]))  # 0.0
```

So always draw the scatter plot. `df.corr(method="spearman")` uses ranks, so it finds any steady rise or fall, and outliers disturb it less. Correlation still isn't cause.

**Look for leaks.** If a column predicts the target almost perfectly, be suspicious. "Number of reminders sent" predicts unpaid bills very well, because reminders are sent **after** people don't pay. For each feature ask: would I know this at the moment of prediction?

**The balance of classes.** If 1% of cases are fraud, accuracy won't help you, and a random split may put very few frauds in the test set. Plan a stratified split.

**Check over time.** Plot the count per day. You may discover a week without data, a new product or the day someone changed a form. Compare old and new months. If they differ, a model trained on the old ones may already be out of date.

**The danger of many questions.** Compare 100 pairs of columns, and about 5 will look "significant" at the 5% level by pure chance. What you find in EDA is an **idea**. Test it on fresh data before you announce it.

**For text and images, read and look.** No summary replaces opening 50 random examples. You'll find empty texts, wrong languages, watermarks and wrong labels.

**Tools.** `ydata-profiling` creates a long report with one command. It's a good start and a poor finish, because it can't know what your columns mean. AI assistants can write the charts for you, but don't upload private data to a service without permission.

**Finish with a short summary:** five findings, three problems and the next step. If your notebook has 80 charts and no sentence, you haven't finished.
--- quiz
? What is the goal of EDA?
- To train the final model
- To make the data larger
* To understand the data before using it
- To delete half of it
> You learn what's normal, what's strange and what to ask next.
? The correlation between two columns is 0. What can you conclude?
- They have nothing to do with each other
* There's no straight-line link, but there may be a curved one
- The data is wrong
- One causes the other
> Draw a scatter plot to see the shape.
? A column predicts the answer almost perfectly. What should you think first?
* It may contain information from after the event
- The job is done
- The computer is very fast
- Delete all other columns
> Ask whether you'd really know that value at the moment of prediction.
