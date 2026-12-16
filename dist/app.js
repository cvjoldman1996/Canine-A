const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)]
const dialog=$('#modal'),map=$('#map'),mobile=()=>matchMedia('(max-width: 920px)').matches
let sys='bone',current=data.bone[0],showLabels=true,zoom=1,dx=0,dy=0,infoTab='Overview',quoteTimer,overlay='',focusMode=false
let saves=new Set(),pair=[],quiz,plateRow,plateIndex=0,plateZoom=1
try{saves=new Set(JSON.parse(localStorage.getItem('canis-saved')||'[]').filter(k=>byId(k)))}catch{}
function notify(t){
 clearTimeout(quoteTimer)
 $('#notice').textContent=t;$('#notice').classList.add('show')
 quoteTimer=setTimeout(()=>$('#notice').classList.remove('show'),2200)
}
function sysIcon(s,size=21){return `<span class="sysicon" style="color:${systems[s][1]}">${icon(s,size)}</span>`}
function nav(){
 $('#nav').innerHTML=[['atlas','Atlas'],['compare','Compare'],['quiz','Quiz'],['save','Saved']].map(([n,t])=>`<button data-action="${n}" class="${overlay===n||n==='atlas'&&!['compare','quiz','save'].includes(overlay)?'on':''}">${icon(n,20)}${t}${n==='save'&&saves.size?'<small>'+saves.size+'</small>':''}</button>`).join('')
}
function systemsList(){
 return Object.entries(systems).map(([k,v])=>`<button title="${v[0]}" data-system="${k}" class="system ${sys===k?'on':''}" aria-pressed="${sys===k}">${sysIcon(k,22)}${v[0]}${sys===k?icon('right',16):''}</button>`).join('')
}
function build(){
 nav()
 $('#sidebar').innerHTML=`<div class="sideheading">Body systems</div><div id="systems">${systemsList()}</div><button class="references" data-action="sources">${icon('books',20)}References</button>`
 $('#toolbar').innerHTML=`<div class="stageTitle"><h1><button data-action="systems" title="Choose a body system">${systemTitle(sys)}${icon('down',23)}</button></h1>
 <button class="indexButton" data-action="index">${icon('list',17)}${data[sys].length} structures${icon('down',15)}</button></div>
 <div class="displayopts"><button class="toggle" data-action="labels" role="switch" aria-checked="${showLabels}">Labels<span></span></button>
 ${ibtn('focus',focusMode?'shrink':'full',focusMode?'Exit full view':'Full view')}</div>`
 $('#controls').innerHTML=`<button data-action="guide" class="direction" title="Anatomical directions">${icon('pin',17)}${sys==='bone'?'Left lateral view':sys==='muscles'?'Lateral view':'Lateral schematic'}</button>
 <div class="zoombar">${ibtn('less','minus','Zoom out',19)}<button class="percent" title="Reset zoom" data-action="reset"></button>${ibtn('more','plus','Zoom in',19)}<i></i>${ibtn('reset','reset','Reset view',18)}</div>
 <button class="focusPart" data-action="detail">${current.name}${icon('right',16)}</button>`
 drawMap()
 inspect()
}
function position(){
 const w=map.clientWidth,h=map.clientHeight
 if(!w||!h||!$('#scene'))return
 let factor=Math.min(w/1095,h/850)
 if(w<600)factor=Math.min(w/1050,h/835)
 const rw=1000*factor,rh=826*factor
 let maxX=rw*zoom*.43,maxY=rh*zoom*.43
 dx=zoom===1?0:Math.min(maxX,Math.max(-maxX,dx))
 dy=zoom===1?0:Math.min(maxY,Math.max(-maxY,dy))
 Object.assign($('#scene').style,{width:rw+'px',height:rh+'px',transform:`translate(-50%, -50%) translate(${dx}px,${dy}px) scale(${zoom})`})
 $('.percent').textContent=Math.round(zoom*100)+'%'
 $('[data-action="less"]').disabled=zoom<=1
 $('[data-action="more"]').disabled=zoom>=4
 drawLabels(w,h,factor)
}
const textMeasure=document.createElement('canvas').getContext('2d')
function drawLabels(w,h,f){
 let lines='',labels='',pins='',boxes=[],lst=mapLabels(sys,current.id)
 const X=x=>w/2+dx+(x-500)*f*zoom,Y=y=>h/2+dy+(y-413)*f*zoom
 let small=w<565
 if(showLabels){
  let positions=lst.sort((a,b)=>Number(b.row===current)-Number(a.row===current))
  for(const l of positions){
   const {row,title}=l,active=row===current,px=X(row.x),py=Y(row.y)
   if(px<0||py<0||px>w||py>h)continue
   const fs=small?12:w<800?13.5:14.5
   let name=small?(shortLabels[uid(row)]||title):title
   textMeasure.font='600 '+fs+'px "DM Sans",sans-serif'
   let bw=Math.min(w-12,textMeasure.measureText(name).width+(active?27:15)),bh=fs+13
   if(small&&!active&&(['mand','tail','carp','tars','lumbar'].includes(row.id)||lst.length>7&&['brachio','glutm','extobl','extcar','renalart','crtibart','caudaequina','brachialplexus','tibialn','jejunum','pancreas','mandn','ingn'].includes(row.id)))continue
   const cx=Math.min(w-bw/2-5,Math.max(bw/2+5,X(l.x)+(l.a==='l'?bw*.32:0)))
   let cy=Math.min(h-bh/2-2,Math.max(bh/2+2,Y(l.y)))
   if(active&&Math.abs(cx-px)<bw/2+13&&Math.abs(cy-py)<bh+9)cy=py>h/2?py-44:py+44
   if(!active&&(boxes.some(([x,y,b])=>Math.abs(x-cx)<(b+bw)/2+8&&Math.abs(y-cy)<bh+5)||Math.abs(cx-px)<bw*.48&&Math.abs(cy-py)<bh*.88))continue
   boxes.push([cx,cy,bw])
   const side=Math.abs(cx-px)>bw/2+12&&Math.abs(py-cy)<Math.abs(cx-px)*.78
   let ex=side?cx+Math.sign(px-cx)*(bw/2-3):cx,ey=side?cy:cy+Math.sign(py-cy)*(bh/2-2)
   let d=side?`M${px} ${py}L${ex+.34*(px-ex)} ${ey}H${ex}`:`M${px} ${py}L${ex} ${ey+(py-ey)*.35}V${ey}`
   lines+=`<path d="${d}" fill="none" stroke="${active?'#225bdc':'#8290a5'}" stroke-width="${active?1.65:1.1}" stroke-linecap="round" stroke-linejoin="round"/>`
   pins+=`<circle cx="${px}" cy="${py}" fill="${active?'#235ae6':'#46556e'}" stroke="#fff" stroke-width="${active?1.8:1.2}" r="${active?4.8:3.2}"/>`
   labels+=`<button data-part="${row.id}" style="left:${cx}px;top:${cy}px;font-size:${fs}px" class="label ${active?'active':''}">${name}</button>`
  }
 }
 const px=X(current.x),py=Y(current.y)
 if(!showLabels||sys!=='bone'||!bones[current.id])pins+=`<circle cx="${px}" cy="${py}" r="9" stroke="#2563eb" stroke-width="1.65" fill="#366bf6" fill-opacity=".13"/><circle cx="${px}" cy="${py}" r="4" stroke="white" stroke-width="1.5" fill="#265de3"/>`
 $('#leaders').innerHTML=lines+pins
 $('#labels').innerHTML=labels
}
function drawMap(){
 let scene=plateDefs()+'<ellipse cx="545" cy="748" rx="401" ry="22" fill="url(#ground)"/>'
 for(const [x,y] of [[239,743],[323,758],[717,734],[844,757]])scene+=`<ellipse cx="${x}" cy="${y}" rx="60" ry="10" fill="url(#ground)"/>`
 scene+=path(outline,'fill="url(#dogFill)" stroke="#b1bfd2" stroke-width="1.7"')+dogDetails
 if(sys==='bone')scene+=osseous(current.id)
 else {
  scene+='<g opacity="'+(sys==='muscles'?'.145':sys==='skin'?'.08':'.20')+'" class="ghost">'+osseous()+'</g>'
  scene+=layer(sys,current.id,current.id)
 }
 map.innerHTML=`<svg id="scene" role="img" aria-label="Dog in lateral view, ${systemTitle(sys)}. Selected region for ${current.name}." viewBox="0 0 1000 826" xmlns="http://www.w3.org/2000/svg">${scene}</svg><svg id="leaders" aria-hidden="true"></svg><div id="labels"></div>`
 position()
}
function saveBtn(r){
 let saved=saves.has(uid(r))
 return `<button class="iconbtn savemark ${saved?'checked':''}" data-bookmark="${uid(r)}" aria-label="${saved?'Remove from saved':'Save structure'}" title="${saved?'Remove from saved':'Save structure'}" aria-pressed="${saved}">${icon('save',21,saved?'currentColor':'none')}</button>`
}
function tabs(){return ['Overview','Identify','Plates'].filter(t=>t!=='Plates'||current.plates.length).map(t=>`<button class="${t===infoTab?'on':''}" data-tab="${t}">${t}</button>`).join('')}
function relatedLinks(r){
 let items=collections[uid(r)]?.split(' ').map(byId)||data[r.sys].filter(k=>k!==r&&k.region===r.region).slice(0,4)
 const subset=Array.from(new Set([related(r),...items])).filter(Boolean)
 return `<div class="related"><h3>Related structures</h3>${subset.map(x=>`<button class="rowlink" data-go="${uid(x)}">${sysIcon(x.sys,18)}${x.name}${icon('right',16)}</button>`).join('')}</div>`
}
function detailContent(r){
 const linked=related(r)
 const twin=r.sys==='muscles'&&r.id.startsWith('trap')
 if(infoTab==='Plates')return `<p class="subtext">Open a historical plate to see the region in more detail. Some plates show neighbouring anatomy.</p>${r.plates.map((k,i)=>`<button class="thumbnail" data-plate="${i}"><img src="plates/${k}.jpg" alt=""><span>${plateTitle[k]}${icon('zoom',18)}</span></button>`).join('')}`
 if(infoTab==='Identify')return `<h3>${icon('eye',18)} How to identify it</h3><p>${r.tip}</p>${twin?trapPair():''}<div class="contrast"><b>${linked.name}</b><p>${linked.tip}</p><button class="textbtn" data-go="${uid(linked)}">Study ${linked.name}</button></div>${relatedLinks(r)}`
 return `<p>${r.overview}</p>${twin?'<button class="trapAction" data-pair="muscles.trapc muscles.trapt">'+icon('compare',18)+'Compare the two parts</button>':''}${r.facts.map((f,i)=>`<section class="fact"><h3>${icon(['location','pin','link'][i],18)}${systems[r.sys][i+3]}</h3><p>${f}</p></section>`).join('')}${relatedLinks(r)}`
}
function inspect(){
 const r=current
 if(infoTab==='Plates'&&!r.plates.length)infoTab='Overview'
 let info=aliases[r.id]&&r.sys==='bone'?aliases[r.id]:r.latin
 if(info.toLowerCase()===r.name.toLowerCase())info=systemTitle(r.sys)
 let k=r.plates.slice(0,2)
 let thumb=k.length&&infoTab==='Overview'?`<button class="specimen" data-plate="0" title="Enlarge anatomical plate" aria-label="Enlarge anatomical plate for ${r.name}">${k.map(plate=>`<img src="plates/${plate}.jpg" alt="${plateTitle[plate]}">`).join('')}<span>${icon('zoom',18)}</span></button>`:''
 $('#inspect').innerHTML=`<div class="infoHead"><div class="infoMeta"><button class="badge" data-action="index">${sysIcon(r.sys,17)}${r.region}</button>${saveBtn(r)}</div>
 <h2>${r.name}</h2><div class="latin">${info}</div></div>
 <div class="tabbar">${tabs()}</div><div class="infoScrollable">${thumb}<article>${detailContent(r)}</article></div>
 <div class="infoFoot"><button class="btn comparebtn" data-action="compare">${icon('compare',18)}Compare structures</button></div>`
}
function select(r,keep=false,reset=false){
 if(!r)return
 closeModal()
 let change=!keep||!data[sys].includes(r)
 if(change)sys=r.sys
 current=r;infoTab='Overview'
 if(reset||change){zoom=1;dx=dy=0}
 else if(zoom>1){
  let f=$('#scene').clientWidth/1000*zoom
  if(Math.abs(dx+(r.x-500)*f)>map.clientWidth*.44||Math.abs(dy+(r.y-413)*f)>map.clientHeight*.44){dx=(500-r.x)*f;dy=(413-r.y)*f}
 }
 if(focusMode&&!keep)setFocus(false)
 build()
 if(mobile()&&!focusMode)window.scrollTo(0,0)
}
function chooseSystem(s){
 sys=s;select(indexOfPart(s,systems[s][2]),true,true)
}
function setFocus(on){
 focusMode=on
 document.body.classList.toggle('expanded',on)
 if(on)window.scrollTo(0,0)
 build()
}
function setZoom(desired,x=0,y=0){
 let next=Math.min(4,Math.max(1,desired)),ratio=next/zoom
 dx=x+(dx-x)*ratio;dy=y+(dy-y)*ratio;zoom=next;position()
}
let points=new Map(),moved=false,lastDist=0,dragStart
map.addEventListener('pointerdown',e=>{
 if(e.button!==0||e.target.closest('button'))return
 if(!points.size){moved=false;dragStart=[e.clientX,e.clientY]}
 points.set(e.pointerId,[e.clientX,e.clientY])
 if(points.size===2)lastDist=distance()
})
function distance(){const [a,b]=[...points.values()];return Math.hypot(a[0]-b[0],a[1]-b[1])}
map.addEventListener('pointermove',e=>{
 if(!points.has(e.pointerId))return
 let [x,y]=points.get(e.pointerId)
 points.set(e.pointerId,[e.clientX,e.clientY])
 if(points.size===2){moved=true;let d=distance();if(lastDist)setZoom(zoom*d/lastDist);lastDist=d}
 else if(zoom>1&&Math.hypot(dragStart[0]-e.clientX,dragStart[1]-e.clientY)>4){
  moved=true;map.setPointerCapture(e.pointerId);dx+=e.clientX-x;dy+=e.clientY-y;position()
 }
})
for(let ev of ['pointerup','pointercancel'])window.addEventListener(ev,e=>points.delete(e.pointerId))
map.addEventListener('click',e=>{if(moved&&!e.target.closest('button')){e.stopPropagation();moved=false}},true)
map.addEventListener('wheel',e=>{
 if(!e.ctrlKey&&mobile()&&zoom===1)return
 e.preventDefault();let box=map.getBoundingClientRect();setZoom(zoom*(e.deltaY<0?1.15:.87),e.clientX-box.left-box.width/2,e.clientY-box.top-box.height/2)
},{passive:false})
new ResizeObserver(position).observe(map)
function closeModal(){
 if(dialog.open)dialog.close()
 overlay='';nav()
}
function modal(id,title,body,wide=''){
 overlay=id;nav()
 dialog.className=wide
 dialog.innerHTML=`<div class="modalhead"><h2 id="dialogtitle">${title}</h2>${ibtn('close','close','Close')}</div><div class="modalbody">${body}</div>`
 dialog.setAttribute('aria-labelledby','dialogtitle')
 if(!dialog.open)dialog.showModal()
 if($('#find'))$('#find').focus()
}
dialog.addEventListener('cancel',e=>{e.preventDefault();closeModal()})
dialog.addEventListener('click',e=>{if(e.target===dialog){const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)closeModal()}})
let searchSet=[],searchSide=-1,searchScope=''
function rowButton(r){
 return `<div class="result"><button class="resultmain" data-result="${uid(r)}">${sysIcon(r.sys,22)}<span>${r.name}<small>${systems[r.sys][0]} · ${r.region}</small></span>${icon('right',17)}</button>${overlay==='save'?saveBtn(r):''}</div>`
}
const norm=str=>str.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/œ/g,'oe').replace(/oesoph/g,'esoph').replace(/caec/g,'cec').replace(/[^a-z0-9]+/g,' ').trim()
function results(){
 let q=norm($('#find').value)
 let arr=searchSet.filter(r=>(!searchScope||r.sys===searchScope)&&(searchSide<0||r!==pair[1-searchSide]))
 let direct=arr.map(r=>{
 let name=norm(r.name),needle=norm([r.name,r.latin,r.region,aliases[r.id]||'',systems[r.sys][0],r.sys==='nerves'&&r.id.startsWith('cn')?'cranial nerve cn '+r.id.slice(2):'',r.id==='trap'?'trapezius cervical thoracic':''].join(' '))
 let details=norm([r.overview,r.tip,...r.facts].join(' '))
 return {r,weight:!q?1:name===q?0:name.startsWith(q)?1:name.includes(q)?2:needle.includes(q)?3:(needle+' '+details).includes(q)?4:q.split(' ').every(word=>(needle+' '+details).includes(word))?5:99}
 }).filter(({weight})=>weight<10).sort((a,b)=>a.weight-b.weight||a.r.name.localeCompare(b.r.name))
 $('#matches').innerHTML=direct.length?`<div class="resultCount">${direct.length} ${direct.length===1?'structure':'structures'}</div>${direct.map(o=>rowButton(o.r)).join('')}`:`<div class="empty">${icon('search',29)}<h3>No matching structures</h3><p>Try a body region or a shorter name.</p></div>`
 $('#matches').scrollTop=0
}
function find(mode='search',side=-1){
 searchSide=side;searchScope=''
 searchSet=mode==='index'?data[sys]:mode==='save'?[...saves].map(byId):all
 let title=side>-1?'Choose a structure':mode==='index'?systemTitle(sys):mode==='save'?'Saved structures':'Search anatomy'
 let filter=mode==='search'?`<select id="systemfilter" aria-label="Filter by body system"><option value="">All systems</option>${Object.entries(systems).filter(([k])=>k!=='viscera').map(([k,[name]])=>`<option value="${k}">${name}</option>`).join('')}</select>`:''
 let empty=mode==='save'&&!saves.size
 modal(mode,title,empty?`<div class="empty">${icon('save',36)}<h3>Build your revision list</h3><p>Use the bookmark beside a structure to save it in this browser.</p><button class="btn" data-action="search">Browse anatomy</button></div>`:
 `<div class="searchrow"><label class="input">${icon('search',20)}<input id="find" type="search" placeholder="Name, Latin term or region" aria-label="Find a structure" autocomplete="off"></label>${filter}</div><div id="matches"></div>${side>-1?'<button class="textbtn" data-action="backCompare">Return to comparison</button>':''}`,'searchdialog')
 if(!empty){
  $('#find').addEventListener('input',results)
  $('#find').addEventListener('keydown',e=>{if(e.key==='Enter')$('.resultmain')?.click()})
  $('#systemfilter')?.addEventListener('change',e=>{searchScope=e.target.value;results()})
  results()
 }
}
function openCompare(restore=false){
 if(!restore)pair=[current,related(current)]
 let equal=pair[0].sys===pair[1].sys
 let row=(title,field)=>`<div class="pairSection"><h3>${title}</h3><div class="twocol">${pair.map((r,i)=>`<div>${field(r,i)}</div>`).join('')}</div></div>`
 let link=(a,b,n)=>`<button class="chip" data-pair="${a} ${b}">${n}</button>`
 modal('compare','Compare structures',`
 <div class="twocol pairHead">${pair.map((r,i)=>`<button class="selectCard" data-pick="${i}"><small>${sysIcon(r.sys,18)}${systems[r.sys][0]}${icon('down',17)}</small><b>${r.name}</b><em>${r.latin}</em></button>`).join('')}</div>
 ${pair.every(r=>['muscles.trapc','muscles.trapt'].includes(uid(r)))?trapPair(pair):''}
 ${row('How to tell them apart',r=>r.tip)}
 ${row('Function',r=>r.overview)}
 ${[0,1,2].map(i=>row(equal?systems[pair[0].sys][i+3]:['Location or origin','Anatomical features','Connections'][i],r=>(equal?'':'<b>'+systems[r.sys][i+3]+'</b><br>')+r.facts[i])).join('')}
 <div class="twocol pairFoot">${pair.map(r=>`<button class="btn light" data-go="${uid(r)}">View ${r.name}</button>`).join('')}</div>
 <h3>More comparisons</h3><div class="chips">${link('muscles.trapc','muscles.trapt','Cervical vs thoracic trapezius')}${link('muscles.trap','muscles.rhomb','Trapezius vs rhomboideus')}${link('bone.radius','bone.ulna','Radius vs ulna')}${link('cardio.carot','cardio.jug','Carotid vs jugular')}${link('urinary.rkid','urinary.lkid','Right vs left kidney')}${link('nerves.tibialn','nerves.fibularn','Tibial vs fibular nerve')}</div>`,'wide')
}
function plates(i,r=current){
 plateRow=r;plateIndex=i;plateZoom=1
 let k=r.plates[i]
 modal('plates',plateTitle[k],`<div class="bigplate"><img id="plateImg" alt="${plateTitle[k]}" src="plates/${k}.jpg"></div>
 <div class="platecontrols">${r.plates.length>1?ibtn('prevPlate','left','Previous plate')+'<b>'+(i+1)+' / '+r.plates.length+'</b>'+ibtn('nextPlate','right','Next plate')+'<i></i>':''}${ibtn('plateOut','minus','Zoom out')}${ibtn('plateIn','plus','Zoom in')}${ibtn('plateReset','reset','Reset plate')}</div>
 ${plateKeys[k]?`<p class="key">${plateKeys[k]}</p>`:''}
 <div class="sourceLine">Sisson · A Text-book of Veterinary Anatomy (1910) <a href="${sources.at(-1)[2]}#f_${k}" rel="noopener" target="_blank">Original plate key</a></div>`,'wide plates')
}
function zoomPlate(n){
 plateZoom=Math.max(1,Math.min(4,plateZoom+n))
 let img=$('#plateImg')
 img.style.width=100*plateZoom+'%';img.style.height=100*plateZoom+'%'
}
function shuffled(arr){let out=[...arr];for(let i=out.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[out[i],out[j]]=[out[j],out[i]]}return out}
function quizMenu(){
 modal('quiz','Identification quiz',`<p>Practise identifying a structure from a marked diagram or a description. Each answer includes a clue for telling it apart.</p>
 <label class="field">Question type<select id="kind"><option value="picture">Identify the marked structure</option><option value="description">Identify from a description</option></select></label>
 <label class="field">Study set<select id="topic">${['all',...Object.keys(systems),'saved'].map(k=>`<option value="${k}" ${k===sys?'selected':''} ${k==='saved'&&!saves.size?'disabled':''}>${k==='all'?'All systems':k==='saved'?'Saved structures ('+saves.size+')':systemTitle(k)}</option>`).join('')}</select></label>
 <label class="field">Questions<select id="qty"><option>5</option><option>10</option><option>20</option></select></label>
 <p class="subtext" id="questionCount"></p><button class="btn primary stretch" data-action="startQuiz">Start quiz</button>`)
 const update=()=>{let n=quizPool($('#topic').value,$('#kind').value).length
 $('#questionCount').textContent=n?'This round covers '+Math.min(n,+$('#qty').value)+' of '+n+(n===1?' structure.':' structures.'):'These saved entries use descriptions. Switch the question type to practise them.'
 $('[data-action="startQuiz"]').disabled=!n}
 $('#topic').onchange=$('#qty').onchange=$('#kind').onchange=update;update()
}
function quizPool(topic,kind){if(kind==='picture')return visualQuizRows(topic);return topic==='saved'?[...saves].map(byId):topic==='all'?all:data[topic]}
function begin(topic,num,kind){
 let rows=shuffled(quizPool(topic,kind)).slice(0,num)
 quiz={topic,num,kind,rows,i:0,answers:[],correct:0};question()
}
function question(){
 const {i,rows}=quiz, r=rows[i]
 if(!r){
  const wrong=rows.filter((r,i)=>r!==quiz.answers[i])
  modal('quiz','Quiz results',`<div class="score">${quiz.correct} / ${rows.length}</div><h3>${wrong.length?'Review these structures':'All correct'}</h3>${wrong.map(r=>`<button data-go="${uid(r)}" class="rowlink">${r.name}${icon('right',16)}</button>`).join('')}
  <div class="quizfoot"><button class="btn light" data-action="quiz">Change set</button><button class="btn primary" data-action="retry">New round</button></div>`);return
 }
 const peer=related(r),distractors=shuffled(data[r.sys].filter(x=>x!==r&&x!==peer))
 let options=shuffled([r,peer,...distractors.slice(0,2)])
 const visual=quiz.kind==='picture'
 if(visual){
  let seen=visualQuizRows(quiz.topic==='viscera'?'viscera':r.sys)
  if(r.sys==='repro')seen=seen.filter(t=>(data.repro.indexOf(t)>=13)===(data.repro.indexOf(r)>=13))
  let choices=shuffled(seen.filter(t=>t!==r))
  for(let t of distractors)if(!choices.includes(t)&&Math.hypot(t.x-r.x,t.y-r.y)>65)choices.push(t)
  options=shuffled([r,...choices.slice(0,3)])
 }
 let clue=r.overview.replace(new RegExp('\\b'+r.name.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?![a-z])','ig'),'this structure')
 modal('quiz',visual?'Which structure is marked?':'Which structure is this?',`<div class="progress"><span>Question ${i+1} of ${rows.length}</span><b>${quiz.correct} correct</b></div><progress value="${i}" max="${rows.length}"></progress>
 ${visual?visualQuestion(r):`<p class="question">${clue}</p>`}<div class="options${visual?' pictureopts':''}">${options.map(o=>`<button data-answer="${uid(o)}">${o.name}</button>`).join('')}</div><div id="answer"></div>`)
}
function answer(r){
 let q=quiz.rows[quiz.i]
 if(quiz.answers.length!==quiz.i)return
 quiz.answers.push(r)
 if(q===r)quiz.correct++
 $('.progress b').textContent=quiz.correct+' correct'
 $$('[data-answer]').forEach(b=>{b.disabled=true;b.classList.toggle('correct',b.dataset.answer===uid(q));b.classList.toggle('wrong',b.dataset.answer===uid(r)&&r!==q)})
 $('progress').value=quiz.i+1
 $('#answer').innerHTML=`<h3>${q===r?'Correct':'The answer is '+q.name}</h3><p>${q.tip}</p><button class="btn primary stretch" data-action="nextQuiz">${quiz.i===quiz.rows.length-1?'View results':'Next question'}</button>`
 $('#answer').scrollIntoView({block:'nearest'})
}
function howTo(){
 modal('help','Using CanisAtlas',`<h3>Explore the dog</h3><p>Choose a body system and select a label. Open the structure count beneath the system name to browse every entry. Search also matches Latin terms, regions and words in the notes.</p>
 <h3>Read the map</h3><p>The dog faces left. The blue highlight shows a selected structure or its approximate region. A ring locates smaller or deeper structures. The coloured layers are schematic projections. Structures at different depths may overlap.</p>
 <p>Use the zoom buttons or pinch the map, then drag to move around. Turn labels off to test recall. Select Plates for historical illustrations of the region.</p>
 <h3>Study and compare</h3><p>Open Identify for distinguishing features. In Compare, choose either heading to change the pair. Bookmarks are kept in this browser.</p><div class="chips"><button class="chip" data-action="guide">Anatomical directions</button><button class="chip" data-action="sources">References</button></div>`)
}
function directionGuide(){
 modal('guide','Anatomical directions',`<p>In this side view the nose points left and the tail is on the right.</p>${[['Cranial and caudal','Towards the head and towards the tail. On the head, rostral means towards the nose.'],['Dorsal and ventral','Towards the back and towards the underside of the trunk.'],['Medial and lateral','Towards the midline and away from it. Left and right always refer to the dog’s own sides.'],['Proximal and distal','Closer to or farther from the attachment of a limb. The elbow is proximal to the carpus.'],['Palmar and plantar','Below the carpus, the surface facing the pads is palmar. Below the hock, it is plantar. The opposite surface is dorsal.'],['Superficial and deep','Nearer the body surface and farther beneath it. Trapezius lies superficial to rhomboideus.']].map(([title,description])=>'<h3>'+title+'</h3><p>'+description+'</p>').join('')}`)
}
function references(){
 modal('sources','References & illustrations',`<p>This study atlas covers ${all.length} entries in 12 systems. The internal organs view brings structures from several systems together.</p>
 <p>Positions are approximate. Breed, age, sex and organ filling change the anatomy. Use the diagrams for orientation and check fine relationships against a current veterinary dissection guide.</p>
 <h3>Veterinary references</h3>${sources.map(([name,title,link],i)=>(i===16?'<h3>Illustration credits</h3><p>The skeletal map uses a public-domain engraving with interactive overlays. The 77 historical plates retain their original markers. Terminology in older keys can differ from current usage.</p>':'')+'<a target="_blank" rel="noopener" class="ref" href="'+link+'"><b>'+title+'</b><small>'+name+'</small></a>').join('')}`)
}
function bookmark(id){
 if(saves.has(id))saves.delete(id);else saves.add(id)
 let temp=false;try{localStorage.setItem('canis-saved',JSON.stringify([...saves]))}catch{temp=true}
 notify((saves.has(id)?'Saved '+byId(id).name:'Removed '+byId(id).name)+(temp?' · this session only':''))
 nav()
 if($('#inspect .savemark'))$('#inspect .savemark').outerHTML=saveBtn(current)
 if(overlay==='save')find('save')
}
function action(a){
 switch(a){
 case 'home': if(focusMode)setFocus(false);chooseSystem('bone');break
 case 'atlas':closeModal();if(focusMode)setFocus(false);window.scrollTo(0,0);break
 case 'index':case 'search':case 'save':find(a);break
 case 'systems':modal('systems','Body systems','<div class="systemGrid">'+systemsList()+'</div><button class="references" data-action="sources">'+icon('books')+'References</button>');break
 case 'sources':references();break
 case 'help':howTo();break
 case 'guide':directionGuide();break
 case 'labels':showLabels=!showLabels;$('.toggle').setAttribute('aria-checked',showLabels);position();break
 case 'more':setZoom(zoom+.25);break
 case 'less':setZoom(zoom-.25);break
 case 'reset':setZoom(1);break
 case 'focus':setFocus(!focusMode);break
 case 'detail':setFocus(false);if(mobile())$('#inspect').scrollIntoView();break
 case 'close':if(searchSide>=0&&overlay==='search')openCompare(true);else closeModal();break
 case 'compare':openCompare();break
 case 'backCompare':openCompare(true);break
 case 'prevPlate':case 'nextPlate':plates((plateIndex+plateRow.plates.length+(a==='prevPlate'?-1:1))%plateRow.plates.length,plateRow);break
 case 'plateIn':zoomPlate(.5);break
 case 'plateOut':zoomPlate(-.5);break
 case 'plateReset':zoomPlate(-5);break
 case 'quiz':quizMenu();break
 case 'startQuiz':begin($('#topic').value,+$('#qty').value,$('#kind').value);break
 case 'nextQuiz':quiz.i++;question();break
 case 'retry':begin(quiz.topic,quiz.num,quiz.kind);break
 }
}
document.addEventListener('click',e=>{
 let target=e.target.closest('button,[data-part]')
 if(!target||target.disabled)return
 let d=target.dataset
 if(d.action)action(d.action)
 else if(d.system)chooseSystem(d.system)
 else if(d.part)select(indexOfPart(sys,d.part),true)
 else if(d.go)select(byId(d.go),data[sys].includes(byId(d.go)),true)
 else if(d.tab){infoTab=d.tab;inspect();if(mobile())$('#inspect').scrollIntoView({block:'start'})}
 else if(d.bookmark)bookmark(d.bookmark)
 else if(d.plate!=null)plates(+d.plate)
 else if(d.pick!=null)find('search',+d.pick)
 else if(d.pair){pair=d.pair.split(' ').map(byId);openCompare(true)}
 else if(d.answer)answer(byId(d.answer))
 else if(d.result){
  let r=byId(d.result)
  if(searchSide>=0){pair[searchSide]=r;openCompare(true)}
  else select(r,overlay==='index',true)
 }
})
document.addEventListener('keydown',e=>{
 if(dialog.open)return
 if(e.key==='/'||((e.metaKey||e.ctrlKey)&&e.key==='k')){e.preventDefault();find()}
 if(e.key==='Escape'&&focusMode)setFocus(false)
 if(e.key==='+'||e.key==='=')action('more')
 if(e.key==='-')action('less')
 if(e.key==='0')action('reset')
})
$('#searchBtn').innerHTML=icon('search',19)+'<span>Search anatomy...</span><kbd>/</kbd>'
$$('[data-icon]').forEach(b=>b.innerHTML=icon(b.dataset.icon,22))
function loadView(){
 const [path,first,second]=location.hash.slice(1).split('/')
 const [s,id]=path.split('.')
 if(path==='compare'&&byId(first)&&byId(second)){
  select(byId(first),false,true)
  pair=[byId(first),byId(second)];openCompare(true)
 }else if(Object.hasOwn(systems,s)&&indexOfPart(s,id)){
  sys=s;select(indexOfPart(s,id),true,true)
 }else chooseSystem('bone')
}
loadView()
window.addEventListener('hashchange',loadView)
document.fonts.ready.then(position)
