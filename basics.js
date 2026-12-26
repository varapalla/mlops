/* Basics: Section 1 (Python) and Section 2 (ML). Adds the "Basics" tab and the #basics view.
   Loaded after devops.js. */
(function(){
var DATA=[
 {
  "t": "Section 1: Python for MLOps",
  "install": "pip install numpy pandas",
  "items": [
   {
    "t": "Python essentials for pipelines",
    "why": "Pipeline steps are Python scripts: they read config, loop over data, call functions and fail loudly.",
    "points": [
     "A list holds items in order; a dict holds name and value pairs.",
     "A function wraps one step so you can test it.",
     "json reads and writes config and metrics files.",
     "Raising an error makes the CI/CD job fail, which is what a gate needs."
    ],
    "code": "import json\n\nconfig = {\"model\": \"churn\", \"min_accuracy\": 0.80}\nresults = [0.78, 0.84, 0.82]\n\ndef average(values):\n    return sum(values) / len(values)\n\nscore = average(results)\nprint(json.dumps({\"model\": config[\"model\"], \"accuracy\": round(score, 3)}))\n\nif score < config[\"min_accuracy\"]:\n    raise SystemExit(\"gate failed\")\nprint(\"gate passed\")",
    "tryit": "Change min_accuracy to 0.90 and run it again. Check the exit code with echo $?.",
    "docs": [
     [
      "Python tutorial",
      "https://docs.python.org/3/tutorial/"
     ],
     [
      "json module",
      "https://docs.python.org/3/library/json.html"
     ]
    ],
    "out": "{\"model\": \"churn\", \"accuracy\": 0.813}\ngate passed",
    "explain": [
     [
      "import json",
      "Load Python's built-in JSON tool."
     ],
     [
      "config = {...}",
      "A dict: look a value up by its name."
     ],
     [
      "results = [...]",
      "A list of three accuracy numbers."
     ],
     [
      "def average(values):",
      "Define a function. The indented line below is its body."
     ],
     [
      "sum(values) / len(values)",
      "Total divided by how many there are."
     ],
     [
      "round(score, 3)",
      "Keep 3 decimal places."
     ],
     [
      "json.dumps(...)",
      "Turn a dict into JSON text."
     ],
     [
      "raise SystemExit(\"gate failed\")",
      "Stop the script with a failure exit code (1)."
     ]
    ],
    "plain": "We have three test scores for a model. We find their average. If the average is good enough, we accept the model. It is like a pass mark in an exam.",
    "words": [
     [
      "model",
      "A program that learned to make predictions from examples."
     ],
     [
      "accuracy",
      "Share of correct answers. 0.80 means 80 out of 100."
     ],
     [
      "pipeline",
      "Steps that run one after another, like a CI/CD job."
     ],
     [
      "gate",
      "A pass or fail check. If it fails, the pipeline stops."
     ]
    ],
    "worked": "results = 0.78, 0.84, 0.82\n\nStep 1, add them:       0.78 + 0.84 + 0.82 = 2.44\nStep 2, count them:     3\nStep 3, divide:         2.44 / 3 = 0.8133...\nStep 4, keep 3 places:  0.813\n\nStep 5, compare:  is 0.813 less than 0.80?  No.  So: gate passed",
    "answer": "0.813 is less than 0.90, so it prints the JSON line, then gate failed. echo $? shows 1, which means failure."
   },
   {
    "t": "NumPy: maths on whole arrays",
    "why": "A list cannot do maths on all its values at once. A NumPy array can, and much faster on large data.",
    "points": [
     "shape is (rows, columns).",
     "axis=1 works across each row, axis=0 down each column.",
     "A condition inside [] filters values."
    ],
    "code": "import numpy as np\n\n# CPU % for 3 servers over 4 hours\ncpu = np.array([[20, 35, 80, 40],\n                [55, 60, 58, 62],\n                [10, 95, 90, 15]])\n\nprint(cpu.shape)\nprint(cpu.mean(axis=1))   # average per server\nprint(cpu.max(axis=0))    # peak per hour\nprint(cpu[cpu > 70])      # values above 70",
    "tryit": "Print the lowest value of each server, then count the values above 70.",
    "docs": [
     [
      "NumPy for beginners",
      "https://numpy.org/doc/stable/user/absolute_beginners.html"
     ]
    ],
    "out": "(3, 4)\n[43.75 58.75 52.5 ]\n[55 95 90 62]\n[80 95 90]",
    "explain": [
     [
      "np.array([...])",
      "Make a grid of numbers: 3 rows (servers), 4 columns (hours)."
     ],
     [
      "cpu.shape",
      "The size as (rows, columns): (3, 4)."
     ],
     [
      "cpu.mean(axis=1)",
      "mean is the average. axis=1 goes across each row, giving one answer per server."
     ],
     [
      "cpu.max(axis=0)",
      "max is the highest. axis=0 goes down each column, giving one answer per hour."
     ],
     [
      "cpu > 70",
      "Test every value: True or False."
     ],
     [
      "cpu[cpu > 70]",
      "Keep only the values where the test is True."
     ]
    ],
    "plain": "Think of an Excel sheet with 3 servers (rows) and 4 hours (columns). Each cell is how busy the CPU was, in percent.",
    "words": [
     [
      "array",
      "A list or grid of numbers."
     ],
     [
      "row",
      "A line going across. Here, one server."
     ],
     [
      "column",
      "A line going down. Here, one hour."
     ],
     [
      "axis",
      "The direction of the calculation. 1 is across, 0 is down."
     ],
     [
      "mean",
      "Average: add the numbers, then divide by how many."
     ],
     [
      "max",
      "The biggest number."
     ]
    ],
    "worked": "            h1   h2   h3   h4\nserver 1    20   35   80   40\nserver 2    55   60   58   62\nserver 3    10   95   90   15\n\ncpu.shape  ->  3 rows, 4 columns  ->  (3, 4)\n\ncpu.mean(axis=1)  ->  go ACROSS each row\n  server 1:  (20 + 35 + 80 + 40) / 4 = 175 / 4 = 43.75\n  server 2:  (55 + 60 + 58 + 62) / 4 = 235 / 4 = 58.75\n  server 3:  (10 + 95 + 90 + 15) / 4 = 210 / 4 = 52.5\n\ncpu.max(axis=0)  ->  go DOWN each column, pick the biggest\n  h1:  20, 55, 10  ->  55\n  h2:  35, 60, 95  ->  95\n  h3:  80, 58, 90  ->  90\n  h4:  40, 62, 15  ->  62\n\ncpu[cpu > 70]  ->  keep only numbers bigger than 70\n  read row by row  ->  80, 95, 90",
    "answer": "cpu.min(axis=1) gives [20 55 10], the smallest in each row. (cpu > 70).sum() gives 3, because 80, 95 and 90 are above 70."
   },
   {
    "t": "pandas: tables with names",
    "why": "Real data mixes text, numbers and gaps. pandas is like a spreadsheet inside Python.",
    "points": [
     "A DataFrame is a table; a Series is one column.",
     "fillna fills missing values.",
     "groupby calculates per group."
    ],
    "code": "import pandas as pd\n\ndf = pd.DataFrame({\n    \"server\": [\"web\", \"api\", \"web\", \"db\"],\n    \"cpu\":    [80, 60, None, 95],\n})\n\ndf[\"cpu\"] = df[\"cpu\"].fillna(df[\"cpu\"].mean())\nprint(df.round(1))\nprint(df.groupby(\"server\")[\"cpu\"].mean().round(1))\nprint(df[df[\"cpu\"] > 70][\"server\"].tolist())",
    "tryit": "Add a memory column, then sort the table by it with sort_values.",
    "docs": [
     [
      "10 minutes to pandas",
      "https://pandas.pydata.org/docs/user_guide/10min.html"
     ]
    ],
    "out": "  server   cpu\n0    web  80.0\n1    api  60.0\n2    web  78.3\n3     db  95.0\nserver\napi    60.0\ndb     95.0\nweb    79.2\nName: cpu, dtype: float64\n['web', 'web', 'db']",
    "explain": [
     [
      "pd.DataFrame({...})",
      "Make a table. Each name becomes a column."
     ],
     [
      "None",
      "A missing value. pandas shows it as NaN."
     ],
     [
      "df[\"cpu\"]",
      "Pick one column by name."
     ],
     [
      ".mean()",
      "Average of the values that are not missing."
     ],
     [
      ".fillna(x)",
      "Put x wherever a value is missing."
     ],
     [
      ".round(1)",
      "Keep 1 decimal place."
     ],
     [
      ".groupby(\"server\")",
      "Put rows with the same server together."
     ],
     [
      ".tolist()",
      "Turn a column into a plain Python list."
     ]
    ],
    "plain": "A table like Excel, where columns have names. One CPU reading is missing, so we fill it with the average, then find the average for each server.",
    "words": [
     [
      "DataFrame",
      "A table with named columns."
     ],
     [
      "missing value",
      "An empty cell. pandas shows NaN."
     ],
     [
      "group",
      "Rows that belong together, here the same server."
     ],
     [
      "index",
      "The row numbers 0, 1, 2, 3 on the left. pandas counts from 0."
     ]
    ],
    "worked": "cpu column:  80, 60, (empty), 95\n\nFill the empty cell with the average of the other three:\n  (80 + 60 + 95) / 3 = 235 / 3 = 78.3\n\nTable now:  web 80,  api 60,  web 78.3,  db 95\n\nAverage per server:\n  api:  only one row            ->  60\n  db:   only one row            ->  95\n  web:  (80 + 78.3) / 2         ->  79.2\n\nServers above 70:  web (80), web (78.3), db (95)",
    "answer": "Add df[\"memory\"] = [70, 50, 65, 90] and then print(df.sort_values(\"memory\")). The order becomes api (50), web (65), web (70), db (90)."
   }
  ]
 },
 {
  "t": "Section 2: Machine learning basics",
  "install": "pip install scikit-learn joblib",
  "items": [
   {
    "t": "Train and predict with scikit-learn",
    "why": "Instead of writing the if rule yourself, you show examples and the model finds the rule.",
    "points": [
     "X holds the inputs (features); y holds the correct answers (labels).",
     "fit learns, predict answers for new data.",
     "Classification predicts a category; regression predicts a number."
    ],
    "code": "from sklearn.tree import DecisionTreeClassifier, export_text\n\nX = [[20], [30], [40], [80], [90], [95]]   # CPU %\ny = [0, 0, 0, 1, 1, 1]                     # 0 = normal, 1 = alert\n\nmodel = DecisionTreeClassifier(random_state=42)\nmodel.fit(X, y)\n\nprint(model.predict([[85], [25]]))\nprint(export_text(model, feature_names=[\"cpu\"]))",
    "tryit": "Predict for 60 and 61. Explain the difference using the printed rule.",
    "docs": [
     [
      "scikit-learn getting started",
      "https://scikit-learn.org/stable/getting_started.html"
     ],
     [
      "Decision trees",
      "https://scikit-learn.org/stable/modules/tree.html"
     ]
    ],
    "out": "[1 0]\n|--- cpu <= 60.00\n|   |--- class: 0\n|--- cpu >  60.00\n|   |--- class: 1",
    "explain": [
     [
      "X = [[20], [30], ...]",
      "One inner list per example. Here each has one input: CPU."
     ],
     [
      "y = [0, 0, 0, 1, 1, 1]",
      "The correct answer for each example, in the same order."
     ],
     [
      "DecisionTreeClassifier(...)",
      "Create an empty model that will learn if/else rules."
     ],
     [
      "random_state=42",
      "Fix the randomness so you get the same result every run. 42 is any number."
     ],
     [
      "model.fit(X, y)",
      "Learn from the examples."
     ],
     [
      "model.predict(...)",
      "Answer for new values: 1 means alert, 0 means normal."
     ],
     [
      "export_text(...)",
      "Print the learned rule as text."
     ]
    ],
    "plain": "We show the computer six examples: this CPU value was normal, that one needed an alert. It works out the dividing line by itself.",
    "words": [
     [
      "machine learning",
      "The computer finds a rule from examples."
     ],
     [
      "features (X)",
      "The information you give. Here, CPU."
     ],
     [
      "labels (y)",
      "The correct answers. 0 is normal, 1 is alert."
     ],
     [
      "fit",
      "Learn from the examples."
     ],
     [
      "predict",
      "Guess the answer for a new value."
     ]
    ],
    "worked": "Examples:  20, 30, 40  ->  normal (0)\n           80, 90, 95  ->  alert  (1)\n\nHighest normal value:  40\nLowest alert value:    80\nDividing line, halfway:  (40 + 80) / 2 = 60\n\n85:  is 85 more than 60?  Yes  ->  1 (alert)\n25:  is 25 more than 60?  No   ->  0 (normal)\nOutput: [1 0]",
    "answer": "predict([[60], [61]]) gives [0 1]. The rule is: 60 or less is normal, more than 60 is alert."
   },
   {
    "t": "Test on data the model has not seen",
    "why": "A score on training data can look perfect and still be wrong in production. That is overfitting.",
    "points": [
     "Keep part of the data aside as the test set.",
     "Precision: of the alerts raised, how many were real.",
     "Recall: of the real problems, how many were caught.",
     "Accuracy misleads when one class is rare."
    ],
    "code": "from sklearn.datasets import make_classification\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.ensemble import RandomForestClassifier\nfrom sklearn.metrics import accuracy_score, precision_score, recall_score\n\n# made-up data: about 10% of rows are problems\nX, y = make_classification(n_samples=1000, weights=[0.9], random_state=42)\nX_train, X_test, y_train, y_test = train_test_split(\n    X, y, test_size=0.2, stratify=y, random_state=42)\n\nmodel = RandomForestClassifier(random_state=42).fit(X_train, y_train)\npred = model.predict(X_test)\n\nprint(\"train accuracy:\", round(model.score(X_train, y_train), 3))\nprint(\"test accuracy: \", round(accuracy_score(y_test, pred), 3))\nprint(\"precision:     \", round(precision_score(y_test, pred), 3))\nprint(\"recall:        \", round(recall_score(y_test, pred), 3))",
    "tryit": "Replace RandomForestClassifier with LogisticRegression (from sklearn.linear_model) and compare the four numbers.",
    "docs": [
     [
      "Model evaluation",
      "https://scikit-learn.org/stable/modules/model_evaluation.html"
     ]
    ],
    "out": "train accuracy: 1.0\ntest accuracy:  0.955\nprecision:      0.923\nrecall:         0.6",
    "explain": [
     [
      "make_classification(...)",
      "Generate practice data."
     ],
     [
      "n_samples=1000",
      "1000 rows."
     ],
     [
      "weights=[0.9]",
      "About 90% of rows are normal (class 0)."
     ],
     [
      "test_size=0.2",
      "Keep 20% aside for testing."
     ],
     [
      "stratify=y",
      "Keep the same share of problems in both parts."
     ],
     [
      "X_train, y_train",
      "Data the model learns from."
     ],
     [
      "X_test, y_test",
      "Data it has never seen, used to judge it."
     ],
     [
      "model.score(...)",
      "Accuracy: the share of correct answers."
     ]
    ],
    "plain": "A student who memorised last year's paper scores full marks on it. The real test is new questions. So we hide some data and test on that.",
    "words": [
     [
      "training data",
      "Examples the model learns from (800 rows)."
     ],
     [
      "test data",
      "Examples kept hidden for checking (200 rows)."
     ],
     [
      "overfitting",
      "Memorising instead of learning."
     ],
     [
      "precision",
      "When it raised an alert, how often was it right?"
     ],
     [
      "recall",
      "Of all real problems, how many did it find?"
     ]
    ],
    "worked": "200 hidden rows:  180 normal, 20 real problems\n\nWhat the model did:\n  normal,  said normal  179\n  normal,  said alert     1   (false alarm)\n  problem, said normal    8   (missed)\n  problem, said alert    12   (caught)\n\naccuracy  = correct / all         = (179 + 12) / 200 = 0.955\nprecision = caught / alerts said  = 12 / (12 + 1)    = 0.923\nrecall    = caught / real problems= 12 / (12 + 8)    = 0.6\n\nSo 95.5% sounds great, but it missed 8 of 20 problems.",
    "answer": "With LogisticRegression: train accuracy 0.936, test accuracy 0.915, precision 0.615, recall 0.4. It catches only 8 of the 20 problems."
   },
   {
    "t": "Save and load with joblib",
    "why": "The saved model is your build artifact: train once, then deploy the file.",
    "points": [
     "joblib.dump saves; joblib.load reads it back.",
     "Load only files you trust, because loading one can run code.",
     "Use the same scikit-learn version to save and load."
    ],
    "code": "import joblib\nfrom sklearn.linear_model import LogisticRegression\n\nX = [[20], [30], [40], [80], [90], [95]]\ny = [0, 0, 0, 1, 1, 1]\n\njoblib.dump(LogisticRegression().fit(X, y), \"model.pkl\")\n\nmodel = joblib.load(\"model.pkl\")\nprint(model.predict([[25], [85]]))",
    "tryit": "Split this into train.py and predict.py, so that predict.py never trains.",
    "docs": [
     [
      "Model persistence",
      "https://scikit-learn.org/stable/model_persistence.html"
     ]
    ],
    "out": "[0 1]",
    "explain": [
     [
      "LogisticRegression()",
      "A model that predicts a category."
     ],
     [
      ".fit(X, y)",
      "Train it."
     ],
     [
      "joblib.dump(model, \"model.pkl\")",
      "Save the trained model to a file."
     ],
     [
      "joblib.load(\"model.pkl\")",
      "Read it back, already trained."
     ],
     [
      "model.predict(...)",
      "Use it without training again."
     ]
    ],
    "plain": "Training is like cooking a meal. Saving is putting it in the fridge. Loading is taking it out to eat, without cooking again.",
    "words": [
     [
      "save (dump)",
      "Write the trained model to a file."
     ],
     [
      "load",
      "Read the file back."
     ],
     [
      ".pkl",
      "The usual ending for a saved model file."
     ],
     [
      "LogisticRegression",
      "Despite the name, it picks a category: normal or alert."
     ]
    ],
    "worked": "Step 1  train the model on the six examples\nStep 2  save it   ->  model.pkl\nStep 3  load it   ->  same model, already trained\nStep 4  ask it:\n          25  ->  0 (normal)\n          85  ->  1 (alert)\nOutput: [0 1]   (same order as you asked)",
    "answer": "train.py keeps the first part, up to joblib.dump. predict.py needs only: import joblib, model = joblib.load(\"model.pkl\"), print(model.predict([[25], [85]]))."
   }
  ],
  "qa": [
   [
    "Supervised or unsupervised?",
    "Supervised learns with the correct answers given, like our 0 and 1. Unsupervised gets no answers and only groups similar things."
   ],
   [
    "What is overfitting?",
    "Good on training data, poor on new data."
   ],
   [
    "Why is a random forest better than one tree?",
    "It averages many different trees, so it overfits less."
   ],
   [
    "What is data drift?",
    "The data coming in starts to look different from the training data. Example: you trained on CPU 20 to 95, and a new server type always runs near 5."
   ]
  ]
 }
];
function init(){
var main=document.getElementById("main"),tabs=document.getElementById("tabs");
if(!main||!tabs)return;
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
var st=document.createElement("style");
st.textContent=".bs h2{margin-top:24px;font-size:22px}.bs-l{background:var(--surface);border:1px solid var(--line);border-radius:8px;padding:16px;margin-top:12px;display:grid;gap:10px;min-width:0}"+
".bs-l h3{font-size:18px}.bs-l p,.bs-l ul{margin:0}.bs-l ul{padding-left:20px}.bs pre{margin:0;overflow-x:auto;background:var(--bg);border:1px solid var(--line);border-radius:6px;padding:10px 12px;font:14px/1.7 var(--mono)}"+
".bs-k{margin-top:10px;color:var(--accent)!important;font:600 13px var(--mono);text-transform:uppercase;letter-spacing:.05em;color:var(--muted)}.bs a{margin-right:12px}.bs-l .q div{padding:0 12px 12px}.bs-l .tbl{margin:0}";
document.head.appendChild(st);
var v=document.createElement("section");v.className="view bs";v.id="v-basics";main.appendChild(v);
var tab=document.createElement("a");tab.href="#basics";tab.textContent="Basics";tabs.insertBefore(tab,tabs.firstChild);
var h='<p class="note" style="margin-top:8px">Start here if Python or machine learning is new to you. No earlier knowledge needed. Read the simple words first, then type the code, guess the output and run it.</p>';
DATA.forEach(function(sec,i){
  h+='<h2>'+esc(sec.t)+'</h2><p class="note">Install: <code>'+esc(sec.install)+'</code></p>';
  sec.items.forEach(function(l,j){
    function pre(x){return '<pre><code>'+esc(x)+'</code></pre>'}
    function k(x){return '<div class="bs-k">'+x+'</div>'}
    function tbl(rows){return '<div class="tbl"><table style="min-width:0"><tbody>'+rows.map(function(r){return '<tr><td><code style="overflow-wrap:anywhere">'+esc(r[0])+'</code></td><td>'+esc(r[1])+'</td></tr>'}).join("")+'</tbody></table></div>'}
    function fold(t,x){return '<details class="q"><summary>'+t+'</summary><div>'+x+'</div></details>'}
    h+='<article class="bs-l"><h3>'+(i+1)+'.'+(j+1)+' '+esc(l.t)+'</h3>'+
      k("1. Code")+pre(l.code)+k("2. Output")+pre(l.out)+k("3. How we got this output")+pre(l.worked)+
      k("4. In simple words")+'<p>'+esc(l.plain)+'</p>'+
      k("5. Try it")+'<p>'+esc(l.tryit)+'</p>'+
      '<div>'+fold("Show the answer",esc(l.answer))+fold("Explain each line",tbl(l.explain))+fold("Meaning of new words",tbl(l.words))+'</div>'+
      '<div><span class="bs-k">Docs </span>'+l.docs.map(function(d){return '<a href="'+esc(d[1])+'">'+esc(d[0])+'</a>'}).join("")+'</div></article>';
  });
  if(sec.qa)h+='<h3 style="margin-top:20px">Check yourself</h3>'+sec.qa.map(function(q){return '<details class="q"><summary>'+esc(q[0])+'</summary><div>'+esc(q[1])+'</div></details>'}).join("");
});
v.innerHTML=h;
function route4(){
  var on=(location.hash||"")==="#basics";
  if(on){
    document.querySelectorAll(".view").forEach(function(x){x.classList.remove("on")});
    document.querySelectorAll("#tabs a").forEach(function(a){a.removeAttribute("aria-current")});
    tab.setAttribute("aria-current","page");
    v.classList.add("on");
    var hd=document.querySelector("header.top"),off=(hd?hd.offsetHeight:0)+8;
    window.scrollTo(0,Math.max(0,v.getBoundingClientRect().top+window.pageYOffset-off));
  }else{v.classList.remove("on");tab.removeAttribute("aria-current")}
}
addEventListener("hashchange",route4);route4();
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
