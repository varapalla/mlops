/* DevOps to MLOps, step by step: a 12-step path for experienced DevOps and SRE engineers.
   Adds the "DevOps → MLOps" tab and the #devops view. Loaded after details.js, lessons.js and foundations.js. */
(function(){
var DATA={
intro:"For engineers who already run CI/CD, Kubernetes, Terraform and on-call in production. You have the platform half of MLOps. These 12 steps add the half that is new: data and models as release artifacts, statistical gates, silent failures and GPU costs, in the order jobs and interviews need them. Each step says what carries over, what changes, what to build and when you are done, and links the lessons on this site that go deeper.",
shifts:[
 ["Failures are silent.","The service stays up and returns 200 OK while predictions get worse, so you monitor quality, not just errors."],
 ["A release has three versions.","Code, data and model. Pin all three, or you cannot rebuild or roll back."],
 ["Tests are statistical.","A gate compares the new model with the current one on the same data, with confidence intervals and per-slice checks."],
 ["The world changes the inputs.","Drift is normal, so retraining is routine change, and labels often arrive days or weeks late."],
 ["Cost moves to GPUs and tokens.","Cost per prediction or per 1,000 tokens becomes a number you own, like latency."]
],
map:[
 ["Git commit and image tag","Code commit, data snapshot and model version in a registry (MLflow, SageMaker Model Registry)","A release is three versions, not one"],
 ["Container image in ECR","Model artifact (ONNX, skops, safetensors) with a signature and metrics","pickle runs code on load; model size drives latency"],
 ["CI pipeline","Training pipeline (Airflow, Kubeflow, Argo Workflows, SageMaker Pipelines)","Inputs are data snapshots; runs take hours, often on GPUs"],
 ["Unit and integration tests","Data tests, model tests (baseline, slices, invariance) and evaluation gates","Pass or fail is statistical"],
 ["CD and promotion","Continuous training, with promotion by registry alias or GitOps pull request","Promotion needs evidence on recent data"],
 ["Canary and blue/green","Shadow and canary judged on model metrics","A wrong model still returns 200 OK"],
 ["Config drift","Data drift and concept drift","Inputs change under a frozen model"],
 ["Latency and error SLOs","Plus freshness, quality and prediction-distribution SLIs","Quality labels arrive late"],
 ["Logs, metrics and traces","Plus prediction logs, feature values and label joins","Logged inputs can hold PII"],
 ["Capacity planning","GPU memory, batching, KV cache and token throughput","Cost per prediction is the unit"],
 ["Autoscaling on CPU","Autoscaling on queue depth, batch latency and KV-cache use","Cold starts pull multi-GB models"],
 ["Feature flags and config","Feature store and feature definitions as code","Training and serving must compute features identically"],
 ["Postmortems","ML postmortems for silent degradation and data incidents","Time to detect is often days"],
 ["Supply-chain security","Signed models, provenance (SLSA) and PII-safe training data","Models can leak data and execute code"]
],
steps:[
 {t:"Learn the ML you will be paged for",
  carry:"You debug systems from metrics and logs, and you know what a baseline and a regression look like.",
  shift:"Model quality is a number you choose and measure: PR-AUC, recall at a threshold, calibration. A model can look fine on accuracy and be useless, and a plain logistic regression often matches RandomForest and XGBoost.",
  build:"Train a baseline, logistic regression, RandomForest and XGBoost on the IBM Telco churn data in one scikit-learn pipeline. Choose the metric, and pick the threshold from business costs instead of 0.5.",
  done:"You can tell a data scientist which model you would ship and why, with cross-validated numbers and a threshold tied to cost.",
  tools:"scikit-learn, XGBoost, pandas",
  core:["w0d1","w0d2"],more:[]},
 {t:"Learn how models fail before they ship",
  carry:"You know environment drift, flaky tests and works-on-my-machine.",
  shift:"The ML versions are data leakage (offline scores that collapse in production), class imbalance, tuning optimism and features the model should not use. None of them throws an error; they inflate the numbers.",
  build:"Plant three leaks and measure each one's inflation, tune with nested cross-validation, and expose a fake column that impurity importance ranks above real features.",
  done:"You can spot a too-good score, say where the leak came from, and show permutation importance and slice metrics to whoever approves the model.",
  tools:"scikit-learn pipelines, TargetEncoder, Optuna, SHAP",
  core:["w0d3","w0d4"],more:[]},
 {t:"Version code, data and model together",
  carry:"Git, immutable images, ECR or Nexus, semantic versions and reproducible builds.",
  shift:"A model release has three inputs: code, data and the trained weights. Without a data hash, seeds and a pinned environment you cannot rebuild or roll back. Registry aliases (champion, challenger) take the place of image tags.",
  build:"Run MLflow, register the churn model and move a champion alias, version the data with DVC, then rebuild a past model from its tags to identical predictions. Trace a model back to its source tables with lineage.",
  done:"Given any model version, you can name its data snapshot, commit and environment, and rebuild it.",
  tools:"MLflow, DVC, Iceberg or Delta, OpenLineage",
  core:["w0d5","w3d6"],more:[]},
 {t:"Package and serve one model",
  carry:"Dockerfiles, health checks, slim images and load tests.",
  shift:"The artifact is the risk: pickle and joblib run code when loaded, and model size drives memory and latency. Batch scoring is often the right answer instead of an API.",
  build:"Export the pipeline to ONNX with a parity test, serve it with FastAPI in Docker behind a request schema, add a batch job, and measure size and p99 against tree count and depth.",
  done:"A container whose outputs match the training pipeline, that rejects bad requests with 422, and has a measured latency and size budget.",
  tools:"skl2onnx, ONNX Runtime, FastAPI, Docker, k6 or Locust",
  core:["w0d6","w1d7"],more:[]},
 {t:"Build the training pipeline: CI for models",
  carry:"Jenkins, GitHub Actions or Argo, DAGs, caching and build agents.",
  shift:"Pipelines take data as input and run for hours, so caching must key on data digests, and experiment tracking becomes a service with its own scaling limits. On AWS, SageMaker training jobs and pipelines compete with self-managed EKS.",
  build:"Orchestrate train, validate and register with Airflow or Argo Workflows, add content-addressed step caching, load-test MLflow, and run the same job on SageMaker and on EKS to find the cost break-even.",
  done:"One command retrains the model from a data snapshot and skips unchanged steps, and you can defend SageMaker or EKS with numbers.",
  tools:"Airflow, Argo Workflows, Kubeflow Pipelines, SageMaker, MLflow",
  core:["w4d1","w4d2","w4d4","w4d5"],more:["w4d3","w4d7"]},
 {t:"Add continuous training and promotion gates: CD for models",
  carry:"Quality gates, canary releases, OPA policies and signed artifacts.",
  shift:"Gates are statistical: a new model must beat the current one on the same recent data by more than the noise, with no slice getting worse. Continuous training retrains on new data; Google's maturity levels describe how automated that loop is.",
  build:"Write a champion-challenger gate with bootstrap confidence intervals, enforce it as Rego policy, attach signed SLSA provenance, and refuse unsigned or failing models at admission.",
  done:"A worse model cannot reach production even if someone merges it, and a better one is promoted without anyone copying files.",
  tools:"OPA and Rego, Sigstore cosign, MLflow aliases, GitHub Actions",
  core:["w1d5","w0d7","w4d6"],more:[]},
 {t:"Run data as a production dependency",
  carry:"Schemas, API contracts, caches, Kafka, Redis and the freshness of upstream services.",
  shift:"Features must be computed the same way in training and serving (training/serving skew), and training data must be built as of each event's time (point-in-time correctness), or the model learns from the future.",
  build:"Build point-in-time training sets with a no-leakage test, a minimal feature store (Parquet offline, Redis online), a skew harness that replays logged requests, and data contracts that quarantine bad partitions.",
  done:"You can prove no training row saw the future, and online features match offline values for 99.9% of keys.",
  tools:"Feast, Redis, Kafka or Redpanda, Flink, pandera or Great Expectations",
  core:["w3d1","w3d2","w3d5","w1d6"],more:["w3d3","w3d4","w3d7"]},
 {t:"Serve at scale on Kubernetes",
  carry:"HPA, capacity planning, rolling and canary deploys, and load testing.",
  shift:"Throughput comes from batching, cold starts include pulling multi-GB models, and rollbacks trigger on model metrics because a wrong model still returns 200 OK.",
  build:"Predict p99 with a queueing model and validate it with an open-loop load test, add dynamic batching, cut a KServe cold start at least 5x, and run shadow plus canary that rolls back a fast-but-wrong model.",
  done:"You can size an inference fleet from first principles and roll back on prediction quality, not just on errors.",
  tools:"KServe, Triton, Knative, KEDA, Argo Rollouts",
  core:["w5d1","w5d2","w5d4","w5d5"],more:["w5d3","w5d6","w5d7"]},
 {t:"Monitor models, not just services",
  carry:"Prometheus, Grafana, burn-rate alerts, runbooks and on-call.",
  shift:"The failure mode is a silent drop in quality. Watch input drift (PSI, KS), prediction drift and, when labels land days later, real performance; add freshness and quality SLIs to your SLOs.",
  build:"Implement drift tests with thresholds calibrated to a false-alarm rate, estimate performance before labels arrive, write ML SLOs with burn-rate alerts, and run a silent-failure drill.",
  done:"Every planted silent failure is caught within a target time, and a peer can mitigate one from your runbook alone.",
  tools:"Evidently, Prometheus, Grafana, Alertmanager",
  core:["w6d1","w6d2","w6d3","w6d6","w6d7"],more:["w6d4","w6d5"]},
 {t:"Add GPUs and training infrastructure",
  carry:"Node pools, taints and tolerations, cluster autoscaling, spot instances and scheduling.",
  shift:"GPU memory decides what fits, distributed jobs need all-or-nothing (gang) scheduling, checkpoints and spot interruptions decide goodput, and teams need quotas with fair sharing.",
  build:"Predict and measure training memory, run the NVIDIA GPU Operator on EKS, compare time-slicing with MPS, set Kueue quotas, run multi-node DDP that survives a killed worker, and tune checkpointing for spot.",
  done:"You can account for every GB of GPU memory and run a multi-tenant GPU cluster with quotas and measured goodput.",
  tools:"NVIDIA GPU Operator, DCGM, Kueue, PyTorch DDP and torchrun",
  core:["w1d1","w2d1","w2d2","w2d3","w2d5","w2d6"],more:["w1d2","w1d3","w1d4","w2d4","w2d7"]},
 {t:"Operate LLMs",
  carry:"API gateways, rate limits, quotas, cost allocation and autoscaling.",
  shift:"Capacity is KV-cache memory and tokens, not requests; quality is measured with eval sets and calibrated judges; prompt injection is a new attack surface.",
  build:"Predict concurrent sequences per GPU and verify with vLLM, build a gateway with token quotas and per-tenant cost, measure RAG retrieval recall, and gate prompt and model changes with evals in CI.",
  done:"You can say how many users one GPU serves at your SLO, what each request costs, and which change made the answers worse.",
  tools:"vLLM, KEDA, pgvector or OpenSearch, LangSmith or a similar eval harness",
  core:["w7d1","w7d3","w7d5","w7d6"],more:["w7d2","w7d4","w7d7"]},
 {t:"Prove it: projects and interviews",
  carry:"Your incidents, migrations, cost savings and platform designs.",
  shift:"Interviewers want the same stories told as ML platform stories, with numbers: latency, cost per prediction, time to detect and goodput.",
  build:"Ship the two portfolio projects, run a timed fraud-scoring design, write resume bullets with your measured numbers, and practise the interview question bank aloud.",
  done:"Two public repos with READMEs and numbers, a design you can draw in 60 minutes, and answers you can give without notes.",
  tools:"GitHub, your notes and numbers from steps 1 to 11",
  core:["w8d2","w8d6"],more:["w8d1","w8d3","w8d4","w8d5","w8d7"],tabs:[["#projects","Projects"],["#interview","Interview questions"]]}
]};
window.MLOPS_DEVOPS=DATA;

function init(){
if(typeof WEEKS==="undefined")return;
var main=document.getElementById("main"),tabs=document.getElementById("tabs");
if(!main||!tabs||document.getElementById("v-devops"))return;
var BASE=WEEKS[0]&&WEEKS[0].n===0?0:1,KEY="mlops-slayreel-v1";
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
function info(id){var m=/^w(\d+)d(\d+)$/.exec(id);if(!m)return null;var w=WEEKS[+m[1]-BASE];if(!w||!w.tasks[+m[2]-1])return null;return {w:+m[1],d:+m[2],text:w.tasks[+m[2]-1]}}
function short(s){s=String(s);if(s.length<=96)return s;var c=s.slice(0,96);return c.slice(0,c.lastIndexOf(" "))+"\u2026"}
function done(){try{return (JSON.parse(localStorage.getItem(KEY))||{}).done||{}}catch(e){return {}}}

var st=document.createElement("style");
st.textContent=".dv-call{margin-top:12px!important;color:var(--ink)!important;background:var(--soft);border:1px solid var(--accent);border-radius:8px;padding:10px 14px;max-width:none!important}"+
".dv-intro{color:var(--muted);max-width:70ch;margin:8px 0 0}"+
".dv-meta{font:500 13px var(--mono);color:var(--muted);margin:10px 0 0}"+
".dv-h{font-size:18px;margin:28px 0 10px}"+
".dv-shifts{margin:0;padding-left:22px;display:grid;gap:6px}"+
".dv-steps{display:grid;gap:14px;margin-top:8px}"+
".dv-step{background:var(--surface);border:1px solid var(--line);border-radius:8px;padding:16px 18px;display:grid;gap:10px}"+
".dv-top{display:flex;gap:12px;align-items:baseline;flex-wrap:wrap}"+
".dv-n{font:600 12px var(--mono);color:var(--accent-ink);background:var(--accent);border-radius:999px;padding:2px 10px;white-space:nowrap}"+
".dv-step h3{font-size:18px;margin:0;flex:1;min-width:220px}"+
".dv-time{font:500 12px var(--mono);color:var(--muted);white-space:nowrap}"+
".dv-kv{display:grid;grid-template-columns:150px 1fr;gap:6px 14px}"+
".dv-kv dt{font:600 12px var(--mono);text-transform:uppercase;letter-spacing:.05em;color:var(--muted);padding-top:3px}.dv-kv dd{margin:0}"+
"@media (max-width:640px){.dv-kv{grid-template-columns:1fr}.dv-kv dd{margin-bottom:6px}}"+
".dv-done{background:var(--soft);border:1px solid var(--accent);border-radius:8px;padding:8px 12px}.dv-done b{font:600 12px var(--mono);text-transform:uppercase;letter-spacing:.05em;margin-right:6px}"+
".dv-tools{font:500 13px var(--mono);color:var(--muted)}"+
".dv-ls{list-style:none;margin:0;padding:0;display:grid;gap:4px}.dv-ls li{display:flex;gap:8px;align-items:baseline}"+
".dv-ck{font:600 12px var(--mono);min-width:1.4em;color:var(--muted)}.dv-ck.y{color:var(--ok)}"+
".dv-id{font:500 12px var(--mono);color:var(--muted);white-space:nowrap}"+
".dv-more{font-size:14px;color:var(--muted)}.dv-more a{margin-right:10px}"+
".dv-sub{font:600 12px var(--mono);text-transform:uppercase;letter-spacing:.05em;color:var(--muted);margin:4px 0 2px}";
document.head.appendChild(st);

var v=document.createElement("section");v.className="view";v.id="v-devops";main.appendChild(v);
var tab=document.createElement("a");tab.href="#devops";tab.textContent="DevOps \u2192 MLOps";tabs.insertBefore(tab,tabs.children[1]||null);

var hp=document.querySelector(".hero p");
if(hp){var c=document.createElement("p");c.className="dv-call";c.innerHTML='Experienced in DevOps or SRE but new to MLOps? <a href="#devops">Start with DevOps \u2192 MLOps, step by step</a>: 12 steps that map what you already run to what is new.';hp.parentNode.insertBefore(c,hp.nextSibling)}

var coreN=0;DATA.steps.forEach(function(s){coreN+=s.core.length});

function lessonLi(id,dn){var q=info(id);if(!q)return "";var y=!!dn[id];
  return '<li><span class="dv-ck'+(y?' y':'')+'" aria-label="'+(y?'done':'not done')+'">'+(y?'\u2713':'\u25cb')+'</span><span><span class="dv-id">W'+q.w+' D'+q.d+'</span> <a href="#w'+q.w+'-d'+q.d+'">'+esc(short(q.text))+'</a></span></li>'}
function render(){
  var dn=done(),doneCore=0;
  DATA.steps.forEach(function(s){s.core.forEach(function(id){if(dn[id])doneCore++})});
  var h='<h2 style="margin-top:8px">DevOps \u2192 MLOps, step by step</h2>'+
   '<p class="dv-intro">'+esc(DATA.intro)+'</p>'+
   '<p class="dv-meta">'+DATA.steps.length+' steps &middot; '+coreN+' core sessions of about 3 hours ('+(coreN*3)+' h, about '+Math.ceil(coreN*3/2)+' days at 2 h a day) &middot; '+doneCore+' of '+coreN+' done</p>'+
   '<h3 class="dv-h">Five shifts in how you think</h3><ol class="dv-shifts">'+
   DATA.shifts.map(function(x){return '<li><b>'+esc(x[0])+'</b> '+esc(x[1])+'</li>'}).join("")+'</ol>'+
   '<h3 class="dv-h">What you already run, and its MLOps version</h3>'+
   '<div class="tbl"><table><thead><tr><th>DevOps</th><th>MLOps</th><th>What changes</th></tr></thead><tbody>'+
   DATA.map.map(function(r){return '<tr><td>'+esc(r[0])+'</td><td>'+esc(r[1])+'</td><td>'+esc(r[2])+'</td></tr>'}).join("")+
   '</tbody></table></div>'+
   '<h3 class="dv-h">The 12 steps</h3><div class="dv-steps">';
  DATA.steps.forEach(function(s,i){
    var n=0;s.core.forEach(function(id){if(dn[id])n++});
    h+='<article class="dv-step" id="dv-step-'+(i+1)+'"><div class="dv-top"><span class="dv-n">Step '+(i+1)+'</span><h3>'+esc(s.t)+'</h3><span class="dv-time">'+(s.core.length*3)+' h &middot; '+n+'/'+s.core.length+' done</span></div>'+
     '<dl class="dv-kv"><dt>You already know</dt><dd>'+esc(s.carry)+'</dd><dt>What changes</dt><dd>'+esc(s.shift)+'</dd><dt>Build</dt><dd>'+esc(s.build)+'</dd></dl>'+
     '<div class="dv-done"><b>Done when</b>'+esc(s.done)+'</div>'+
     '<div class="dv-tools">Tools: '+esc(s.tools)+'</div>'+
     '<div><div class="dv-sub">Lessons</div><ul class="dv-ls">'+s.core.map(function(id){return lessonLi(id,dn)}).join("")+'</ul></div>';
    if(s.tabs)h+='<div class="dv-more">Also: '+s.tabs.map(function(t){return '<a href="'+t[0]+'">'+esc(t[1])+'</a>'}).join("")+'</div>';
    if(s.more&&s.more.length)h+='<div class="dv-more">Go further: '+s.more.map(function(id){var q=info(id);return q?'<a href="#w'+q.w+'-d'+q.d+'" title="'+esc(q.text)+'">W'+q.w+' D'+q.d+'</a>':''}).join("")+'</div>';
    h+='</article>';
  });
  h+='</div><p class="dv-meta" style="margin-top:20px">Then work through the rest of the <a href="#roadmap">roadmap</a> for staff-level depth, and track everything there.</p>';
  v.innerHTML=h;
}
function toView(){try{var hd=document.querySelector("header.top"),off=(hd?hd.offsetHeight:0)+8;window.scrollTo(0,Math.max(0,v.getBoundingClientRect().top+window.pageYOffset-off))}catch(e){}}
function route3(){
  var h=(location.hash||"").slice(1);
  if(h==="devops"){
    document.querySelectorAll(".view").forEach(function(x){x.classList.remove("on")});
    render();v.classList.add("on");
    document.querySelectorAll("#tabs a").forEach(function(a){if(a.getAttribute("href")==="#devops")a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
    toView();
  }else v.classList.remove("on");
}
addEventListener("hashchange",route3);route3();
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
