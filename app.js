'use strict'
const $=id=>document.getElementById(id), app=$('app'), modal=$('modal')
const colors=['#ffacda','#b9a7ff','#ffad65','#91e7d6','#ffdc55','#bff857']
const icons={down:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',next:'M4 12h16m-7-7 7 7-7 7',data:'M3 5h18v6H3zM3 14h18v6H3zM6 8h1m-1 9h1',search:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6',grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',list:'M3 5h2m4 0h12M3 12h2m4 0h12M3 19h2m4 0h12',book:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',check:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM7 12l3 3 7-7',star:'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z',clock:'M3 12a9 9 0 1 0 2-6L3 8m0-5v5h5m4-1v5l3 2',close:'M5 5l14 14M5 19 19 5',open:'M5 19 19 5M6 5h13v13'}
function icon(k){return '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="2.1" aria-hidden="true"><path d="'+icons[k]+'"/></svg>'}
const phase2=phaseData.map((q,index)=>{
 const base=problems[q.original-1]
 return {...q,id:253+index,phase:2,priority:q.original?'Revisit':'New',src:q.url.startsWith('https://neetcode.io/')?'NeetCode':'LeetCode',desc:base?.desc||q.desc,hint:base?.hint||q.hint}
})
const catalog=problems.concat(phase2)
const codeFor=p=>p.phase?'P2-'+pad(p.id-252,3):pad(p.id,3)
const phaseStats=()=>[phase2,phase2.filter(p=>!p.original),phase2.filter(p=>p.original)].map(a=>[a.filter(solved).length,a.length])
const key='bytegym-python-v1',zip='DSA_Complete_Study_Kit.zip',statuses=['Unattempted','Attempted','With hint','Solved','Mastered']
let state={q:{},c:{}},view='grid',timer
function toast(t){$('toast').textContent=t;clearTimeout(timer);timer=setTimeout(()=>$('toast').textContent='',3500)}
try{state=JSON.parse(localStorage.getItem(key))||state}catch{toast('Storage unavailable. Export your progress before leaving.')}
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{alert('Storage unavailable. Use My data to export before leaving.')}}
const pad=(n,width=2)=>String(n).padStart(width,'0'), solved=p=>(state.q[p.id]?.s||0)>=3, chapter=i=>problems.filter(p=>p.ch===i), done=i=>!!state.c[i]?.done
function day(){let d=new Date();return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000)}
const reviewDays=[1,3,7,14,30,60,90], reviewTasks=['Rewrite without notes.','Solve from scratch and explain time and space complexity.','Identify the pattern without hints; test edge cases.','Solve under interview conditions without assistance.','Complete a blind recall test and explain alternatives.','Test long-term retention without notes.','Final mastery test: solve and justify correctness and complexity.'];
const due=p=>!!state.q[p.id]?.due&&state.q[p.id].due<=day()
function art(i){
const mark=['O(n)','[ ]','Aa','#','↔','▤','Σ','⇅','½','∞','≡','▦','Y','▲','{ }','⋈','⌁','★','ƒ','xy','01','T'][i]
let base=['#ffd846','#a5fb62','#fb9ed8','#ffe364','#ffc8ed','#ff9061'][i%6]
let s=''
if(i%4===0)s='<circle cx="80" cy="68" r="47"/><circle fill="'+base+'" cx="77" cy="62" r="47"/><path d="M77 21v7m-40 35h6m34 35v6m34-41h7"/>'
else if(i%4===1) s=[0,1,2].map(j=>'<g transform="translate(0 '+(j*17)+')"><path fill="'+['#ff995a','#ffaade',base][2-j]+'" d="M29 68l50-23 53 22v10L80 101 29 78Z" transform="translate(0 -19)"/><path fill="'+[base,'#ffacdd','#ffda56'][j]+'" d="M29 49l50-23 53 22-52 24Z"/></g>').reverse().join('')
else if(i%4===2)s='<path fill="'+base+'" d="M19 43q0-21 25-21h73q25 0 25 24v28q0 18-24 18h-17l-23 22 1-22H44q-25 0-25-20Z"/>'
else s='<path fill="'+base+'" d="M80 9l14 22 28-9-3 29 27 10-23 16 8 26-31-5-14 21-16-21-26 8 1-28-27-11 24-15-7-27 29 7z"/>'
return '<svg aria-hidden="true" viewBox="0 0 160 130"><g stroke="#17141d" stroke-width="3.5" stroke-linejoin="round" transform="rotate(-9 80 65)"><g style="filter:drop-shadow(3px 4px #17141d)">'+s+'</g><text x="80" y="'+(i%4===1?57:i%4===2?74:81)+'" text-anchor="middle" stroke-width="1.4" fill="#17141d" font-family="dm,sans-serif" font-weight="700" font-size="'+(i%4===1?29:i===0?31:48)+'">'+mark+'</text></g><path d="M18 77l3 9 9 3-9 4-3 9-3-9-9-4 9-3Zm115-63 3 10 9 3-9 3-3 10-3-10-9-3 9-3Z" fill="white" stroke="#17141d" stroke-width="2.8"/></svg>'
}
const dl=(f,title='Download')=>'<a class="btn small" href="files/'+f+'" download>'+icon('down')+title+'</a>'
const search=(ph)=>'<div class="search">'+icon('search')+'<input type="search" aria-label="'+ph+'" id="query" placeholder="'+ph+'"></div>'
function stats(){
let n=problems.filter(solved).length,r=catalog.filter(due).length
return '<section class="stats">'+[['check',n,252,'Problems solved','#practice?status=Solved'],['book',chapters.filter((c,i)=>done(i)).length,22,'Chapters finished','#home?done=1'],['star',problems.filter(p=>p.priority==='Core'&&solved(p)).length,63,'Core solved','#practice?type=Core'],['clock',r,null,'Reviews due','#reviews']].map(([k,a,b,label,url],i)=>'<a href="'+url+'" class="stat"><div class="badge" style="--bg:'+['#c2fb4a','#ff9ed1','#ffdc55','#ab97ff'][i]+'">'+icon(k)+'</div><span><strong>'+a+(b?' <small>/ '+b+'</small>':'')+'</strong>'+label+'</span></a>').join('')+'</section>'
}
function home(params){
const next=chapters.findIndex((c,i)=>!done(i)),started=Object.keys(state.c).length||Object.keys(state.q).some(k=>+k<=252)
app.innerHTML='<section class="hero"><img src="mascot.svg" alt="Smiling retro computer mascot flashing a peace sign"><div class="eyebrow">✦ &nbsp; PYTHON EDITION</div><h1>DSA <em>Playground</em></h1><p>22 chapters &nbsp; / &nbsp; 252 problems &nbsp; / &nbsp; 96 patterns</p><div class="actions"><a class="btn lime" href="'+(next<0?'#practice':'#chapter/'+next)+'">'+(next<0?'Practice now':started?'Continue learning':'Start learning')+icon('next')+'</a><a class="btn" href="files/'+zip+'" download>'+icon('down')+'Download kit</a></div></section>'+stats()+phasePromo()+'<div class="between heading"><h2>Course chapters <span class="number" id="count"></span></h2><div class="tools">'+search('Search chapters')+'<div class="sqgroup">'+['grid','list'].map(k=>'<button id="'+k+'" aria-label="'+k+' view">'+icon(k)+'</button>').join('')+'</div></div></div><div id="cards"></div>'
function render(){
 let n=0
 $('cards').className='grid '+(view==='list'?'list':'')
 for(let k of ['grid','list']){$(k).className=view===k?'on':'';$(k).setAttribute('aria-pressed',view===k);$(k).onclick=()=>{view=k;render()}}
 let html=chapters.map((c,i)=>{
 if(!(pad(i)+' '+c.name).toLowerCase().includes($('query').value.toLowerCase().trim())||params.has('done')&&!done(i))return ''
 n++
 let amount=i?chapter(i).filter(solved).length:(state.c[i]?.lessons||[]).length, total=i?12:2
 return '<article class="card"><div class="art" style="--bg:'+colors[i%6]+'">'+art(i)+'<span class="tag">CH '+pad(i)+'</span><a class="square" aria-label="Download '+c.name+'" '+(i?'href="files/'+c.files[0]+'" download':'href="#chapter/0"')+'>'+icon(i?'down':'open')+'</a></div><button class="cardbody" onclick="location.hash=\'chapter/'+i+'\'"><h3>'+c.name+'</h3><div class="between"><span>'+amount+' / '+total+(i?' solved':' lessons')+'</span><span>'+(done(i)?'✓ Done':Math.round(amount/total*100)+'%')+'</span></div><div class="track"><div style="width:'+amount/total*100+'%"></div></div></button></article>'}).join('')
 $('count').textContent=n
 $('cards').innerHTML=html||'<p>No matching chapters.</p>'
}
if(params.has('done'))$('cards').insertAdjacentHTML('beforebegin','<a class="btn small" style="margin-bottom:15px;width:fit-content" href="#home">Finished only ×</a>')
$('query').oninput=render;render()
if(params.has('done'))$('cards').scrollIntoView()
}
function title(t,desc){return '<section class="page"><a class="back" href="#home">← Dashboard</a><h2>'+t+'</h2><p class="sub">'+desc+'</p></section>'}
function course(i){
 const c=chapters[i],d=state.c[i]||{},lessons=d.lessons||[]
 app.innerHTML=title(pad(i)+' / '+c.name,c.tip)+'<section class="panel">'+c.files.map((f,j)=>'<div class="between" style="flex-wrap:wrap;margin:8px 0"><h3>'+(i?'Chapter PDF & assessment':j?'0.2 Space complexity':'0.1 Time complexity')+'</h3><div class="actions"><a class="btn small" target="_blank" rel="noopener" href="files/'+f+'">Read PDF '+icon('open')+'</a>'+dl(f)+(i?'':'<button class="btn small '+(lessons.includes(j)?'lime':'')+'" onclick="lesson('+j+')">'+(lessons.includes(j)?'✓ Studied':'Mark studied')+'</button>')+'</div></div>').join('')+'<hr><div class="between" style="flex-wrap:wrap"><div class="flex"><b>Assessment</b><input aria-label="Score out of 20" id="score" type="number" min="0" max="20" placeholder="—" value="'+(d.score??'')+'"> / 20</div><button id="finish" class="btn small '+(done(i)?'lime':'')+'">'+(done(i)?'✓ Finished · Undo':'Mark chapter finished')+'</button></div><p class="sub">'+(i?'Score yourself with the chapter answer key.':'Add the scores of both 10-mark assessments.')+' Scores save automatically. Target 16/20.</p></section>'+(i?'<div class="between"><h3>Practice problems</h3><strong id="tally"></strong></div><p class="sub">Select a title for hints, notes and review dates.</p><div id="rows"></div>':'')+'<div class="actions"><a class="btn lime" href="'+(i<21?'#chapter/'+(i+1):'#reviews')+'">'+(i<21?'Next chapter':'Review')+icon('next')+'</a></div>'
 $('score').oninput=e=>{let el=e.target;if(el.checkValidity()){state.c[i]={...state.c[i],score:el.value===''?null:Number(el.value)};save()}else el.reportValidity()}
 $('finish').onclick=()=>{state.c[i]={...state.c[i],done:!done(i)};save();course(i)}
 if(i)showRows(chapter(i))
}
function lesson(j){let d=state.c[0]||{},a=new Set(d.lessons);a.has(j)?a.delete(j):a.add(j);state.c[0]={...d,lessons:[...a]};save();course(0)}
const opts=(items,selected)=>items.map((x,i)=>'<option '+(selected===x?'selected':'')+'>'+x+'</option>').join('')
function showRows(ps){
 if($('tally'))$('tally').textContent=ps.filter(solved).length+' / '+ps.length+' solved'
 $('rows').innerHTML=ps.map(p=>{
 let r=state.q[p.id]||{}
 return '<div class="row"><span class="micro">'+codeFor(p)+'</span><button class="grow" onclick="detail('+p.id+')">'+p.title+'<small>'+(p.phase?'P2 · '+p.group+' · ':'')+p.src+' · '+p.priority+(p.original?' · Phase 1 #'+pad(p.original,3)+(solved(problems[p.original-1])?' ✓':''):'')+(due(p)?' · Review due':'')+(r.note?' · Note saved':'')+'</small></button><span class="pill '+p.level+'">'+p.level+'</span><select class="'+(solved(p)?'done':'')+'" aria-label="Status of '+p.title+'" onchange="setStatus('+p.id+',this.selectedIndex)">'+opts(statuses,statuses[r.s||0])+'</select><a class="square" target="_blank" rel="noopener" href="'+p.url+'" aria-label="Open '+p.title+'">'+icon('open')+'</a></div>'
 }).join('')||'<p class="panel">No matching problems. Try a different filter.</p>'
}
function setStatus(id,s){
 const r=state.q[id]||{}
 state.q[id]={...r,s,due:s&&s!==4?day()+1:null,step:0,reviewStart:day()}
 save();refresh()
}
function popup(tag,t,html){
 modal.innerHTML='<div class="between"><span class="micro">'+tag+'</span><button class="square" aria-label="Close" onclick="modal.close()">'+icon('close')+'</button></div><h2 id="mt">'+t+'</h2>'+html;modal.showModal()
}
function detail(id){
 let p=catalog[id-1],r=state.q[id]||{}
 popup(codeFor(p)+' / '+(p.phase?p.group:chapters[p.ch].name),p.title,'<p>'+p.desc+'</p><details><summary>Show a hint</summary>'+p.hint+'</details><div class="actions"><a target="_blank" rel="noopener" class="btn small lime" href="'+p.url+'">Solve on '+p.src+icon('open')+'</a><select id="choice" aria-label="Problem status">'+opts(statuses,statuses[r.s||0])+'</select></div><label for="notes">Practice journal</label><textarea id="notes" maxlength="5000" placeholder="Pattern, complexity, mistakes and edge cases…"></textarea><p class="sub" id="next"></p><div class="actions"><button class="btn small lime" id="saveNote">Save changes</button>'+(r.due?'<button class="btn small" id="reviewed">Passed review</button><button class="btn small" id="retryReview">Need more practice</button>':'')+'</div>')
 if(p.original){
  const previous=state.q[p.original]||{}
  const info=document.createElement('details')
  const summary=document.createElement('summary')
  summary.textContent='Phase 1 #'+pad(p.original,3)+' · '+statuses[previous.s||0]
  info.append(summary,document.createTextNode(previous.note||'No previous note. Record this attempt separately.'))
  $('notes').after(info)
 }
 $('notes').value=r.note||''
 $('next').textContent=r.due?'Review '+(due(p)?'due now':new Date(r.due*86400000).toISOString().slice(0,10))+' · Day '+reviewDays[r.step||0]+': '+reviewTasks[r.step||0]:'Attempted, With hint and Solved schedule a review tomorrow.'
 function submit(review){
  const s=$('choice').selectedIndex
  state.q[id]={...r,note:$('notes').value}
  if(s!==(r.s||0))setStatus(id,s)
  if(review&&s>0&&s<4&&s===(r.s||0)){const old=r.step||0,step=old+1,start=r.reviewStart??(r.due-reviewDays[old]);Object.assign(state.q[id],step>=reviewDays.length?{s:4,due:null,step:old,reviewStart:start}:{step,reviewStart:start,due:Math.max(day()+1,start+reviewDays[step])})}
  save();modal.close();refresh();toast(review?'Review logged':'Changes saved')
 }
 $('saveNote').onclick=()=>submit(false);if($('reviewed')){$('reviewed').disabled=!due(p);$('reviewed').onclick=()=>submit(true);$('retryReview').disabled=!due(p);$('retryReview').onclick=()=>{state.q[id]={...r,note:$('notes').value,due:day()+1,reviewStart:r.reviewStart??(r.due-reviewDays[r.step||0])};save();modal.close();refresh();toast('Retry scheduled for tomorrow')}}
}
function refresh(){
 if($('query')&&$('rows'))$('query').oninput()
 else if($('rows'))showRows(chapter(Number(location.hash.split('/')[1])))
}
function practice(review,params){
 let names=chapters.slice(1).map(c=>c.name);if(review)names.push('Phase 2 only')
 app.innerHTML=title(review?'Review queue':'Practice problems',review?'Review on days 1, 3, 7, 14, 30, 60 and 90 after your initial attempt. Open a title for its task. Failed reviews repeat tomorrow; passed reviews advance.':'Select a problem name to reveal a hint or save notes. Use the arrow to open the original prompt.')+'<div class="tools">'+search('Find a problem')+[['ch',['All topics',...names]],['type',['All sets','Core','Mock','Extension',...(review?['New','Revisit']:[])]],['level',['All levels','Easy','Medium','Hard']],['status',review?['Due now','Upcoming','All reviews']:['All statuses',...statuses]]].map(([id,a])=>'<select aria-label="'+a[0]+'" id="'+id+'">'+opts(a,params.get(id))+'</select>').join('')+'</div>'+(review?'<section class="panel"><h3>How to practice spaced repetition</h3><p class="sub">Day 0: understand, solve and journal the pattern. Always attempt before opening hints. Pass only when you can solve independently and explain complexity.</p>'+reviewDays.map((d,i)=>'<p class="sub"><b>Day '+d+'</b> — '+reviewTasks[i]+'</p>').join('')+'</section>':'')+'<p class="sub" id="tally"></p><div id="rows"></div>'
 function list(){
 let f=(review?catalog:problems).filter(p=>[codeFor(p),p.title,p.src,p.group||''].join(' ').toLowerCase().includes($('query').value.trim().toLowerCase())&&(!$('ch').selectedIndex||($('ch').value==='Phase 2 only'?p.phase:p.ch===$('ch').selectedIndex))&&(!$('type').selectedIndex||p.priority===$('type').value)&&(!$('level').selectedIndex||p.level===$('level').value))
 if(review)f=f.filter(p=>state.q[p.id]?.due&&[due(p),!due(p),true][$('status').selectedIndex]).sort((a,b)=>state.q[a.id].due-state.q[b.id].due)
 else if($('status').selectedIndex)f=f.filter(p=>$('status').value==='Solved'?solved(p):statuses[state.q[p.id]?.s||0]===$('status').value)
 showRows(f);if(review&&!f.length)$('rows').innerHTML='<div class="panel">No reviews in this view. Attempts are scheduled automatically. <a href="#practice"><b>Go to practice →</b></a></div>'
 }
 $('query').oninput=list;document.querySelectorAll('.tools select').forEach(el=>el.onchange=list);list()
}
function library(){
 let items=[['Full study kit',zip],['Practice workbook','DSA_252_Practice_Book.pdf'],['96 pattern guide','DSA_96_Patterns.pdf'],['Python handbook','DSA_Python_Handbook.pdf'],['Resources & must-do list','DSA_Resources_and_Must_Do.pdf'],['Blank progress tracker','DSA_Progress.csv'],['Example journal','001-arrays-ds.py'],...chapters.flatMap((c,i)=>c.files.map((f,j)=>[i?pad(i)+' · '+c.name:j?'0.2 · Space complexity':'0.1 · Time complexity',f]))]
 app.innerHTML=title('Download library','27 PDFs, a CSV tracker and a Python journal. The complete ZIP includes all 29 files. Your dashboard progress is separate. <a href="#phase2"><b>Phase 2 has its own live CSV export →</b></a>')+search('Search downloads')+'<div id="downloads"></div>'
 $('query').oninput=()=>{
 $('downloads').innerHTML=items.filter(([t,f])=>(t+' '+f).toLowerCase().includes($('query').value.toLowerCase().trim())).map(([t,f])=>'<div class="row"><span class="pill">'+f.split('.').pop().toUpperCase()+'</span><b class="grow">'+t+'</b>'+(f.endsWith('.pdf')?'<a target="_blank" rel="noopener" class="square" href="files/'+f+'" aria-label="Read '+t+'">'+icon('open')+'</a>':'')+dl(f)+'</div>').join('')||'<p class="panel">No matching files.</p>'
 };$('query').oninput()
}
function backup(){
 popup('LOCAL STORAGE','My data','<p class="sub">Your progress and notes stay in this browser. Download a backup before switching devices or clearing site data. PDF checkboxes and the CSV are tracked separately.</p><div class="actions"><button class="btn lime" id="export">Export JSON</button><button class="btn" id="import">Import JSON</button></div><input hidden id="upload" type="file" accept=".json"><p class="sub" id="feedback"></p>')
 $('export').onclick=()=>{
  let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({version:1,...state})],{type:'application/json'}));a.download='ByteCode-progress.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
 }
 $('import').onclick=()=>$('upload').click()
 $('upload').onchange=async e=>{
  try{
   const file=e.target.files[0];if(!file)return
   if(file.size>16000000)throw Error()
   const d=JSON.parse(await file.text()),out={c:{},q:{}},check=x=>{if(!x)throw Error()},valid=(v,max)=>Number.isInteger(v)&&v>=0&&v<=max
   check(d.version===1&&d.q?.constructor===Object&&d.c?.constructor===Object)
   for(const [k,v] of Object.entries(d.q)){
    check(String(+k)===k&&+k>0&&valid(+k,catalog.length)&&valid(v.s??0,4)&&valid(v.due??0,100000)&&valid(v.step??0,6)&&valid(v.reviewStart??0,100000)&&typeof(v.note??'')==='string'&&(v.note??'').length<=5000)
    out.q[k]={s:v.s??0,due:v.due||null,step:v.step??0,reviewStart:v.reviewStart??undefined,note:v.note??''}
   }
   for(const [k,v] of Object.entries(d.c)){
    check(String(+k)===k&&valid(+k,21)&&valid(v.score??0,20)&&Array.isArray(v.lessons??[])&&(v.lessons??[]).every(x=>valid(x,1)))
    out.c[k]={score:v.score??null,done:!!v.done,lessons:[...new Set(v.lessons??[])]}
   }
   if(confirm('Replace your current progress with this backup?')){state=out;save();modal.close();route();toast('Progress restored')}
  }catch{$('feedback').textContent='Invalid backup. Select a ByteCode JSON export.'}
 }
}
function route(){
 modal.close();const [page,query]=location.hash.slice(1).split('?'),params=new URLSearchParams(query),i=Number(page.split('/')[1])
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('on',a.hash==='#'+(!page||page.startsWith('chapter/')?'home':page)))
 window.scrollTo(0,0)
 if(page.startsWith('chapter/')&&chapters[i])course(i)
 else if(page==='phase2')secondPhase()
 else if(page==='library')library()
 else if(page==='practice'||page==='reviews')practice(page==='reviews',params)
 else home(params)
}
$('backup').innerHTML=icon('data')+'My data';$('backup').onclick=backup
window.addEventListener('hashchange',route);route()
app.addEventListener('click',event=>{
 const art=event.target.closest('.art')
 if(art&&!event.target.closest('a'))art.nextElementSibling.click()
})

function phasePromo(){
 const [[count,total],[fresh,n],[retake,m]]=phaseStats()
 return `<a class="panel promo between" href="#phase2"><div><span class="stamp">PHASE 2</span><strong>NeetCode 150</strong></div><span>${fresh}/${n} new · ${retake}/${m} revisits</span><span class="btn small dark">${count?'Continue':'Explore'} ${icon('next')}</span></a>`
}
function secondPhase(){
 const tracks=['All 150','New','Revisit']
 const topics=[...new Set(phase2.map(p=>p.group))]
 app.innerHTML=`<section class="panel phaseIntro">
 <div class="between"><a href="#home">← Dashboard</a><a href="https://neetcode.io/practice/practice/neetcode150" rel="noopener" target="_blank">Official list ↗</a></div>
 <div class="phaseTitle"><h1>NeetCode <em>150</em></h1><span class="eyebrow">✦ PHASE 2</span></div>
 <p>Start with 38 new problems. Retry 112 familiar ones from memory, then compare your Phase 1 notes.</p>
 <div class="actions"><button class="btn lime" id="random">Random unsolved ${icon('next')}</button><button class="btn" id="csv">${icon('down')} Export CSV</button></div>
 </section>
 <div id="tracks" class="tracks">${tracks.map((label,i)=>`<button data-set="${i}" aria-pressed="${i===0}"><span>${['Overall','New problems','Revisits'][i]}</span><strong></strong><div class="track"><div></div></div></button>`).join('')}</div>
 <div class="between heading"><h2>Interview practice</h2><button id="clear">Clear filters ↺</button></div>
 <div class="tools">${search('Find a problem')}${[['topic',['All topics',...topics]],['level',['All levels','Easy','Medium','Hard']],['status',['All statuses',...statuses]]].map(([id,values])=>'<select id="'+id+'" aria-label="'+values[0]+'">'+opts(values)+'</select>').join('')}</div>
 <p class="sub">Phase 2 scores and journals are separate. Review dates appear in the shared queue. Progress stays in this browser and does not sync with NeetCode.</p>
 <div id="tally" class="micro"></div><div id="rows"></div>`
 let track=0,visible=[]
 const buttons=[...$('tracks').querySelectorAll('button')]
 function render(){
  const counts=phaseStats()
  buttons.forEach((b,i)=>{
   let [solvedCount,total]=counts[i]
   b.setAttribute('aria-pressed',i===track)
   b.querySelector('strong').textContent=solvedCount+' / '+total
   b.querySelector('.track div').style.width=(100*solvedCount/total)+'%'
  })
  const term=$('query').value.toLowerCase().trim()
  visible=phase2.filter(p=>(!track||p.priority===tracks[track])&&
    (!set('topic')||p.group===set('topic'))&&(!set('level')||p.level===set('level'))&&
    (!set('status')||(set('status')==='Solved'?solved(p):statuses[state.q[p.id]?.s||0]===set('status')))&&
    [p.title,p.group,p.src,codeFor(p)].join(' ').toLowerCase().includes(term))
    .sort((a,b)=>Number(!!a.original)-Number(!!b.original))
  showRows(visible)
  $('random').disabled=!visible.some(p=>!solved(p))
 }
 function set(k){return $(k).selectedIndex?$(k).value:''}
 buttons.forEach((b,i)=>b.onclick=()=>{track=i;render()})
 $('clear').onclick=()=>{track=0;$('query').value='';for(let x of ['topic','level','status'])$(x).selectedIndex=0;render()}
 $('query').oninput=render
 for(let x of ['topic','level','status'])$(x).onchange=render
 $('random').onclick=()=>{
  const left=visible.filter(p=>!solved(p))
  if(left.length)detail(left[Math.floor(Math.random()*left.length)].id)
 }
 $('csv').onclick=()=>{
  const cells=['ByteCode ID','Topic','Problem','Difficulty','Set','Phase 1 ID','Status','Review date','Practice URL']
  const rows=phase2.map(p=>{
   const record=state.q[p.id]||{}
   return [codeFor(p),p.group,p.title,p.level,p.priority,p.original||'',statuses[record.s||0],record.due?new Date(record.due*86400000).toISOString().slice(0,10):'',p.url]
  })
  const csv=[cells,...rows].map(row=>row.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(',')).join('\r\n')
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob(['\uFEFF',csv],{type:'text/csv;charset=utf-8'}))
  a.download='ByteCode-Phase-2.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
 }
 render()
}
