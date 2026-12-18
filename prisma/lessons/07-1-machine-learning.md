=== ml-workflow
title: ML Workflow
line: The steps from a question to a working model.
minutes: 7
tags: machine-learning
needs: models-and-training
used: Predicting house prices | Finding spam | Planning an AI project at work
--- simple
Building a machine learning model is a bit like cooking for guests:

1. **What do they want to eat?** Understand the problem.
2. **Buy ingredients.** Collect data.
3. **Wash and cut.** Clean and prepare the data.
4. **Cook.** Train a model.
5. **Taste.** Test it.
6. **Serve.** Let people use it.
7. **Listen.** Did they like it? Improve it.

Beginners think that it's all about step 4. In fact, cooking is the short part. Most of the work is before and after it.
--- understand
**The same steps with a real example: will a customer leave?**

| Step | Question | Example |
|---|---|---|
| 1. Problem | What will we do with the answer? | Call customers who may leave |
| 2. Data | What do we know about them? | Orders, complaints, age of the account |
| 3. Prepare | Is it clean and useful? | Fix gaps, make features |
| 4. Split | How will we test fairly? | Keep 20% aside |
| 5. Train | Which model? | Start with a simple one |
| 6. Evaluate | Is it good enough? | Compare with a simple rule |
| 7. Use | How do people get the answer? | A list every Monday |
| 8. Watch | Does it still work? | Check the results each month |

**It's a circle, not a line.** Testing shows that something is missing, so you go back to the data. That's normal.

**Start with a baseline.** Before any model, try a simple rule: "Anyone without an order for 90 days will leave." If your model can't beat that, use the rule.

**Decide early what "good" means.** Is it worse to miss a customer who leaves, or to call one who wanted to stay? Your answer decides how you measure.

**Do you need machine learning at all?** If clear rules do the job, as with tax, write the rules. Use ML when the rules are too many or nobody knows them.

**How this connects to AI:** the same circle fits language models. Instead of training, you change the prompt, the documents or the model. But you still need a clear goal, test examples and monitoring.
--- deep
**Turn a wish into a target.** "Reduce customer loss" isn't a label. "No order in the next 60 days, predicted on the first of each month" is. Write down **when** the prediction is made and use only what's known at that moment. Most leaks start here.

**Two kinds of numbers.** The model has a metric, such as precision. The business has a goal, such as customers kept. They can disagree. A model may find exactly the people who would leave whatever you do. Only an experiment, with one group called and one not, shows whether the calls help.

**Build the whole path early.** Make a very simple model and bring it all the way to the users. You'll discover that a column isn't available in real time, or that nobody reads the list. Then improve the weakest part.

**Keep a record of each experiment:** code version, data version, settings, seed and result. A table is enough to start. MLflow and Weights & Biases do it automatically.

**Look at the mistakes.** After each round, read 50 wrong predictions and sort them into groups: "wrong label", "missing information", "very unusual case". The largest group tells you what to do next. This **error analysis** beats trying random models.

**How projects fail:**

| Reason | Protection |
|---|---|
| Nobody needed it | Talk to the users first |
| The data leaked | Question very good results |
| It was never put into use | Build the path early |
| The world changed | Monitor and retrain |
| It treated groups unfairly | Measure each group separately |

**Ask whether you should.** Who is affected if it's wrong? Can they object? Did they agree to the use of their data? For decisions about health, jobs or credit, laws may require explanations and human control.

**Know when to stop.** Going from 90 to 91 took a week. Would 92 change anything for the user? If not, ship it.
--- quiz
? What should come first in an ML project?
- Choosing the biggest model
- Buying a GPU
* Understanding the problem
- Writing the report
> If you solve the wrong problem, a good model doesn't help.
? Why do you need a baseline?
* To see whether the model is better than a simple rule
- To make training slower
- To hide bad results
- It's required by law
> If a one-line rule is just as good, use the rule.
? The model is live. Are you finished?
- Yes, forever
- Yes, if it was expensive
- No, you must delete it
* No, you need to watch whether it still works
> People and data change, so models get worse with time.

=== data-preprocessing
title: Data Preprocessing
line: Turn cleaned data into numbers a model can use.
minutes: 7
tags: machine-learning, data
needs: train-test-validation, data-cleaning
used: Turning colours into numbers | Putting age and income on one scale | Preparing photos for a model
--- simple
A model understands only numbers. But your data has words, dates and numbers of very different sizes.

**Preprocessing** translates it.

- "Red", "Green" and "Blue" become numbers.
- Age (0 to 100) and income (0 to 1,000,000) are brought to the same scale.

Imagine a judge who scores singing from 0 to 10 and dancing from 0 to 1,000. If you add them, only dancing counts. Bring both to the same scale, and it's fair.
--- understand
**Scaling numbers:**

| Method | Result | Formula |
|---|---|---|
| Min-max | Between 0 and 1 | (x − min) ÷ (max − min) |
| Standard | Average 0, deviation 1 | (x − mean) ÷ deviation |

```python
ages = [20, 30, 40]
low, high = min(ages), max(ages)
print([(a - low) / (high - low) for a in ages])  # [0.0, 0.5, 1.0]
```

**Words to numbers.** It's tempting to write Red = 1, Green = 2, Blue = 3. But then the model thinks that blue is "more" than red. Use **one-hot encoding**: one column for each colour.

| colour | red | green | blue |
|---|---|---|---|
| Red | 1 | 0 | 0 |
| Green | 0 | 1 | 0 |

When there **is** an order, such as small, medium and large, 1, 2 and 3 are fine.

**Which models need scaling?**

| Need it | Don't need it |
|---|---|
| KNN, k-means, neural networks, SVM | Decision trees, random forests |

**The golden rule: split first.** Learn the minimum, maximum or average from the **training** data only. Then use the same numbers for the test data. Otherwise the model gets a hint about the exam.

**How this connects to AI:** photos are preprocessed too. They're resized, and the colour values from 0 to 255 become numbers from 0 to 1. For text, a tokenizer turns it into numbers.
--- deep
**A pipeline prevents mistakes.** With scikit-learn, you tie the steps and the model together:

```python
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import make_pipeline
from sklearn.impute import SimpleImputer
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.linear_model import LogisticRegression

numbers = make_pipeline(SimpleImputer(strategy="median"), StandardScaler())
words = OneHotEncoder(handle_unknown="ignore")

prepare = ColumnTransformer([
    ("num", numbers, ["age", "income"]),
    ("cat", words, ["city"]),
])
model = make_pipeline(prepare, LogisticRegression(max_iter=1000))
# model.fit(X_train, y_train) learns the scaling and the model together
```

In cross-validation, every step is learned again for each fold, so nothing leaks. You also save **one** object, and the live system prepares data in exactly the same way. When training and live code differ, it's called **training-serving skew**, and it's a common, silent bug.

**New categories.** Tomorrow, a customer comes from a city you've never seen. `handle_unknown="ignore"` gives zeros in all the columns instead of an error.

**Too many categories.** One-hot with 50,000 product ids gives 50,000 columns. Options:

- group rare ones as "other"
- replace each with how often it appears
- **target encoding**: replace it with the average result. It's strong, but it leaks badly unless it's calculated within folds
- learn an embedding in a neural network

**Skewed numbers.** Take the logarithm of prices or counts before scaling. **Outliers:** one huge value squeezes everything else near 0 with min-max. `RobustScaler` uses the median and IQR.

**Unbalanced classes.** If you copy rare examples (oversampling) or create artificial ones (SMOTE), do it only in the training part, **after** the split. Otherwise copies of the same example land on both sides. Often it's simpler to give the rare class more weight or to move the decision threshold.

**Circular features.** 23:00 and 01:00 are close, but 23 and 1 aren't. Use the sine and cosine of the hour, so that midnight connects to both sides.
--- quiz
? Why bring age and income to a similar scale?
- To hide people's income
* So the larger numbers don't dominate
- To make the file smaller
- Models can't read large numbers
> For methods that measure distances, income would otherwise decide everything.
? How should you turn "Pune", "Delhi" and "Goa" into numbers?
- 1, 2 and 3
- Their number of letters
* One column for each city, with 0 or 1
- You can't
> Cities have no order, so 1, 2, 3 would suggest something false.
? From which data do you learn the average for scaling?
* Only the training data
- Only the test data
- All the data together
- Data from the internet
> Using the test data would give the model a hint about the exam.

=== feature-engineering
title: Feature Engineering
line: Create better clues for your model.
minutes: 7
tags: machine-learning, data
needs: data-preprocessing
used: Turning a birthday into an age | Price per square metre | Days since the last order
--- simple
A **feature** is one piece of information that you give to a model, such as the size of a house.

**Feature engineering** means making **new, more useful** features from what you have.

You want to guess how tired someone is. You know when they went to bed and when they got up. Neither says much alone. But "hours of sleep" says a lot, and you can calculate it.

Good features are like good clues for a detective. With the right clue, even a simple detective solves the case.
--- understand
**From raw data to clues:**

| You have | You make |
|---|---|
| Date of birth | Age |
| Price and size | Price per square metre |
| Date of order | Weekday, weekend, month |
| List of orders | Number, average amount, days since the last |
| Text of a review | Length, number of `!` |
| Two places | The distance between them |

```python
from datetime import date

order = date(2027, 1, 16)
today = date(2027, 2, 1)

features = {
    "weekend": order.weekday() >= 5,
    "month": order.month,
    "days_ago": (today - order).days,
}
print(features)  # {'weekend': True, 'month': 1, 'days_ago': 16}
```

**Where do ideas come from?** From people who know the subject. A taxi driver can tell you that rain and the end of a cricket match matter. No algorithm knows that.

**More isn't always better.** Useless features are noise. They can confuse a model and make it slower. Remove each one and see whether the result gets worse.

**The important question:** would I know this at the moment of prediction? "Number of days in hospital" can't help to decide on the first day.

**How this connects to AI:** deep learning finds features in photos and text by itself. For tables with rows and columns, which are most data in companies, features made by people still make a big difference.
--- deep
**Time windows need care.** "Average amount of the last 30 days" must be calculated for each row **as of that row's date**:

```python
orders = [(1, 100), (5, 200), (9, 900)]      # (day, amount)

def average_before(day):
    past = [a for d, a in orders if d < day]
    return sum(past) / len(past) if past else None

print([average_before(d) for d, _ in orders])  # [None, 100.0, 150.0]
```

With `<=`, the order would help to predict itself. In pandas, `shift(1)` before `rolling()` does the same job.

**Interactions.** A linear model adds effects and can't see that "hot **and** weekend" is special. Give it a combined feature. Trees find such combinations themselves, but ratios such as debt ÷ income are still hard for them.

**Which features matter?**

| Method | Good | Careful |
|---|---|---|
| Importance built into trees | Free | Prefers features with many different values |
| Permutation importance | Works with any model | Misleading if features are strongly linked |
| SHAP | Explains single predictions | Slow, and it explains the **model**, not the world |

Measure on data the model hasn't seen.

**Hidden unfairness.** You removed "religion", but postcode, name or school can give it away. These are **proxies**. Leaving out a sensitive column doesn't make a model fair. You need that information, handled carefully, to **check** whether groups are treated differently.

**Choosing on the whole dataset leaks.** If you pick the 20 features with the strongest link to the target and then split, random noise can look useful. Selection belongs inside the pipeline.

**A feature store** is a shared place where a company calculates each feature once, for training and for live use. It prevents two teams from having three definitions of "active customer". A small project doesn't need one.

**With language models,** a similar skill is called **context engineering**: choosing which information to put in front of the model. Relevant, clear and not too much. The tools are new, but the thinking is the same.
--- quiz
? What is a feature?
- A mistake in the data
* One piece of information given to the model
- The final answer
- A type of computer
> For a house, its size, age and area are features.
? Which new feature could help to predict house prices?
- The length of the owner's name
- The colour of your screen
- The row number
* The distance to the nearest station
> It's a real reason why people pay more or less.
? You want to predict today whether a patient will recover. Which feature must you NOT use?
* The date they left hospital
- Their age
- Their temperature today
- Their earlier illnesses
> You don't know it yet at the moment of prediction, so it would be a leak.

=== scikit-learn
title: Scikit-Learn
line: The standard Python toolbox for machine learning.
minutes: 8
tags: machine-learning, python
needs: train-test-validation, decision-trees
used: Your first real model | Comparing several models | Predictions from a table of data
--- simple
**Scikit-learn** gives you many machine learning models in one free Python library. You don't need to write the maths.

```
python -m pip install scikit-learn
```

Notice the two names: you install `scikit-learn` and import `sklearn`.

Every model works the same way, in three steps:

1. **Create** it: `model = DecisionTreeClassifier()`
2. **Train** it: `model.fit(X, y)`
3. **Use** it: `model.predict(X_new)`

Learn this once, and you can use dozens of models. It's like driving: once you can drive one car, you can drive nearly any.
--- understand
**A complete program.** It learns to recognise three kinds of iris flower from four measurements:

```python
from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier
from sklearn.metrics import accuracy_score

X, y = load_iris(return_X_y=True)

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y)

model = DecisionTreeClassifier(random_state=42)
model.fit(X_train, y_train)

guesses = model.predict(X_test)
print("Accuracy:", accuracy_score(y_test, guesses))
```

You'll see an accuracy above 0.9.

**What are X and y?**

- `X` is the table of features: one row per flower, one column per measurement.
- `y` is the answer for each row.

**Try another model** by changing one line:

```python
from sklearn.ensemble import RandomForestClassifier
model = RandomForestClassifier(random_state=42)
```

Everything else stays the same.

**Classifier or Regressor?** Names that end in `Classifier` predict a group. Names that end in `Regressor` predict a number. One exception is `LogisticRegression`, which is a classifier in spite of its name.

**A common error:** `Expected 2D array, got 1D array instead`. X must be a table, even for one example. Write `model.predict([[5.1, 3.5, 1.4, 0.2]])`, with double brackets.

**How this connects to AI:** for tables of data, scikit-learn is often all you need. For photos, sound and language, people use PyTorch and neural networks.
--- deep
**Cross-validation** gives a steadier result than one split:

```python
from sklearn.model_selection import cross_val_score
scores = cross_val_score(model, X_train, y_train, cv=5)
print(scores.mean().round(3), scores.std().round(3))
```

**Finding good settings:**

```python
from sklearn.model_selection import RandomizedSearchCV

search = RandomizedSearchCV(
    RandomForestClassifier(random_state=42),
    {"n_estimators": [100, 300], "max_depth": [None, 4, 8], "min_samples_leaf": [1, 3, 5]},
    n_iter=8, cv=5, random_state=42, n_jobs=-1)
search.fit(X_train, y_train)
print(search.best_params_)
```

Touch the test set **once**, at the very end. If you choose settings by the test score, it's no longer a test.

**The naming rule.** Anything learned from data ends with an underscore: `model.classes_`, `scaler.mean_`, `search.best_params_`. If you use it before `fit`, you get a `NotFittedError`.

**fit, transform, fit_transform.** Use `fit_transform` on training data and only `transform` on test data. Using `fit_transform` twice is a classic leak. A pipeline does it right for you.

**Beyond accuracy:** `classification_report(y_test, guesses)` prints precision, recall and F1 for each class. `model.predict_proba(X)` gives probabilities, but these aren't always trustworthy. Check them with a calibration curve.

**Which model first for tables?** A simple linear model as a baseline, then `HistGradientBoostingClassifier`. The second is fast, accepts missing values and is hard to beat. XGBoost and LightGBM are separate libraries with the same idea.

**Saving a model:** `joblib.dump(model, "model.joblib")`. Two warnings. Loading can run hidden code, so never open such a file from a stranger. And it may not work with another version of scikit-learn, so write down the version you used.

**Choosing the right split.** For time data, use `TimeSeriesSplit`. If one patient has several rows, use `GroupKFold`, so that the same person never appears on both sides.

**Limits.** Most of it runs on the CPU and expects the data to fit in memory. It isn't meant for deep learning.
--- quiz
? Which method trains a scikit-learn model?
- train
- learn
* fit
- predict
> fit learns from data, and predict gives answers.
? What does y usually stand for?
- The features
* The right answers
- The model
- The number of rows
> X holds the features, and y holds what you want to predict.
? Why do you keep a test set aside?
* To check the model on examples it has never seen
- To save memory
- To train it twice
- To make the data prettier
> A model could simply have memorised the training examples.
