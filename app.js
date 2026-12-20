const $=s=>document.querySelector(s), modal=$('dialog')
const paths=[
'M12 21S2 14 2 8a5 5 0 0 1 10-1A5 5 0 0 1 22 8C22 14 12 21 12 21M4 12h5l2-3 2 6 2-3h5',
'M2 12a10 9 0 0 1 20 0Q19 9 16 12Q12 9 8 12Q5 9 2 12M12 2v1m0 8v8a2 2 0 0 0 4 0',
'M12 2l9 4v6q0 6-9 10-9-4-9-10V6ZM12 8v7m-3.5-3.5h7',
'M2 8l10-6 10 6ZM5 11v7m5-7v7m4-7v7m5-7v7M2 21h20',
'M3 7h18v14H3ZM8 7V3h8v4M3 12h18m-9 0v3',
'M2 9l10-5 10 5-10 5ZM6 12v6q6 4 12 0v-6M22 9v8',
'M4 20V10m7 10V4m7 16v-7',
'M9 3H4v18h16V3h-5M9 2h6v4H9Zm-1 9h8m-8 5h6',
'M12 2a10 10 0 1 0 .01 0M12 6v6l4 2',
'M4 12h16m-6-6 6 6-6 6',
'M12 2a10 10 0 1 0 .01 0M7 12l3 3 7-7']
const icon=i=>'<svg viewBox="0 0 24 24"><path d="'+paths[i]+'"/></svg>'
$('#progress').insertAdjacentHTML('afterbegin',icon(6))
let exams=[
['IC-38 Life Insurance','Life Insurance Agent',1,'CLAK'],
['IC-38 General Insurance','General Insurance Agent',1,'CGUK'],
['IC-38 Health Insurance','Health Insurance Agent',1,'CHAK'],
['IRDAI Assistant Manager','Phase I mock & Phase II writing',2,'REQDVFCU'],
...['LIC AAO','LIC ADO','LIC Assistant','NIACL AO','NIACL Assistant','NICL AO','NICL Assistant','UIIC AO','UIIC Assistant','OICL AO','OICL Assistant','GIC Assistant Manager','AIC Management Trainee','ECGC PO'].map((x,i)=>[x,['Life Insurance Corporation of India','New India Assurance','National Insurance Company','United India Insurance','Oriental Insurance Company','General Insurance Corporation of India','Agriculture Insurance Company of India','Export Credit Guarantee Corporation'][i<3?0:i<11?Math.floor((i-3)/2)+1:i-8],3,'QDV'+(i<3?'L':i==11?'B':'G')+'RE']),
['III Licentiate','Insurance Institute of India',4,'CLGH'],
['III Associateship','Insurance Institute of India',4,'UFKB'],
['III Fellowship','Insurance Institute of India',4,'BFUE'],
['Insurance Broker','Broker qualification practice',4,'GUBR'],
['Insurance Surveyor','Surveyor & loss assessor practice',4,'GUKC'],
['Corporate Agent','Specified person practice',1,'ALGH'],
['Insurance Marketing Firm','Insurance salesperson practice',1,'ARLC'],
['PoSP','Point of Sales Person practice',1,'ACGH'],
['IC-38 Comprehensive Mock Test','Life, General and Motor Insurance',1,'comprehensive']]
// Stable public SEO route slugs; the exam array index continues to drive the existing simulator.
const examSlugs=["ic-38-life-insurance","ic-38-general-insurance","ic-38-health-insurance","irdai-assistant-manager","lic-aao","lic-ado","lic-assistant","niacl-ao","niacl-assistant","nicl-ao","nicl-assistant","uiic-ao","uiic-assistant","oicl-ao","oicl-assistant","gic-assistant-manager","aic-management-trainee","ecgc-po","iii-licentiate","iii-associateship","iii-fellowship","insurance-broker","insurance-surveyor","corporate-agent","insurance-marketing-firm","posp","ic-38-comprehensive"];
const categories=['All Exams','IC-38 & Agents','IRDAI','Recruitment','Professional'],colors=[['#00856b','#def8ee'],['#3069d9','#e6efff'],['#8050ce','#f2eaff'],['#bc6916','#fff1df'],['#147498','#def5fd'],['#ca5079','#ffeaf1']]
let filter=0,search=$('input')
function render(f=filter){
filter=f
$('.filters').innerHTML=categories.map((x,i)=>`<button class="${i===f?'on':''}" onclick="render(${i})">${x}</button>`).join('')
$('.grid').innerHTML=exams.map(([name,desc,c,t],i)=>{
if(f&&c!==f||!normalize(name+desc+categories[c]).includes(normalize(search.value)))return ''
let [fg,bg]=colors[i%6]
return `<article style="--bg:${bg};--fg:${fg}"><div class=row><div class=icon>${icon(i<4?i:c===4?5:4)}</div><small>${i<3?'IC-38':c===1?'Agent':categories[c]}</small></div><h3>${name}</h3><p>${desc}</p><div class=meta><span>${icon(7)}${sets(i).length} Mock Tests</span><span>${icon(8)}${t==="comprehensive"?"60":i===3?"10–90":"10–50"} min</span></div><a class="exam-detail-link" href="/mock-tests/${examSlugs[i]}/">${name} preparation topics &amp; exam pattern</a><button onclick="choose(${i})">View Tests ${icon(9)}</button></article>`
}).join('')||'No matches. Try another exam or filter.'
}
function normalize(x){return x.toLowerCase().replace(/[^a-z0-9]/g,'')}
search.oninput=()=>render();render()
let timer,id,set,questions,answers,index,end,active=false,records=[]
try{records=JSON.parse(localStorage.insure||'[]')}catch{}
function show(title,body){
modal.innerHTML=`<div class=row><strong>${title}</strong><button aria-label="Close" onclick="leave()">✕</button></div><hr>${body}`
if(!modal.open)modal.showModal()
modal.scrollTop=0
}
function leave(){if(active&&!confirm('Exit and discard this attempt?'))return;active=false;clearInterval(timer);modal.close()}
modal.oncancel=e=>{e.preventDefault();leave()}
let hindi=false,full=false
function openFreeMock(){
  id=exams.findIndex(exam=>exam[3]==='comprehensive')
  show('IC-38 · Free mock 1','<p>50 questions · 60 minutes. Starting uses your one free IC-38 Comprehensive attempt.</p><button class="option" onclick="hindi=false;start(0)">Start in English →</button><button class="option" onclick="hindi=true;start(0)">हिन्दी में शुरू करें →</button>')
}
function choose(i){
id=i
const all=sets(i)
if(exams[i][3]==='comprehensive'){
  show(exams[i][0], '<p>Life, General &amp; Motor · 50 questions · 60 minutes. One free start on Mock 1 per Google account.</p><button class="primary" onclick="showPlans()">View access plans</button><div class=row><button onclick="hindi=false;choose(id)">English</button><button onclick="hindi=true;choose(id)">हिन्दी</button></div>'+all.map((paper,j)=>'<button class=option onclick="start('+j+')">'+(hindi?'मॉक टेस्ट '+(j+1):paper.name)+' · '+(j===0?'Free':j===15?'Pass bonus':'Pass')+'</button>').join(''))
  return
}
show(exams[i][0],syllabus(i)+`<button class=option onclick="browse(${i})">${hindi?"प्रश्न बैंक":"Question bank"} · ${hindi?"बिना टाइमर":"Untimed"} →</button>`+([3,4,9,11,17].includes(i)?`<button class=option onclick="writing(${i})">Descriptive writing · Self-review →</button>`:"")+`<div class=row><button class="${!hindi?'primary':''}" onclick="hindi=false;choose(id)">English</button><button class="${hindi?'primary':''}" onclick="hindi=true;choose(id)">हिन्दी</button></div><p>${hindi?'हर प्रश्न के लिए एक मिनट और एक अंक। गलत उत्तर पर अंक नहीं कटेंगे।':'Drills • 1 minute per question, +1 correct, no penalty. Topics overlap. ${i===3?"Phase I simulation uses its own marking.":""}'}</p>`+all.map((s,j)=>(s.pair||s.english)&&hindi?'':`<button class=option onclick="start(${j})">${j+1}. ${s.name} · ${s.full?160:s.long?50:10} ${hindi?'प्रश्न':'Q'}</button>`).reverse().join(''))
}
function shuffle(arr){for(let i=arr.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]]}return arr}
let starting=false
async function start(j){
if(starting||active)return
starting=true
const spec=sets(id)[j]
let rows
try {
  rows=spec.paper==null ? build(id,spec,hindi) : await packPaper(j,hindi)
} catch(error){alert(error.message);return} finally {starting=false}
if(!rows || active || !modal.open)return
set=j;active=true;index=0;answers=[]
full=!!sets(id)[j].full

questions=(full?rows:shuffle(rows)).map(q=>[q,shuffle(q.slice(1,5))])
end=Date.now()+(full?90:sets(id)[j].paper!=null?60:questions.length)*60000
draw();timer=setInterval(tick,500)
}
function tick(){
let t=Math.ceil((end-Date.now())/1000)
if(t<=0)return finish()
$('#time').textContent=Math.floor(t/60)+':'+String(t%60).padStart(2,'0')
}
function draw(){
let [q,opts]=questions[index]
let nav=full?`<p><b>${parts[Math.floor(index/40)]}</b> · ${answers.filter(Boolean).length} answered · −¼ per error</p><select aria-label="Jump to question" onchange="index=+this.value;draw()">${questions.map((_,k)=>`<option value="${k}" ${index===k?'selected':''}>${parts[Math.floor(k/40)]} · ${k+1} ${answers[k]?'✓':''}</option>`).join('')}</select><button onclick="delete answers[index];draw()">Clear answer</button>`:'' 
show(exams[id][0]+' · Mock '+(set+1),`<div class=row>${hindi?"प्रश्न":"Question"} ${index+1} / ${questions.length} <b id=time></b></div>${nav}<h3>${q[0]}</h3>${opts.map((x,i)=>`<button class="option ${answers[index]===x?'selected':''}" onclick="answers[index]=questions[index][1][${i}];draw()">${'ABCD'[i]}. &nbsp; ${x}</button>`).join('')}<hr><div class=row><button ${index?'':'disabled'} onclick="index--;draw()">${hindi?"पिछला":"Previous"}</button><button onclick="if(confirm('Submit with '+answers.filter(Boolean).length+' answers?'))finish()">${hindi?"जमा करें":"Submit"}</button>${index<questions.length-1?'<button class=primary onclick="index++;draw()">Next / आगे →</button>':''}</div>`)
tick()
}
function finish(){
clearInterval(timer);active=false
let correct=questions.filter(([q],i)=>answers[i]===q[1]).length
let wrong=answers.filter(Boolean).length-correct
let score=correct-(full?wrong/4:0)
let detail=full?parts.map((part,j)=>part+' · '+questions.slice(j*40,j*40+40).reduce((v,[q],k)=>v+(answers[40*j+k]===q[1]?1:answers[40*j+k]?-.25:0),0)+' / 40').join('<br>'):'' 
records.unshift({id,set,score,total:questions.length,date:new Date().toLocaleDateString('en-IN')})
try{localStorage.insure=JSON.stringify(records)}catch{}
show(hindi?'उत्तर समीक्षा':'Answer review',`<h2>${score} / ${questions.length} ${full?"marks":hindi?"सही":"correct"}</h2><p>${detail}</p><p>${correct} correct · ${wrong} incorrect · ${questions.length-answers.filter(Boolean).length} skipped</p><button class=primary onclick="choose(id)">${hindi?"अभ्यास देखें":"View tests"}</button>`+questions.map(([q],i)=>`<hr><strong>${i+1}. ${q[0]}</strong><p>${hindi?"आपका उत्तर":"Your answer"} — ${answers[i]||'Skipped'}<br><b>${hindi?"सही उत्तर":"Correct"} — ${q[1]}</b><br>${q[5]}</p>`).join(''))
}
function historyView(){show('My Progress','<p>Attempts on this browser</p>'+(records.map(r=>`<button class=option onclick="choose(${r.id})">${r.date} · ${exams[r.id][0]} · Mock ${r.set+1} <b>${r.score}/${r.total||10}</b></button>`).join('')||'Complete your first mock test to see your scores here.'))}
function faq(){show('FAQs','<details open><summary>How many exams are covered?</summary>27 practice tracks, counting IC-38 streams separately. Availability and eligibility vary by notification.</details><details><summary>Are these official papers?</summary>No. These original practice sets share questions across exams. Check each test menu for source dates and scope. Check official notices for current patterns.</details><details><summary>How do tests work?</summary>Short drills last 10 minutes and mixed tests last 50 minutes. IC-38 Comprehensive papers last 60 minutes. The IRDAI Phase I simulation lasts 90 minutes. Submit or wait for automatic scoring. Refreshing ends an unfinished attempt.</details>')}
function about(){show('About InsureMock','Independent insurance exam practice. One free IC-38 comprehensive Mock 1 start per Google account. Paid passes use the same account. Scores stay in this browser when local storage is available.')}

// Old home and #tests links keep working. Deep links open the relevant test menu only;
// starting a test, signing in, consuming a trial or paying still requires the existing user action.
const linkedExam = new URLSearchParams(window.location.search).get('exam');
if(linkedExam){const linkedIndex=examSlugs.indexOf(linkedExam);if(linkedIndex>=0)choose(linkedIndex)}
