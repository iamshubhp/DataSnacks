import {
  snackDatabase,
  snackCalories,
  snackRatings,
  snackPrices,
  countryAvgCalories,
} from './snackData.js';

export const LEVELS = {
  BEGINNER: { label: 'Beginner', color: '#39FF14', range: [1, 3] },
  INTERMEDIATE: { label: 'Intermediate', color: '#00F5FF', range: [4, 6] },
  ADVANCED: { label: 'Advanced', color: '#BF5FFF', range: [7, 9] },
};

export const getLevel = (lessonNum) => {
  if (lessonNum <= 3) return LEVELS.BEGINNER;
  if (lessonNum <= 6) return LEVELS.INTERMEDIATE;
  return LEVELS.ADVANCED;
};

export const lessons = [
  {
    id: 1,
    title: 'NumPy Arrays',
    emoji: '🧮',
    concept: 'numpy',
    explanation: `A **NumPy array** is like a super-powered list. While Python lists can hold anything, NumPy arrays store numbers in a compact grid — making math on huge datasets blazing fast.

Think of it like this: a regular shopping list vs. a spreadsheet column of calorie counts. NumPy works on the whole column at once, no loops needed!

We import NumPy as \`np\` (everyone does this — it's tradition 🤝).`,

    code: `import numpy as np

# Our snack calorie data as a NumPy array
calories = np.array([140, 170, 150, 90, 160, 130, 140, 120, 135, 180])

print("Array:", calories)
print("Type:", type(calories))
print("Shape:", calories.shape)
print("Data type:", calories.dtype)
print("First snack calories:", calories[0])
print("Last 3 snacks:", calories[-3:])`,

    output: `Array: [140 170 150  90 160 130 140 120 135 180]
Type: <class 'numpy.ndarray'>
Shape: (10,)
Data type: int64
First snack calories: 140
Last 3 snacks: [120 135 180]`,

    chartType: 'bar',
    chartData: snackDatabase.slice(0, 10).map((s, i) => ({
      name: s.snack_name.split(' ')[0],
      calories: s.calories,
      index: i,
    })),
    chartConfig: {
      xKey: 'index',
      yKey: 'calories',
      nameKey: 'name',
      color: '#00F5FF',
      xLabel: 'Array Index',
      yLabel: 'Calories',
    },

    quiz: {
      question: 'What does `calories.shape` return for a 1D array with 10 elements?',
      options: [
        { id: 'a', text: '(10,) — a tuple with one dimension of size 10', correct: true },
        { id: 'b', text: '10 — just the number of elements', correct: false },
        { id: 'c', text: '[10] — a list with the size', correct: false },
        { id: 'd', text: '(10, 1) — rows and columns', correct: false },
      ],
      hint: 'NumPy uses tuples to describe shape. For a flat list, there\'s only ONE dimension, so the shape has one number followed by a comma.',
    },
  },

  {
    id: 2,
    title: 'NumPy Operations',
    emoji: '⚡',
    concept: 'numpy',
    explanation: `NumPy's real superpower is **vectorized math** — operations that apply to every element at once, without a single for-loop.

Need the average rating of all snacks? One line. Max calories across 1000 snacks? One function call. This is how data scientists crunch millions of rows in milliseconds.

Key functions: \`np.mean()\`, \`np.sum()\`, \`np.min()\`, \`np.max()\`, \`np.std()\` (standard deviation).`,

    code: `import numpy as np

ratings = np.array([4.8, 4.6, 4.2, 3.9, 4.7, 4.5, 4.3, 4.4, 4.1, 4.7])

print("Mean rating:  ", np.mean(ratings))
print("Total (sum):  ", np.sum(ratings))
print("Lowest rating:", np.min(ratings))
print("Best rating:  ", np.max(ratings))
print("Std deviation:", round(np.std(ratings), 3))

# NumPy math on every element at once
boosted = ratings + 0.1
print("\\nBoosted ratings:", boosted)

# Boolean: which snacks score above 4.5?
print("Above 4.5:", ratings[ratings > 4.5])`,

    output: `Mean rating:   4.42
Total (sum):   44.2
Lowest rating: 3.9
Best rating:   4.8
Std deviation: 0.272

Boosted ratings: [4.9 4.7 4.3 4.0 4.8 4.6 4.4 4.5 4.2 4.8]

Above 4.5: [4.8 4.6 4.7 4.5 4.7]`,

    chartType: 'line',
    chartData: snackDatabase.slice(0, 10).map((s, i) => ({
      name: s.snack_name.split(' ')[0],
      rating: s.rating,
      mean: 4.42,
      index: i,
    })),
    chartConfig: {
      xKey: 'index',
      yKey: 'rating',
      nameKey: 'name',
      color: '#BF5FFF',
      meanColor: '#FFD700',
      xLabel: 'Snack Index',
      yLabel: 'Rating',
    },

    quiz: {
      question: 'What does `ratings[ratings > 4.5]` do in NumPy?',
      options: [
        { id: 'a', text: 'Returns a list of indices where rating > 4.5', correct: false },
        { id: 'b', text: 'Returns only the elements in `ratings` that are greater than 4.5', correct: true },
        { id: 'c', text: 'Raises an error — you can\'t use > inside brackets', correct: false },
        { id: 'd', text: 'Returns True/False for each element', correct: false },
      ],
      hint: 'This is called "boolean indexing". `ratings > 4.5` creates a True/False mask, and using it inside `[]` filters the array to only keep the True ones.',
    },
  },

  {
    id: 3,
    title: 'NumPy Reshape & Indexing',
    emoji: '🔀',
    concept: 'numpy',
    explanation: `NumPy arrays can be **reshaped** — like folding a long strip of data into a grid. A 1D array of 12 numbers can become a 3×4 table (3 rows, 4 columns) — same data, new structure.

**Slicing** lets you grab chunks: \`arr[start:end:step]\`. Negative indices count from the end (-1 = last element).

This is how you'd extract "the first 5 snacks" or "every other calorie value" with zero loops.`,

    code: `import numpy as np

calories = np.array([140, 170, 150, 90, 160, 130, 140, 120, 135, 180, 110, 160])

# Reshape into 3 rows × 4 columns (3 categories, 4 snacks each)
grid = calories.reshape(3, 4)
print("Reshaped (3x4):")
print(grid)

# Indexing: row 1, all columns
print("\\nRow 1 (Intermediate snacks):", grid[1])

# Slicing: first 5 snacks
print("First 5 calories:", calories[:5])

# Reverse the array
print("Reversed:        ", calories[::-1])

# Every other snack
print("Every other:     ", calories[::2])`,

    output: `Reshaped (3x4):
[[140 170 150  90]
 [160 130 140 120]
 [135 180 110 160]]

Row 1 (Intermediate snacks): [160 130 140 120]

First 5 calories: [140 170 150  90 160]
Reversed:         [160 110 180 135 120 140 130 160  90 150 170 140]
Every other:      [140 150 160 140 135 110]`,

    chartType: 'heatmap',
    chartData: [
      { row: 'Row 0', c0: 140, c1: 170, c2: 150, c3: 90  },
      { row: 'Row 1', c0: 160, c1: 130, c2: 140, c3: 120 },
      { row: 'Row 2', c0: 135, c1: 180, c2: 110, c3: 160 },
    ],
    chartConfig: {
      xKey: 'row',
      color: '#39FF14',
      xLabel: 'Row (Category)',
      yLabel: 'Calories by Column',
    },

    quiz: {
      question: 'If `arr = np.array([10, 20, 30, 40, 50])`, what does `arr[1:4]` return?',
      options: [
        { id: 'a', text: '[10, 20, 30, 40]  — from index 0 up to 4', correct: false },
        { id: 'b', text: '[20, 30, 40]  — from index 1 up to (not including) 4', correct: true },
        { id: 'c', text: '[20, 30, 40, 50]  — from index 1 to the end', correct: false },
        { id: 'd', text: '[10, 30, 50]  — every other from index 1', correct: false },
      ],
      hint: 'NumPy slicing is `[start:end]` where start is INCLUSIVE but end is EXCLUSIVE. So `[1:4]` gives you indices 1, 2, and 3 — not 4!',
    },
  },

  {
    id: 4,
    title: 'Pandas Series',
    emoji: '📊',
    concept: 'pandas',
    explanation: `A **Pandas Series** is like a NumPy array with labels. Every element has an index — by default 0, 1, 2… but you can use snack names, dates, or anything!

Think of it as a single column from a spreadsheet. You can do math on it (like NumPy), but also look things up by name: \`prices["Takis Fuego"]\`.

Pandas is built on top of NumPy, so it's just as fast — but with way more features for real data.`,

    code: `import pandas as pd

# A Series of snack prices with snack names as the index
prices = pd.Series(
    [1.99, 2.49, 1.79, 0.99, 2.29, 1.89, 1.59],
    index=["Takis Fuego", "Pocky", "Pringles",
           "Haw Flakes", "Cheetos", "Yan Yan", "Doritos"]
)

print(prices)
print("\\nCheetos price: $", prices["Cheetos"])
print("Affordable (< $2.00):")
print(prices[prices < 2.00])
print("\\nMean price: $", round(prices.mean(), 2))
print("Most expensive:", prices.idxmax())`,

    output: `Takis Fuego    1.99
Pocky          2.49
Pringles       1.79
Haw Flakes     0.99
Cheetos        2.29
Yan Yan        1.89
Doritos        1.59
dtype: float64

Cheetos price: $ 2.29
Affordable (< $2.00):
Pringles      1.79
Haw Flakes    0.99
Yan Yan       1.89
Doritos       1.59
dtype: float64

Mean price: $ 1.86
Most expensive: Pocky`,

    chartType: 'bar',
    chartData: [
      { name: 'Takis', price: 1.99 },
      { name: 'Pocky', price: 2.49 },
      { name: 'Pringles', price: 1.79 },
      { name: 'Haw Flakes', price: 0.99 },
      { name: 'Cheetos', price: 2.29 },
      { name: 'Yan Yan', price: 1.89 },
      { name: 'Doritos', price: 1.59 },
    ],
    chartConfig: {
      xKey: 'name',
      yKey: 'price',
      nameKey: 'name',
      color: '#FFD700',
      xLabel: 'Snack',
      yLabel: 'Price ($)',
    },

    quiz: {
      question: 'What makes a Pandas Series different from a plain NumPy array?',
      options: [
        { id: 'a', text: 'Series can only hold strings, not numbers', correct: false },
        { id: 'b', text: 'Series is always sorted alphabetically', correct: false },
        { id: 'c', text: 'Series has a labeled index — you can look up values by name, not just position', correct: true },
        { id: 'd', text: 'Series is slower than NumPy and only used for display', correct: false },
      ],
      hint: 'The key difference is the **index**. NumPy uses 0, 1, 2... positions. Pandas lets you use custom labels like snack names, so you can write `prices["Pocky"]` instead of `prices[1]`.',
    },
  },

  {
    id: 5,
    title: 'Pandas DataFrame',
    emoji: '🗃️',
    concept: 'pandas',
    explanation: `A **DataFrame** is the full spreadsheet — rows and columns, like an Excel table but in Python. Each column is a Series, and they all share the same row index.

You create one from a list of dictionaries (one dict per row), or from a CSV file. DataFrames are the #1 tool data scientists use every day.

Key moves: \`df.head()\` to preview, \`df.info()\` to see column types, \`df["column"]\` to grab a column, \`df.describe()\` for stats.`,

    code: `import pandas as pd

data = {
    "snack_name": ["Takis Fuego", "Pocky", "Pringles", "Haw Flakes", "Cheetos"],
    "country":    ["Mexico", "Japan", "USA", "China", "USA"],
    "calories":   [140, 170, 150, 90, 160],
    "rating":     [4.8, 4.6, 4.2, 3.9, 4.7],
    "is_spicy":   [True, False, False, False, True],
}

df = pd.DataFrame(data)

print(df)
print("\\nShape:", df.shape)
print("Columns:", list(df.columns))
print("\\nStats:")
print(df[["calories", "rating"]].describe().round(2))`,

    output: `      snack_name country  calories  rating  is_spicy
0    Takis Fuego  Mexico       140     4.8      True
1          Pocky   Japan       170     4.6     False
2       Pringles     USA       150     4.2     False
3      Haw Flakes   China       90     3.9     False
4        Cheetos     USA       160     4.7      True

Shape: (5, 5)
Columns: ['snack_name', 'country', 'calories', 'rating', 'is_spicy']

Stats:
       calories  rating
count      5.00    5.00
mean     142.00    4.44
std       29.55    0.37
min       90.00    3.90
25%      140.00    4.20
50%      150.00    4.60
75%      160.00    4.70
max      170.00    4.80`,

    chartType: 'scatter',
    chartData: snackDatabase.map(s => ({
      name: s.snack_name,
      calories: s.calories,
      rating: s.rating,
      spicy: s.is_spicy,
    })),
    chartConfig: {
      xKey: 'calories',
      yKey: 'rating',
      nameKey: 'name',
      color: '#FF006E',
      xLabel: 'Calories',
      yLabel: 'Rating',
    },

    quiz: {
      question: 'What does `df.shape` return for a DataFrame with 5 rows and 5 columns?',
      options: [
        { id: 'a', text: '25 — the total number of cells', correct: false },
        { id: 'b', text: '(5, 5) — a tuple of (rows, columns)', correct: true },
        { id: 'c', text: '[5, 5] — a list of dimensions', correct: false },
        { id: 'd', text: '5 — just the number of rows', correct: false },
      ],
      hint: '`shape` always returns a **tuple** of (rows, columns) — just like NumPy. A 5-row, 5-column DataFrame has shape (5, 5).',
    },
  },

  {
    id: 6,
    title: 'Filtering Rows',
    emoji: '🔍',
    concept: 'pandas',
    explanation: `**Filtering** is how you extract only the rows you care about. You write a condition, and Pandas gives you back a DataFrame with only the matching rows.

Multiple conditions? Use \`&\` (AND) and \`|\` (OR) — not Python's regular \`and\`/\`or\`.

This is the equivalent of "WHERE" in SQL, or using filters in Excel — except way more powerful and scriptable.`,

    code: `import pandas as pd

df = pd.DataFrame(snack_database)  # our full snack table

# Highly rated snacks
top_rated = df[df["rating"] > 4.4]
print("Highly rated snacks:")
print(top_rated[["snack_name", "rating"]])

# Spicy snacks only
spicy = df[df["is_spicy"] == True]
print("\\nSpicy snacks:")
print(spicy[["snack_name", "country", "is_spicy"]])

# Multiple conditions: spicy AND high rated
elite = df[(df["is_spicy"] == True) & (df["rating"] > 4.5)]
print("\\nSpicy elite snacks:")
print(elite[["snack_name", "rating"]])`,

    output: `Highly rated snacks:
         snack_name  rating
0       Takis Fuego     4.8
1   Pocky Chocolate     4.6
4  Cheetos Flamin Hot  4.7
5     Meiji Yan Yan     4.5
7     Pepero Almond     4.4
9   Tim Tams Original   4.7
13     Chilli Chips     4.6

Spicy snacks:
             snack_name country  is_spicy
0           Takis Fuego  Mexico      True
4    Cheetos Flamin Hot     USA      True
8    Lay's India Magic   India      True
13        Chilli Chips   Korea      True
14        Lays Masala    India      True

Spicy elite snacks:
           snack_name  rating
0         Takis Fuego     4.8
4  Cheetos Flamin Hot     4.7
13       Chilli Chips     4.6`,

    chartType: 'bar',
    chartData: snackDatabase.filter(s => s.rating > 4.4).map(s => ({
      name: s.snack_name.split(' ')[0],
      rating: s.rating,
      spicy: s.is_spicy,
    })),
    chartConfig: {
      xKey: 'name',
      yKey: 'rating',
      nameKey: 'name',
      color: '#FF6B00',
      xLabel: 'Snack',
      yLabel: 'Rating',
    },

    quiz: {
      question: 'How do you filter a DataFrame for rows where rating > 4.0 AND is_spicy is True?',
      options: [
        { id: 'a', text: 'df[df["rating"] > 4.0 and df["is_spicy"] == True]', correct: false },
        { id: 'b', text: 'df.filter(rating > 4.0, is_spicy == True)', correct: false },
        { id: 'c', text: 'df[(df["rating"] > 4.0) & (df["is_spicy"] == True)]', correct: true },
        { id: 'd', text: 'df[df["rating"] > 4.0 & df["is_spicy"] == True]', correct: false },
      ],
      hint: 'Use `&` (not `and`) for element-wise AND in Pandas, and wrap each condition in parentheses! Without the parens, Python gets confused about operator precedence.',
    },
  },

  {
    id: 7,
    title: 'GroupBy',
    emoji: '🗂️',
    concept: 'pandas',
    explanation: `**GroupBy** splits your data into groups based on a column's values, lets you apply a function to each group, and combines the results.

It's the most powerful pattern in Pandas: **Split → Apply → Combine**.

"Average calories per country?" → group by country, apply mean to calories. Done in one line. SQL users: this is your GROUP BY clause, but more flexible.`,

    code: `import pandas as pd

df = pd.DataFrame(snack_database)

# Average calories per country
country_stats = df.groupby("country")["calories"].mean().round(1)
print("Avg calories by country:")
print(country_stats.sort_values(ascending=False))

# Multiple aggregations at once
summary = df.groupby("country").agg(
    avg_rating=("rating", "mean"),
    snack_count=("snack_name", "count"),
    total_calories=("calories", "sum"),
).round(2)
print("\\nFull country summary:")
print(summary.sort_values("avg_rating", ascending=False))`,

    output: `Avg calories by country:
country
Australia    180.0
Japan        150.0
USA          150.0
Korea        132.5
Mexico       140.0
India        136.5
Germany      160.0
UK           132.0
Israel       110.0
China         90.0
Name: calories, dtype: float64

Full country summary:
           avg_rating  snack_count  total_calories
country
Australia        4.70            1           180.0
Mexico           4.80            1           140.0
Korea            4.50            2           265.0
Japan            4.55            2           300.0
...`,

    chartType: 'bar',
    chartData: countryAvgCalories().sort((a, b) => b.avg_calories - a.avg_calories),
    chartConfig: {
      xKey: 'country',
      yKey: 'avg_calories',
      nameKey: 'country',
      color: '#BF5FFF',
      xLabel: 'Country',
      yLabel: 'Avg Calories',
    },

    quiz: {
      question: 'What does `df.groupby("country")["calories"].mean()` compute?',
      options: [
        { id: 'a', text: 'The mean of ALL calories ignoring country', correct: false },
        { id: 'b', text: 'Groups rows by country, then computes the average calories within each group', correct: true },
        { id: 'c', text: 'Creates a new column called "mean" for each country', correct: false },
        { id: 'd', text: 'Returns only countries where calories is at the mean', correct: false },
      ],
      hint: 'GroupBy first **splits** the data into groups (one per unique country), then **applies** mean() to the calories column of each group separately.',
    },
  },

  {
    id: 8,
    title: 'Handling Missing Values',
    emoji: '🕳️',
    concept: 'pandas',
    explanation: `Real-world data is messy — some values are missing (\`NaN\` = "Not a Number"). Pandas has built-in tools to find and fix them.

**Detect:** \`df.isnull()\` or \`df.isna()\` — returns True where data is missing.
**Drop:** \`df.dropna()\` — removes rows with any NaN.
**Fill:** \`df.fillna(value)\` — replaces NaN with a value (like 0 or the column mean).

Choosing whether to drop or fill depends on your data — filling with the mean is common for numeric columns.`,

    code: `import pandas as pd
import numpy as np

# A snack dataset with some missing values
data = {
    "snack_name": ["Takis", "Pocky", "Pringles", "Haw Flakes", "Cheetos"],
    "calories":   [140, np.nan, 150, np.nan, 160],
    "rating":     [4.8, 4.6, np.nan, 3.9, 4.7],
}
df = pd.DataFrame(data)

print("Original DataFrame:")
print(df)
print("\\nMissing values per column:")
print(df.isnull().sum())

# Fill missing calories with the mean
mean_cal = df["calories"].mean()
df["calories"] = df["calories"].fillna(mean_cal)

# Drop rows where rating is missing
df = df.dropna(subset=["rating"])

print("\\nCleaned DataFrame:")
print(df)`,

    output: `Original DataFrame:
  snack_name  calories  rating
0      Takis     140.0     4.8
1      Pocky       NaN     4.6
2   Pringles     150.0     NaN
3  Haw Flakes     NaN     3.9
4    Cheetos     160.0     4.7

Missing values per column:
snack_name    0
calories      2
rating        1
dtype: int64

Cleaned DataFrame:
  snack_name  calories  rating
0      Takis     140.0     4.8
1      Pocky     150.0     4.6
3  Haw Flakes   150.0     3.9
4    Cheetos     160.0     4.7`,

    chartType: 'bar',
    chartData: [
      { name: 'Takis', before: 140, after: 140 },
      { name: 'Pocky', before: null, after: 150 },
      { name: 'Pringles', before: 150, after: 150 },
      { name: 'Haw Flakes', before: null, after: 150 },
      { name: 'Cheetos', before: 160, after: 160 },
    ],
    chartConfig: {
      xKey: 'name',
      yKey: 'after',
      yKey2: 'before',
      nameKey: 'name',
      color: '#39FF14',
      color2: '#FF006E',
      xLabel: 'Snack',
      yLabel: 'Calories',
    },

    quiz: {
      question: 'What does `df.isnull().sum()` tell you?',
      options: [
        { id: 'a', text: 'The total number of rows in the DataFrame', correct: false },
        { id: 'b', text: 'The number of missing values (NaN) in each column', correct: true },
        { id: 'c', text: 'Whether the DataFrame itself is null or not', correct: false },
        { id: 'd', text: 'The sum of all numeric values that are missing', correct: false },
      ],
      hint: '`isnull()` creates a True/False table (True = missing). Then `.sum()` adds up the Trues column by column — True counts as 1, so you get a count of missing values per column.',
    },
  },

  {
    id: 9,
    title: 'Merging DataFrames',
    emoji: '🔗',
    concept: 'pandas',
    explanation: `**Merging** (or joining) combines two DataFrames that share a common column — like connecting two spreadsheet tabs.

It works just like SQL JOINs:
- **inner join** — only rows that exist in BOTH tables
- **left join** — all rows from the left, matching rows from the right (NaN if no match)
- **outer join** — all rows from both tables

Use this to enrich your snack data with nutrition facts stored in a separate table.`,

    code: `import pandas as pd

snacks = pd.DataFrame({
    "snack_name": ["Takis Fuego", "Pocky", "Pringles", "Cheetos", "Yan Yan"],
    "calories":   [140, 170, 150, 160, 130],
    "rating":     [4.8, 4.6, 4.2, 4.7, 4.5],
})

nutrition = pd.DataFrame({
    "snack_name": ["Takis Fuego", "Pocky", "Pringles", "Cheetos", "Doritos"],
    "protein_g":  [2, 3, 1, 2, 2],
    "fat_g":      [8, 7, 9, 10, 7],
})

# Inner join — only snacks in BOTH tables
inner = pd.merge(snacks, nutrition, on="snack_name", how="inner")
print("Inner Join (4 snacks — Yan Yan and Doritos excluded):")
print(inner)

# Left join — keep all snacks, NaN for missing nutrition
left = pd.merge(snacks, nutrition, on="snack_name", how="left")
print("\\nLeft Join (all 5 snacks, Yan Yan gets NaN):")
print(left)`,

    output: `Inner Join (4 snacks — Yan Yan and Doritos excluded):
    snack_name  calories  rating  protein_g  fat_g
0  Takis Fuego       140     4.8          2      8
1        Pocky       170     4.6          3      7
2     Pringles       150     4.2          1      9
3      Cheetos       160     4.7          2     10

Left Join (all 5 snacks, Yan Yan gets NaN):
    snack_name  calories  rating  protein_g  fat_g
0  Takis Fuego       140     4.8        2.0    8.0
1        Pocky       170     4.6        3.0    7.0
2     Pringles       150     4.2        1.0    9.0
3      Cheetos       160     4.7        2.0   10.0
4      Yan Yan       130     4.5        NaN    NaN`,

    chartType: 'bar',
    chartData: [
      { name: 'Takis', protein: 2, fat: 8, calories: 140 },
      { name: 'Pocky', protein: 3, fat: 7, calories: 170 },
      { name: 'Pringles', protein: 1, fat: 9, calories: 150 },
      { name: 'Cheetos', protein: 2, fat: 10, calories: 160 },
    ],
    chartConfig: {
      xKey: 'name',
      yKey: 'fat',
      yKey2: 'protein',
      nameKey: 'name',
      color: '#00F5FF',
      color2: '#FF006E',
      xLabel: 'Snack',
      yLabel: 'Grams',
    },

    quiz: {
      question: 'You merge two DataFrames with `how="left"`. Table A has 10 rows, Table B has 6 matching rows. How many rows does the result have?',
      options: [
        { id: 'a', text: '6 rows — only the matches', correct: false },
        { id: 'b', text: '16 rows — all rows from both tables combined', correct: false },
        { id: 'c', text: '10 rows — all of Table A, with NaN for the 4 non-matching rows', correct: true },
        { id: 'd', text: 'It depends on the column types', correct: false },
      ],
      hint: 'A **left join** keeps ALL rows from the LEFT (first) table — all 10. The 6 matching rows from Table B fill in nicely; the 4 non-matching rows get NaN for the Table B columns.',
    },
  },
];
