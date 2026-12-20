/* Lesson pages, the Courses and iximiuz Labs tabs, and #w1-d1 routes.
   Content comes from lessons.js and foundations.js (week 0), loaded after this file. */
(function(){
function init(){
var C=window.MLOPS_LESSONS,L2=window.MLOPS_LEARN||{SRC:{},COURSES:[],K:{}};
if(!C||typeof WEEKS==="undefined")return;
var IX=C.IX,LABS=C.LABS,D=C.D,KEY="mlops-slayreel-v1";
var BASE=WEEKS[0]&&WEEKS[0].n===0?0:1;function wn(i){return i+BASE}

var st=document.createElement("style");
st.textContent=".open{font:500 12px var(--mono);margin-left:8px;white-space:nowrap;text-decoration:none;border:1px solid var(--line);border-radius:999px;padding:1px 8px;background:var(--bg)}.open:hover{border-color:var(--accent)}"+
".crumbs{font:500 13px var(--mono);color:var(--muted);margin:8px 0}.crumbs a{color:var(--muted)}"+
".lesson{background:var(--surface);border:1px solid var(--line);border-radius:8px;padding:20px;display:grid;gap:16px}"+
".lesson h2{font-size:24px}.lesson h3{font:600 13px var(--mono);text-transform:uppercase;letter-spacing:.06em;color:var(--muted);margin-bottom:6px}"+
".lesson ol{margin:0;padding-left:22px;display:grid;gap:8px}"+
".box{border-radius:8px;padding:10px 14px;border:1px solid var(--line)}.box b{display:block;font:600 12px var(--mono);text-transform:uppercase;letter-spacing:.06em;margin-bottom:4px}"+
".okbox{background:var(--soft);border-color:var(--accent)}.xbox{border-color:var(--ink);border-style:dashed}.qbox{background:var(--bg)}.nbox{background:var(--bg);font-size:14px;color:var(--muted)}"+
".labbox{border:1px dashed var(--accent);border-radius:8px;padding:14px;display:grid;gap:10px}.labbox .li{display:grid;gap:2px}"+
".btn{display:inline-block;font-weight:500;text-decoration:none;color:var(--accent-ink);background:var(--accent);border-radius:6px;padding:6px 12px;width:max-content}"+
".pn{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap}.pn a{font-weight:500}"+
".done-row{display:flex;gap:10px;align-items:center;font-weight:500}.done-row input{width:20px;height:20px;accent-color:var(--ok)}"+
".kidea{margin:0;padding-left:20px;display:grid;gap:8px}"+
".lesson pre{margin:0;background:var(--bg);border:1px solid var(--line);border-radius:6px;padding:12px;overflow-x:auto;font:13px/1.5 var(--mono);white-space:pre}"+
".lang{font:500 11px var(--mono);color:var(--muted);text-transform:uppercase;letter-spacing:.06em;margin-bottom:4px}"+
".courses{display:grid;gap:12px;margin-top:12px}.course{background:var(--surface);border:1px solid var(--line);border-radius:8px;padding:14px 16px;display:grid;gap:6px}.course h3{font-size:17px;margin:0}.course .cm{font:500 12px var(--mono);color:var(--muted)}.course p{margin:0}";
document.head.appendChild(st);

function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
var ORDER=[];WEEKS.forEach(function(w,i){w.tasks.forEach(function(t,j){ORDER.push("w"+wn(i)+"d"+(j+1))})});
function loadState(){try{return JSON.parse(localStorage.getItem(KEY))||{done:{}}}catch(e){return {done:{}}}}
function saveState(s){try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}}
function labLink(k){return IX+LABS[k][1]}
function taskInfo(id){var m=/^w(\d+)d(\d+)$/.exec(id);if(!m)return null;var w=WEEKS[+m[1]-BASE];if(!w||!w.tasks[+m[2]-1])return null;return {w:+m[1],d:+m[2],week:w,text:w.tasks[+m[2]-1]}}
function hashOf(id){return "#"+id.replace("d","-d")}
function srcLink(p){var s=L2.SRC[p[0]];return s?'<a href="'+esc(s[1])+'">'+esc(s[0])+': '+esc(p[1])+'</a>':''}

/* "Open lesson" link on every roadmap task */
document.querySelectorAll("input[data-id^=w]").forEach(function(c){
  var id=c.getAttribute("data-id"),lab=c.closest("label");
  if(!lab||!/^w\d+d\d+$/.test(id))return;
  var a=document.createElement("a");a.className="open";a.href=hashOf(id);a.textContent="Open lesson";
  lab.querySelector("span").appendChild(a);
});

/* views and the Labs tab */
var main=document.getElementById("main");
var vDetail=document.createElement("section");vDetail.className="view";vDetail.id="v-detail";main.appendChild(vDetail);
var vLabs=document.createElement("section");vLabs.className="view";vLabs.id="v-labs";main.appendChild(vLabs);
var vCourses=document.createElement("section");vCourses.className="view";vCourses.id="v-courses";main.appendChild(vCourses);
var tabs=document.getElementById("tabs");
var labsTab=document.createElement("a");labsTab.href="#labs";labsTab.textContent="iximiuz Labs";tabs.insertBefore(labsTab,tabs.children[3]);
var coursesTab=document.createElement("a");coursesTab.href="#courses";coursesTab.textContent="Courses";tabs.insertBefore(coursesTab,labsTab);

function linkRow(keys){return '<div class="links">'+keys.map(function(k){return '<a href="'+labLink(k)+'">'+esc(LABS[k][0])+'</a>'}).join("")+'</div>'}
vLabs.innerHTML='<h2 style="margin-top:8px">iximiuz Labs for this roadmap</h2>'+
'<p class="note">Browser playgrounds for Linux, Docker and Kubernetes. They have no GPUs and no ML-specific labs, so use them for the scheduling, Kubernetes, streaming and observability work, and to rehearse before spending on EKS. Each lesson links the playground that fits. Free accounts have limits on concurrent playgrounds and runtime; some content is paid.</p>'+
'<div style="margin:12px 0">'+linkRow(["challenges","tutorials","ckad","roadDocker","fs","net"])+'</div>'+
'<div class="tbl"><table><thead><tr><th>Week</th><th>Where iximiuz helps</th></tr></thead><tbody>'+
C.WEEKLAB.map(function(r,i){var n=wn(i+WEEKS.length-C.WEEKLAB.length);return '<tr><td class="n"><a href="#w'+n+'-d1" style="text-decoration:none">Week '+n+'</a></td><td>'+esc(r)+'</td></tr>'}).join("")+
'</tbody></table></div><h3 style="margin:24px 0 8px;font-size:16px">Playgrounds used</h3>'+linkRow(["ubuntu","docker","k3s","k8s","gitops","vm","jaeger","opensearch"]);
vCourses.innerHTML='<h2 style="margin-top:8px">Free MLOps courses, mapped to this roadmap</h2>'+
'<p class="note">The strongest free material on each topic. Every lesson has its own notes on this site; for more depth it links the matching part of these courses under Same topic in free courses.</p>'+
'<div class="courses">'+L2.COURSES.map(function(c){var s=L2.SRC[c.s]||["",""];return '<article class="course"><h3><a href="'+esc(s[1])+'">'+esc(s[0])+'</a></h3><div class="cm">'+esc(c.by)+' &middot; '+esc(c.cost)+' &middot; '+esc(c.lvl)+' &middot; weeks '+esc(c.wk)+'</div><p>'+esc(c.c)+'</p></article>'}).join("")+'</div>';

function sec(title,body){return '<div><h3>'+title+'</h3>'+body+'</div>'}
function renderDetail(id){
  var t=taskInfo(id),x=D[id];
  if(!t||!x){vDetail.innerHTML='<p class="note">Lesson not found. <a href="#roadmap">Back to the roadmap</a>.</p>';return}
  var s=loadState(),done=!!(s.done&&s.done[id]);
  var i=ORDER.indexOf(id),prev=ORDER[i-1],next=ORDER[i+1];
  function nm(k){var q=taskInfo(k);return "Week "+q.w+", day "+q.d}
  var h='<div class="crumbs"><a href="#roadmap">Roadmap</a> / Week '+t.w+': '+esc(t.week.t)+' / Day '+t.d+'</div><article class="lesson">';
  h+='<div><div class="crumbs" style="margin:0 0 4px">Week '+t.w+' &middot; Day '+t.d+' &middot; about 3 hours</div><h2>'+esc(t.text)+'</h2></div>';
  if(x.n)h+='<div class="box nbox">'+esc(x.n)+'</div>';
  h+=sec("Outcome",'<div>'+esc(x.g)+'</div>');
  var K=L2.K[id];
  if(K&&K.k&&K.k.length)h+=sec("Key ideas",'<ul class="kidea">'+K.k.map(function(q){return '<li>'+esc(q)+'</li>'}).join("")+'</ul>');
  if(K&&K.code)h+=sec("Worked example",'<div class="lang">'+esc(K.code[0])+'</div><pre><code>'+esc(K.code[1].join("\n"))+'</code></pre>');
  h+=sec("Build and measure",'<ol>'+x.s.map(function(q){return '<li>'+esc(q)+'</li>'}).join("")+'</ol>');
  h+='<div class="box okbox"><b>Done when</b>'+esc(x.ok)+'</div>';
  h+='<div class="box xbox"><b>Break it on purpose</b>'+esc(x.x)+'</div>';
  h+='<div class="box qbox"><b>Staff interview question</b>'+esc(x.q)+'</div>';
  if(x.l&&x.l.length)h+='<div class="labbox"><h3 style="margin:0">Practise on iximiuz Labs</h3>'+x.l.map(function(p){return '<div class="li"><a class="btn" href="'+labLink(p[0])+'">'+esc(LABS[p[0]][0])+'</a><span>'+esc(p[1])+'</span></div>'}).join("")+'<span class="note">Opens labs.iximiuz.com. Sign in there to start a playground.</span></div>';
  var docs=(x.d||[]).concat(t.week.links.filter(function(l){return !(x.d||[]).some(function(e){return e[1]===l[1]})}));
  h+=sec("Read first",'<div class="links">'+docs.map(function(l){return '<a href="'+esc(l[1])+'">'+esc(l[0])+'</a>'}).join("")+'</div>');
  if(K&&K.src&&K.src.length)h+=sec("Same topic in free courses",'<div class="links">'+K.src.map(srcLink).join("")+'</div>');
  h+='<label class="done-row"><input type="checkbox" id="lessonDone"'+(done?' checked':'')+'> Mark this day done</label>';
  h+='<div class="pn"><span>'+(prev?'<a href="'+hashOf(prev)+'">&larr; '+nm(prev)+'</a>':'')+'</span><span>'+(next?'<a href="'+hashOf(next)+'">'+nm(next)+' &rarr;</a>':'<a href="#projects">Projects &rarr;</a>')+'</span></div></article>';
  vDetail.innerHTML=h;
  var cb=document.getElementById("lessonDone");
  cb.addEventListener("change",function(){
    var s2=loadState();s2.done=s2.done||{};
    if(cb.checked)s2.done[id]=true;else delete s2.done[id];
    saveState(s2);
    var mc=document.querySelector('input[data-id="'+id+'"]');
    if(mc){mc.checked=cb.checked;mc.dispatchEvent(new Event("change",{bubbles:true}))}
  });
}

function route2(){
  var h=(location.hash||"").slice(1),m=/^w(\d+)-d(\d+)$/.exec(h),all=document.querySelectorAll(".view");
  if(m){
    all.forEach(function(v){v.classList.remove("on")});
    renderDetail("w"+m[1]+"d"+m[2]);vDetail.classList.add("on");
    document.querySelectorAll("#tabs a").forEach(function(a){if(a.getAttribute("href")==="#roadmap")a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
    try{window.scrollTo(0,0)}catch(e){}
  }else if(h==="labs"){
    all.forEach(function(v){v.classList.remove("on")});
    vLabs.classList.add("on");
    document.querySelectorAll("#tabs a").forEach(function(a){if(a.getAttribute("href")==="#labs")a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
  }else if(h==="courses"){
    all.forEach(function(v){v.classList.remove("on")});
    vCourses.classList.add("on");
    document.querySelectorAll("#tabs a").forEach(function(a){if(a.getAttribute("href")==="#courses")a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
  }else{vDetail.classList.remove("on");vLabs.classList.remove("on");vCourses.classList.remove("on")}
}
addEventListener("hashchange",route2);route2();
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
