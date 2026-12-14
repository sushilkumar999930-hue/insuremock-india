const iii='https://www.insuranceinstituteofindia.com/',lic='https://licindia.in/careers',nic='https://nationalinsurance.nic.co.in/recruitment'
const common='C01–10 · Insurance basics, contracts, principles, rating, claims, documents, service, grievances and agent responsibilities. '
const professional=iii+'documents/d/guest/professional-examination-only-contents-2026-1'
const base='Practice topics only. A current exam notification could not be verified. Confirm the cycle and post before relying on the pattern.'
const sources=[
...[ 'L01–09 · Life protection, planning, traditional and linked plans, applications, valuation, documentation, underwriting and claims.','G01–05 · Documentation, rating, retail, commercial insurance and claims.','H01–05 · Healthcare, documents, products, underwriting and claims.'].map(x=>['III · IC-38 · 2023 edition',iii+'web/guest/new-ic-38-ia',common+x+(x.startsWith('H')?'':' Also H01–05 • health systems, documents, products, underwriting and claims.')]),
['IRDAI · AM recruitment 2024 · §11 and Phase II annexure','https://irdai.gov.in/document-detail?documentId=5481330','Phase I • 40 questions each in reasoning, English, general awareness and quantitative aptitude. 160 marks, 90 minutes, −¼ per error. Phase II • Three descriptive papers of 100 marks and 60 minutes each. English, economic and social issues impacting insurance, and insurance and management. Interview follows.'],
['LIC · AAO Generalist 2025', 'https://licindia.in/documents/d/guest/aao-generalist-notification-2025-final','Prelims • Reasoning 35, quantitative aptitude 35, qualifying English 30. Mains • Reasoning, GK and current affairs, data analysis and interpretation, insurance and financial markets, 30 questions each. Qualifying English writing. Specialist papers excluded.'],
['LIC · ADO open market 2022–23 · archived','https://licindia.in/documents/d/guest/sz-chennai-employment-notice-notification-22-23','Prelims • Reasoning, numerical ability and English. Mains • Reasoning and numbers 50, awareness and English 50, insurance and financial marketing 60. Employee and agent categories differ.'],
['LIC Assistant',lic],['NIACL AO','https://www.newindia.co.in/recruitment/list'],['NIACL Assistant','https://www.newindia.co.in/recruitment/list'],
['NICL · AO Generalist 2024–25',nic,'Prelims • English, reasoning, quantitative aptitude. Mains • Reasoning, English, general awareness, computer knowledge and quantitative aptitude, 50 each. English essay, précis and comprehension. Specialist streams differ.'],
['NICL · Assistant 2024',nic,'Prelims • English, reasoning, numerical ability. Mains • Reasoning, English, numerical ability, general awareness and computer knowledge, 40 each in 120 minutes. Regional language test separate.'],
['UIIC · AO Generalist 2026','https://uiic.co.in/web/recruitment/details/1620','Tier I • English 30, reasoning 35, quantitative aptitude 35. Tier II • English 40, reasoning 50, quantitative aptitude 50, financial sector awareness 40, computer knowledge 20. Letter and essay. Hindi Officer stream differs.'],['UIIC · Assistant 2023 / 2024 handout','https://uiic.co.in/web/recruitment/details/205','Reasoning, English, numerical ability, general awareness and computer knowledge. 40 questions each, 250 marks and 120 minutes. Regional language assessment separate.'],['OICL AO','https://orientalinsurance.org.in/careers'],['OICL Assistant','https://orientalinsurance.org.in/careers'],['GIC Re','https://www.gicre.in/'],['AIC','https://www.aicofindia.com/'],
['ECGC · PO Generalist 2025–26','https://main.ecgc.in/english/career-with-ecgc/','Reasoning 50, English 40, computer knowledge 20, general awareness 40 and quantitative aptitude 50. Descriptive English • essay and précis. Rajbhasha paper excluded.'],
...['IC 01, IC 02, IC 11 and IC 14 • Principles, life, general and regulations.','IC 22, 27, 29 and 45 • Life and general underwriting, health and claims.','IC 81, 85, 86, 90 and 99 • Life mathematics, reinsurance, risk, HR and assets.'].map(x=>['III · Professional subject catalogue 2026',professional,x+' Selected topics only. Check credit and compulsory subject rules for your chosen qualification.']),
['III · Broker syllabus · historical regulations',iii+'documents/10156/662bc8ea-2065-45ee-969c-5be4c66f0470','Broker roles, principles, law, risk management and specialist lines. The document references 2013 regulations. Verify current rules separately.'],
['III · Surveyor subject catalogue',iii+'documents/d/guest/surveyors-exams-syllabus-1','Survey principles and loss assessment, fire, cargo, hull, engineering, motor, miscellaneous, loss of profits and crop. Choose the applicable specialist paper.'],
['III · Corporate agent · 2023',iii+'web/guest/new-ic-38-ca',common+'C10 covers corporate agents. Life, general and health material varies by stream.'],
['III · Insurance marketing firm · 2023',iii+'web/guest/new-ic-38-imf',common+'C10 covers insurance marketing firms. Composite material includes life, health and general insurance.'],
['PoSP · confirm training with your appointing entity',iii+'web/guest/agent-exam']]
function syllabus(i){
let [label,url,body]=sources[i]
return `<details class=source><summary>${body?'Source and topics':'Syllabus unverified'} · ${label}</summary><p>${body||base}</p><a href="${url}" target="_blank" rel="noopener noreferrer">${body?'View official source':'Visit institution'} ↗</a><p>This reference applies to the listed edition or cycle. Original practice selections. Later amendments, current affairs, language tests and specialist syllabi may require separate study.</p></details>`
}
const prompts=[
['English · essay','Explain how digital claims can improve inclusion without excluding customers who lack smartphones.','Define inclusion, contrast convenience with access barriers, propose assisted channels and describe one measurable outcome.'],
['English · précis','Summarise in about 30 words. A district insurer introduced electronic claim forms to shorten processing times. Although urban claimants welcomed the change, many rural families needed help attaching medical bills. The insurer therefore retained paper submissions at branches and introduced trained facilitators at local service centres. It also tracked abandoned submissions, rather than counting only completed forms. Over the next quarter more customers successfully filed claims, while requests for help identified which parts of the form remained confusing.','Include the digital change, access barrier, assisted alternatives and outcome. Use your own words and avoid adding recommendations.'],
['English · comprehension','A branch halved its median claim time, yet complaints increased. Most complaints came from customers whose documents were repeatedly requested. Why can both observations hold? Suggest two indicators to track.','The median hides the slowest cases. Consider the 90th percentile, repeat requests or complaint rate per claim.'],
['English · correspondence','Write an email requesting an itemised hospital bill. Explain why it is required, the submission channel and how the customer can seek assistance.','Use a clear subject, reference, courteous request and secure channel. Avoid promising approval.'],
['Economic and social issues','Compare penetration and density. Explain how an ageing population, a pandemic and rural distribution costs can affect the two indicators differently.','Define both denominators. Discuss income, premiums, demand, correlated claims and affordable distribution.'],
['Insurance and management','A flood affects many insured properties simultaneously. Recommend a response covering underwriting, reinsurance, claim staffing and board oversight.','Address concentration, catastrophe layers, triage, escalation, conflicts and reporting.'],
['Report and situation analysis','Draft a report on 80 delayed claims out of 400. Of the delayed cases, 48 lack bills and 32 await inspection. Recommend an action for each cause.','Overall delay is 20%. Missing bills account for 60% of delays. Assign owners, timelines and follow-up measures.'],
['English · letter','Write a formal letter to the branch manager requesting correction of a misspelt policyholder name. Mention documentation and ask for written confirmation.','Include address, date, subject, policy reference, requested correction, supporting proof and closing. Use fictitious details.']]
function writing(i,j=0){
let list=({3:[0,1,2,3,4,5],4:[3,6,1],9:[0,1,2],11:[7,0],17:[0,1]})[i],p=prompts[list[j]],key='essay-'+list[j]
show('Writing practice · Self-review',`<div class=row><button onclick="choose(${i})">← Tests</button><select aria-label="Writing topic" onchange="writing(${i},+this.value)">${list.map((k,n)=>`<option value="${n}" ${n===j?'selected':''}>${prompts[k][0]}</option>`).join('')}</select></div><p>${p[1]}</p><textarea aria-label="Your answer" rows="9" placeholder="Write here…"></textarea><p id=words></p><details><summary>Review checklist</summary>${p[2]}</details>`)
let field=modal.querySelector('textarea')
try{field.value=localStorage.getItem(key)||''}catch{}
field.oninput=()=>{let msg='';try{localStorage.setItem(key,field.value);msg=' · Saved on this browser'}catch{}$('#words').textContent=(field.value.match(/\S+/g)||[]).length+' words'+msg}
field.oninput()
}
function browse(i){
let entries=new Map()
for(let s of sets(i)){
 if(s.full||s.long||hindi&&(s.pair||s.english))continue
 for(let q of build(i,s,hindi))if(!entries.has(q[0]))entries.set(q[0],{name:s.name,q,options:shuffle(q.slice(1,5))})
}
show(exams[i][0],`<button onclick="choose(${i})">← ${hindi?'टेस्ट':'Tests'}</button><label><input type=search id=findQ placeholder="${hindi?'प्रश्न खोजें':'Search questions or topics'}"></label><p id=totalQ></p><div id=listQ></div>`)
function list(){
 const query=$('#findQ').value.trim().toLowerCase()
 const found=[...entries.values()].filter(({name,q})=>(name+' '+q.join(' ')).toLowerCase().includes(query))
 $('#totalQ').textContent=found.length+(hindi?' प्रश्न':' questions')
 $('#listQ').innerHTML=found.map(({name,q,options},j)=>`<hr><b>${name}</b><p>${j+1}. ${q[0]}</p><ol type=A>${options.map(o=>'<li>'+o+'</li>').join('')}</ol><details class=source><summary>${hindi?'उत्तर देखें':'Show answer'}</summary><b>${q[1]}</b><p>${q[5]}</p></details>`).join('')
}
$('#findQ').oninput=list
list()
}
