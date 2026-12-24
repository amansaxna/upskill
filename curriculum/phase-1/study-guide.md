# Phase 1 Beginner's Study Guide

> **How to read this guide:** This document assumes you have **zero prior knowledge** of SQL pipelines, Machine Learning, Embeddings, or PyTorch. Every module explains *what* it is, *why* startups care about it, *what* each chapter and sub-chapter means in plain English, the exact sequential terms to learn, and a concrete worked example to walk through.

---

# Module 1.0: Advanced SQL & Production Data Pipelines `[Primary]`

### What is the idea behind it?
Before any AI or Machine Learning model can make a prediction, it needs clean, reliable data. In the real world, data arrives messy—duplicate rows, missing dates, broken formats, and random text. This module teaches you how to store, clean, validate, and query messy data using **PostgreSQL** (the industry-standard database) and Python.

### Why is it required?
A famous rule in AI is **"Garbage In, Garbage Out."** Even the smartest AI model will give wrong answers if you feed it duplicate or corrupted data. As a Forward Deployed Engineer (FDE) or AI Engineer, 50% of your job is plugging into messy company databases and making the data trustworthy.

### What do we cover?
1. Designing clean database tables and making queries fast.
2. Writing advanced SQL queries to analyze trends and remove duplicates.
3. Building a "bouncer" (validation layer) that catches bad data before it enters your system.

### What are the basics you need first?
Know what a **table** (like an Excel sheet), a **row** (one record), a **column** (one field), and basic `SELECT`, `WHERE`, and `JOIN` queries are.

---

## Chapter 1.0.1: PostgreSQL Schema Design & Query Performance
**Chapter Definition:** This chapter is about organizing your database like a well-labeled warehouse so you don't lose data and can find any record in milliseconds instead of minutes.

### Sub-Chapter 1.0.1a — Data Modeling
* **Definition:** Deciding how to split your data into tables and what data type each column should hold (numbers, text, dates, or flexible JSON).
* **Sequential Items to Learn:**
  1. **Raw vs. Clean Tables:** Keeping an untouched copy of incoming data (`raw_events`) separate from your cleaned table (`clean_events`).
  2. **Primary Key (`PRIMARY KEY`):** A unique ID for every row (like an order ID).
  3. **Foreign Key (`FOREIGN KEY`):** A link connecting one table to another (like linking an order to a customer).
  4. **`JSONB`:** A special PostgreSQL column type that stores flexible JSON objects (useful when incoming data changes shape).
  5. **`TIMESTAMPTZ`:** Storing dates *with* time zones so you never mix up IST, UTC, and EST.

### Sub-Chapter 1.0.1b — Indexing Basics
* **Definition:** An index is like the index at the back of a textbook. Instead of reading all 500 pages (rows) to find a topic, the database jumps straight to the exact page.
* **Sequential Items to Learn:**
  1. **Sequential Scan:** Reading every single row in a table (slow on big tables).
  2. **B-Tree Index:** The default index; great for exact matches (`WHERE user_id = 42`) and ranges (`WHERE created_at > '2026-01-01'`).
  3. **GIN Index:** A specialized index used for searching inside `JSONB` columns or full-text search.
  4. **Composite Index:** An index on two or more columns together (order matters!).

### Sub-Chapter 1.0.1c — Query Diagnostics
* **Definition:** Learning how to ask PostgreSQL *"Why is my query slow?"* and reading its answer.
* **Sequential Items to Learn:**
  1. **`EXPLAIN ANALYZE`:** A command you put in front of any SQL query to see the exact steps and milliseconds PostgreSQL took to run it.
  2. **Index Scan vs. Seq Scan:** Checking whether your index was actually used.
  3. **N+1 Query Problem:** Accidentally running 1,000 tiny queries in a loop instead of 1 smart `JOIN` query.

---

## Chapter 1.0.2: Analytical SQL & Deduplication
**Chapter Definition:** This chapter teaches you how to answer complex business questions (like *"What is the 7-day rolling average of errors?"*) and remove duplicate records directly inside SQL.

### Sub-Chapter 1.0.2a — Common Table Expressions (CTEs)
* **Definition:** A way to break a giant, confusing SQL query into clean, named, step-by-step building blocks using the `WITH` keyword.
* **Sequential Items to Learn:**
  1. **`WITH` clause syntax** (creating a temporary named result).
  2. **Chaining multiple CTEs** (Step 1: filter → Step 2: group → Step 3: final select).

### Sub-Chapter 1.0.2b — Window Functions
* **Definition:** Normally, `GROUP BY` squishes multiple rows into one summary row. A **Window Function** lets you calculate totals, rankings, or comparisons *across* rows while keeping every individual row visible.
* **Sequential Items to Learn:**
  1. **`OVER (...)`:** The keyword that turns a function into a window function.
  2. **`PARTITION BY`:** Grouping rows into mini-buckets (e.g., per customer).
  3. **`ORDER BY`:** Sorting rows inside each bucket (e.g., by date).
  4. **`ROW_NUMBER()`, `RANK()`, `DENSE_RANK()`:** Numbering rows inside each bucket.
  5. **`LAG()` and `LEAD()`:** Looking at the previous row's or next row's value (great for calculating day-over-day change).

### Sub-Chapter 1.0.2c — Production Deduplication
* **Definition:** Real-world APIs and webhooks often send the exact same event twice. Deduplication ensures you don't double-count revenue or create duplicate tickets.
* **Sequential Items to Learn:**
  1. **Idempotency:** Designing an operation so running it twice gives the exact same result as running it once.
  2. **`INSERT ... ON CONFLICT DO UPDATE` (Upsert):** Telling PostgreSQL: *"Insert this row; if the ID already exists, just update it instead of crashing."*
  3. **Deduplicating with `ROW_NUMBER()`:** Keeping only `row_num = 1` (the latest record per ID).

---

## Chapter 1.0.3: Defensive Ingestion & Schema Validation
**Chapter Definition:** This chapter teaches you how to inspect incoming data in Python *before* saving it to PostgreSQL, so one bad row doesn't crash your entire pipeline.

### Sub-Chapter 1.0.3a — Data Hygiene
* **Definition:** Anticipating the most common ways real-world data breaks.
* **Sequential Items to Learn:**
  1. Handling `NULL` / `None` / empty strings (`""`).
  2. Standardizing messy text (trimming whitespace, lowercasing emails).
  3. Parsing inconsistent date formats into ISO-8601 (`YYYY-MM-DD`).

### Sub-Chapter 1.0.3b — Strict Validation Layer
* **Definition:** Writing a strict rulebook (schema) in Python that every incoming row must pass.
* **Sequential Items to Learn:**
  1. **Pydantic (`BaseModel`):** Checking one row/JSON object at a time (e.g., `amount` must be a positive float).
  2. **Pandera:** Checking an entire Pandas DataFrame at once.
  3. **Quarantine Table (`quarantine_rows`):** Saving rejected rows alongside the exact error message so engineers can inspect them later without losing data.

### Worked Example — Module 1.0
> **Scenario:** Your startup receives customer support events from a webhook. Sometimes the webhook fires twice for the same `ticket_id`, and sometimes `priority` is missing.
>
> **Step 1 (Validate in Python with Pydantic):**
> If a row has `ticket_id: "T-101"` and `priority: None`, Pydantic rejects it and inserts it into `quarantine_rows` with `error = "priority is required"`.
>
> **Step 2 (Deduplicate in SQL with a CTE + Window Function):**
> ```sql
> WITH ranked_tickets AS (
>     SELECT
>         ticket_id,
>         status,
>         updated_at,
>         ROW_NUMBER() OVER (
>             PARTITION BY ticket_id
>             ORDER BY updated_at DESC
>         ) AS rn
>     FROM raw_events
> )
> SELECT ticket_id, status, updated_at
> FROM ranked_tickets
> WHERE rn = 1;
> ```
> **What just happened?** Even if `T-101` arrived 3 times, `ROW_NUMBER()` numbered the newest one as `1`, and `WHERE rn = 1` kept only the latest clean record.

---

# Module 1.1: Classical ML vs. LLMs & Asymmetric Error Costs `[Primary]`

### What is the idea behind it?
Not every AI problem needs a giant, expensive LLM like GPT or Gemini. **Classical Machine Learning** (models like Logistic Regression or LightGBM) can classify structured data (like spam, fraud, or support urgency) in **2 milliseconds for nearly $0**. This module teaches you how to build a classical ML model, tune it for real-world risk, and benchmark it against a local Small Language Model (SLM) and a Cloud LLM.

### Why is it required?
Startups burn huge amounts of money calling LLMs for simple classification tasks. Knowing when to use Classical ML vs. a local SLM vs. a Cloud LLM—and proving it with a benchmark table—makes you immediately valuable.

### What do we cover?
1. How to split data safely without "cheating" (data leakage).
2. Turning text and tables into numbers a model can learn from.
3. Measuring errors when one type of mistake is much more dangerous than another.
4. Benchmarking Classical ML vs. Local SLM vs. Cloud LLM.

### What are the basics you need first?
Basic Python (lists, dictionaries, functions) and understanding what a spreadsheet/table looks like in **Pandas**.

---

## Chapter 1.1.1: The ML Lifecycle & Data Leakage
**Chapter Definition:** How to train a model fairly and test it honestly, just like a teacher who doesn't give students the exact exam questions to memorize beforehand.

### Sub-Chapter 1.1.1a — Splitting Data Properly
* **Definition:** Dividing your dataset into separate buckets so you can measure how well the model performs on *unseen* data.
* **Sequential Items to Learn:**
  1. **Training Set (~70%):** The textbook the model studies from.
  2. **Validation Set (~15%):** Practice quizzes used to tune settings.
  3. **Test Set (~15%):** The final exam—touched **only once** at the very end.
  4. **Stratified Split:** Ensuring that if 5% of your data is "High Urgency", all three splits also have 5% "High Urgency".

### Sub-Chapter 1.1.1b — Preventing Data Leakage
* **Definition:** Data leakage happens when information from the Test Set accidentally sneaks into the Training Set, making your model look 99% accurate in testing but fail in production.
* **Sequential Items to Learn:**
  1. **Why Leakage Happens:** E.g., calculating the average of the *entire* dataset before splitting.
  2. **`scikit-learn` `Pipeline`:** A container that chains preprocessing + model training so statistics are calculated *only* on the training split.

### Sub-Chapter 1.1.1c — Handling Class Imbalance
* **Definition:** What to do when 95% of your rows are "Normal" and only 5% are "Urgent" (a model that guesses "Normal" every time is 95% accurate—and completely useless).
* **Sequential Items to Learn:**
  1. **The Accuracy Paradox:** Why raw accuracy lies on imbalanced datasets.
  2. **`class_weight="balanced"`:** Telling the model to pay extra attention to rare classes.

---

## Chapter 1.1.2: Feature Engineering & Baseline Models
**Chapter Definition:** Machine Learning models only understand numbers. This chapter teaches you how to convert text and categories into numbers and train your first two models.

### Sub-Chapter 1.1.2a — Tabular & Text Features
* **Definition:** Transforming raw columns (like `"country": "India"` or `"ticket": "server is down"`) into numeric columns.
* **Sequential Items to Learn:**
  1. **One-Hot Encoding:** Turning categories (`Red`, `Blue`) into `0`/`1` columns.
  2. **Scaling (`StandardScaler`):** Putting numeric columns (like `age` and `salary`) on a similar scale.
  3. **TF-IDF (`TfidfVectorizer`):** A fast math formula that turns sentences into numbers by giving higher scores to rare, important words (like `"outage"`) and lower scores to common words (like `"the"`).

### Sub-Chapter 1.1.2b — Training Baselines
* **Definition:** Building a simple model first before trying anything complex.
* **Sequential Items to Learn:**
  1. **`LogisticRegression`:** Fast, simple, easy to interpret linear baseline.
  2. **`LightGBM`:** A powerful Gradient Boosted Decision Tree—the king of tabular data.
  3. **Feature Importance:** Asking the model *"Which columns mattered most for your prediction?"*

---

## Chapter 1.1.3: Asymmetric Error Costs & Threshold Tuning
**Chapter Definition:** In real life, all mistakes are not equal. Missing a heart attack or a critical server outage (False Negative) is far worse than a false alarm (False Positive).

### Sub-Chapter 1.1.3a — Core Metrics
* **Definition:** The four numbers that tell you *how* your model is making mistakes.
* **Sequential Items to Learn:**
  1. **Confusion Matrix:** A 2×2 grid of True Positives (TP), False Positives (FP), True Negatives (TN), and False Negatives (FN).
  2. **Precision:** Out of everything the model flagged as Urgent, how many were *actually* Urgent?
  3. **Recall:** Out of all *actual* Urgent cases, how many did the model catch?
  4. **F1-Score:** A single balanced score combining Precision and Recall.

### Sub-Chapter 1.1.3b — Threshold Optimization
* **Definition:** Models output a probability (e.g., `0.38` chance of being Urgent). By default, anything above `0.50` is flagged. You can lower that bar to `0.25` to catch more urgent cases.
* **Sequential Items to Learn:**
  1. **`predict_proba()`:** Getting raw probabilities instead of hard `0`/`1` guesses.
  2. **Threshold Tuning:** Picking a custom cutoff (e.g., `0.25`) to hit a target Recall (e.g., catch ≥ 95% of emergencies).

---

## Chapter 1.1.4: Three-Way Benchmarking (`[+ SLM Extension]`)
**Chapter Definition:** Putting Classical ML, a Local Small Language Model (SLM), and a Cloud LLM head-to-head on the exact same test set.

### Sub-Chapter 1.1.4a — Serving & Benchmarking
* **Definition:** Measuring speed, cost, and accuracy side by side.
* **Sequential Items to Learn:**
  1. Wrapping your `LightGBM` model in a **FastAPI** endpoint.
  2. Running the same test rows through a **Local SLM** (e.g., Gemma 4 or Qwen 3 via Ollama).
  3. Running the same test rows through a **Cloud LLM API**.
  4. Measuring **p95 Latency** (the speed of the slowest 5% of requests) and **Cost per 10,000 rows**.

### Worked Example — Module 1.1
> **Scenario:** You built a Support Ticket Urgency Classifier on 1,000 test tickets (50 are truly Critical).
>
> | Model | Recall (Critical Caught) | p95 Latency | Cost per 10,000 Tickets |
> | :--- | :--- | :--- | :--- |
> | **LightGBM (threshold = 0.25)** | 94% (47/50) | 4 ms | ~$0.01 (CPU) |
> | **Local SLM (4B via Ollama)** | 96% (48/50) | 420 ms | ~$0.05 (local power) |
> | **Cloud Frontier LLM** | 98% (49/50) | 1,400 ms | ~$8.50 |
>
> **Takeaway:** You can now walk into a startup interview and prove *why* LightGBM or a Local SLM should handle 90% of traffic, escalating only borderline cases to the Cloud LLM.

---

# Module 1.2: Embeddings, Vector Math & Semantic Mapping `[Primary]`

### What is the idea behind it?
Keyword search (`Ctrl+F`) fails when two people use different words for the same thing (e.g., *"my screen is frozen"* vs. *"app is unresponsive"*). **Embeddings** convert sentences into lists of numbers (vectors) where sentences with **similar meanings** live close together in space.

### Why is it required?
Embeddings are the foundation of **RAG (Retrieval-Augmented Generation)**, semantic search, duplicate detection, and recommendation systems. If you understand the math behind embeddings, vector databases will never feel like magic.

### What do we cover?
1. How AI chops text into **tokens**.
2. How to measure similarity between two vectors using basic NumPy math.
3. Finding near-duplicate records and mapping messy text to clean categories.

### What are the basics you need first?
Basic Python and knowing what a list of numbers (an array) is.

---

## Chapter 1.2.1: Tokenization & Vector Math Foundations
**Chapter Definition:** Understanding how text enters an AI model (tokens) and how we measure the distance between two meanings (vectors).

### Sub-Chapter 1.2.1a — Tokenization
* **Definition:** AI models don't read words—they read chunks of characters called **tokens** (roughly ¾ of a word in English).
* **Sequential Items to Learn:**
  1. **Subword Tokenization (BPE):** How rare words get split into smaller pieces.
  2. **Token Count vs. Word Count:** Why API billing and context limits are measured in tokens.
  3. **Truncation:** What happens when your text exceeds the model's max token limit (the end gets silently chopped off!).

### Sub-Chapter 1.2.1b — Vector Geometry
* **Definition:** A vector is just a list of numbers (e.g., `[0.12, -0.45, 0.88, ...]`, often 384 or 1,536 numbers long) representing the "coordinates" of a sentence's meaning.
* **Sequential Items to Learn:**
  1. **Dimensionality:** How many numbers are in each vector.
  2. **Dot Product:** Multiplying matching numbers in two lists and adding them up.
  3. **Cosine Similarity:** Measuring the *angle* between two vectors (`1.0` = identical meaning, `0.0` = unrelated, `-1.0` = opposite).
  4. **L2 Normalization:** Scaling vectors to length `1` so Dot Product equals Cosine Similarity.

---

## Chapter 1.2.2: Generating & Indexing Embeddings
**Chapter Definition:** Turning a folder of 1,000 text records into vectors and searching through them quickly.

### Sub-Chapter 1.2.2a — Local Embeddings & Search
* **Definition:** Running a lightweight embedding model on your own laptop and searching it.
* **Sequential Items to Learn:**
  1. **`sentence-transformers`:** A Python library to generate embeddings locally for free.
  2. **Brute-Force Search:** Comparing your query vector against every vector in NumPy (instant up to ~50,000 rows).
  3. **ANN / HNSW (Concept):** Approximate Nearest Neighbors—the smart shortcut vector databases use when you have millions of rows.

---

## Chapter 1.2.3: Clustering, Deduplication & Taxonomy Mapping
**Chapter Definition:** Using cosine similarity to group duplicate bug reports and automatically tag messy text into fixed categories.

### Sub-Chapter 1.2.3a — Practical Semantic Apps
* **Definition:** Turning raw similarity scores into a useful product feature.
* **Sequential Items to Learn:**
  1. **Pairwise Similarity Matrix:** Comparing every item against every other item.
  2. **Similarity Thresholding:** Deciding that any two bug reports with Cosine Similarity `> 0.85` are duplicates.
  3. **Taxonomy Mapping:** Embedding 10 official categories, embedding a messy user ticket, and picking the closest category.

### Worked Example — Module 1.2
> **Scenario:** You want to know if two customer bug reports are duplicates:
> * **Bug A:** *"Checkout button doesn't respond on iPhone"*
> * **Bug B:** *"Can't click pay on iOS Safari"*
> * **Bug C:** *"How do I change my password?"*
>
> **Step 1:** Convert all 3 into vectors using `sentence-transformers`.
> **Step 2:** Compute Cosine Similarity in NumPy:
> * `similarity(Bug A, Bug B) = 0.87` → **Match! Flag as Duplicate** (above `0.80` threshold).
> * `similarity(Bug A, Bug C) = 0.14` → **Not a duplicate.**
>
> Notice that Bug A and Bug B share **zero important keywords**, yet embeddings caught the match instantly.

---

# Module 1.3: PyTorch Mechanics & Neural Network Foundations `[Primary]` *(Optional for pure FDE)*

### What is the idea behind it?
**PyTorch** is the engine behind almost all modern AI, including LLMs and LoRA fine-tuning. Instead of treating neural networks as a mysterious black box, this module teaches you how PyTorch stores numbers (**tensors**), how it learns from mistakes (**autograd**), and how to write a tiny neural network from scratch in ~50 lines of Python.

### Why is it required?
Even if you don't train giant LLMs from scratch, Phase 4 (GPU/CUDA memory debugging and LoRA fine-tuning) uses PyTorch under the hood. Understanding tensors and the training loop means you won't panic when you see a PyTorch error or a CUDA Out-of-Memory crash.

### What do we cover?
1. Tensors and moving data between CPU and GPU.
2. Automatic differentiation (`autograd`)—how a neural network figures out which weights to adjust.
3. Writing a clean, minimal training loop from scratch.

### What are the basics you need first?
Python classes (`class MyModel:`) and basic NumPy arrays.

---

## Chapter 1.3.1: Tensors & Device Mechanics
**Chapter Definition:** A **Tensor** is just a NumPy array that can run on a GPU and remember the math operations done to it.

### Sub-Chapter 1.3.1a — Tensor Operations
* **Definition:** Creating, inspecting, and reshaping tensors.
* **Sequential Items to Learn:**
  1. **Shape (`tensor.shape`):** E.g., `(32, 10)` means a batch of 32 rows, each with 10 features.
  2. **Data Types (`dtype`):** `float32` (standard), `float16` / `bfloat16` (half-size, faster on GPUs).
  3. **Reshaping:** `.view()`, `.reshape()`, and `.unsqueeze()`.
  4. **Broadcasting:** How PyTorch automatically aligns shapes when adding a small tensor to a big tensor.

### Sub-Chapter 1.3.1b — Host vs. Device
* **Definition:** Your computer has two brains: the **CPU (Host)** and the **GPU (Device)**. Both inputs and the model must live on the *same* brain to do math together.
* **Sequential Items to Learn:**
  1. Checking available hardware (`cuda`, `mps` for Mac, or `cpu`).
  2. Moving data with `.to(device)`.

---

## Chapter 1.3.2: Autograd & Backpropagation
**Chapter Definition:** How a neural network actually *learns*: it makes a guess, measures how wrong the guess was (**Loss**), and works backward (**Backpropagation**) to nudge its internal knobs (**Weights**) in the right direction.

### Sub-Chapter 1.3.2a — Computational Graphs & Gradients
* **Definition:** PyTorch's built-in calculus engine that calculates those nudges automatically.
* **Sequential Items to Learn:**
  1. **`requires_grad=True`:** Telling PyTorch *"Track the math on this tensor so we can learn from it."*
  2. **`.backward()`:** Computing the gradients (the direction and size of each nudge).
  3. **`optimizer.zero_grad()`:** Clearing old gradients before the next step (forgetting this is the #1 beginner bug!).
  4. **`with torch.no_grad():`:** Turning off tracking during evaluation/inference to save memory and run faster.

---

## Chapter 1.3.3: Building & Training an MLP from Scratch
**Chapter Definition:** Putting all the pieces together into a working neural network (a Multi-Layer Perceptron) and training it on your Module 1.1 dataset.

### Sub-Chapter 1.3.3a — Data & Model Abstractions
* **Definition:** PyTorch's standard way of feeding data in batches and defining layers.
* **Sequential Items to Learn:**
  1. **`Dataset` & `DataLoader`:** Feeding 32 or 64 rows at a time (mini-batches) instead of the whole dataset at once.
  2. **`nn.Module`:** The base class for all PyTorch models.
  3. **Core Layers:** `nn.Linear` (weighted math), `nn.ReLU` (activation function), `nn.Dropout` (prevents memorizing/overfitting).

### Sub-Chapter 1.3.3b — The 5-Step Training Loop
* **Definition:** The exact 5 lines of code that power almost every deep learning training run on Earth.
* **Sequential Items to Learn:**
  1. **Loss Functions:** `BCEWithLogitsLoss` (binary yes/no) vs. `CrossEntropyLoss` (multi-class).
  2. **Optimizer (`AdamW`):** The algorithm that updates the weights.
  3. **`model.train()` vs. `model.eval()`:** Switching modes between training and testing.

### Worked Example — Module 1.3
> **The 5-Step PyTorch Training Loop (Memorize this pattern):**
> ```python
> for batch_x, batch_y in train_loader:
>     optimizer.zero_grad()              # 1. Clear old gradients
>     predictions = model(batch_x)       # 2. Forward pass (make a guess)
>     loss = loss_fn(predictions, batch_y) # 3. Measure how wrong the guess was
>     loss.backward()                    # 4. Backward pass (compute nudges)
>     optimizer.step()                   # 5. Update model weights
> ```
> **Mini-Build Goal:** Run this loop for 10–20 epochs on your Module 1.1 dataset, plot the Training Loss vs. Validation Loss, and see how it compares to `LightGBM`.
