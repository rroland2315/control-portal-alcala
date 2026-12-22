'use strict';
var parkLevel6=1,parkZone6=0,parkAct6=0,staffDate6=date4(),privateKey6='alcala_staff_private_v6';
const activities6=n=>['Iluminación normal · EMT','Iluminación de emergencia · EMT','Tomacorrientes · EMT','Aire acondicionado · EMT',...(n===1?['Bandeja de telefonía']:n===2?['Busway','Ducto eléctrico']:[])];
const zones6=['Ejes 1–5 / A–D','Ejes 5–10 / A–D','Ejes 1–5 / D–H','Ejes 5–10 / D–H'];
const e6=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const p6=(n,z,a)=>state.parking6?.[`${n}-${z}-${a}`]||{};
const avg6=a=>a.length?a.reduce((s,v)=>s+v,0)/a.length:0;
const val6=(n,z,a)=>Number(p6(n,z,a).pct)||0;
const zoneAvg6=(n,z)=>avg6(activities6(n).map((_,a)=>val6(n,z,a)));
const parkAvg6=n=>avg6(zones6.map((_,z)=>zoneAvg6(n,z)));
const pct6=v=>Number(v).toFixed(1)+'%';
const bar6=v=>`<div class="v6bar"><i style="width:${Math.max(0,Math.min(100,v))}%"></i></div>`;
const tile6=(label,v,extra='')=>`<div class="v6tile">${e6(label)}<strong>${e6(v)}</strong>${extra}</div>`;
const btn6=(t,fn)=>`<button class="btn btn-light" onclick="${fn}">${t}</button>`;
function parkEditor601(){let n=parkLevel6,z=parkZone6,a=parkAct6,r=p6(n,z,a);return `<p class="v6muted">Si se registran longitudes, el avance se calcula con los metros instalados sobre los previstos. El promedio de sectores tiene pesos iguales.</p><h3>${e6(activities6(n)[a])} · Sector ${z+1}</h3><p>${zones6[z]} · ${e6(r.date||'Sin registro')}</p>${isAdmin()?`<div class="v6form"><label>Avance manual (%)<input id="pPct6" type="number" min="0" max="100" value="${val6(n,z,a)}"></label><label>Longitud prevista (m)<input id="pTotal6" type="number" min="0" value="${e6(r.total??'')}"></label><label>Longitud instalada (m)<input id="pDone6" type="number" min="0" value="${e6(r.done??'')}"></label><label>En ejecución<input id="pActive6" type="checkbox" ${r.active?'checked':''}></label><button class="btn btn-primary" onclick="parkSave6(this.parentElement)">Guardar avance</button></div>`:''}`;}
function parkingRender6(){if(document.body.dataset.page==='parking6')el5('towerParking601').replaceChildren();let root=document.getElementById('parking6root'),n=parkLevel6;root.innerHTML=`<h1>Estacionamientos</h1><p class="v6muted">Desglose por actividad y sector. Avance parcial incluido; ponderación provisional uniforme.</p><div class="v6grid">${[1,2,3].map(i=>tile6('E'+i,pct6(parkAvg6(i)),bar6(parkAvg6(i))+btn6('Ver desglose',`parkChoose6(${i})`))).join('')}</div><div class="v6heading"><h2>E${n} · Estacionamiento</h2>${btn6('Ver en planos',`parkOpenMap601(${n})`)}</div><div class="v6table"><table class="parkTable601"><thead><tr><th>Actividad eléctrica</th>${zones6.map((z,i)=>`<th>Sector ${i+1}<small>${z}</small></th>`).join('')}<th>Avance</th></tr></thead><tbody>${activities6(n).map((a,i)=>`<tr><th>${e6(a)}</th>${zones6.map((_,z)=>{let v=val6(n,z,i),r=p6(n,z,i),st=v===100?'Completado':r.active?'En ejecución':v?'Parcial':'Pendiente';return `<td><button aria-pressed="${z===parkZone6&&i===parkAct6}" class="parkCell601 ${v===100?'done':r.active?'working':v?'partial':''}" onclick="parkZone6=${z};parkAct6=${i};parkingRender6()"><strong>${pct6(v)}</strong><small>${st}</small></button></td>`}).join('')}<td><strong>${pct6(avg6(zones6.map((_,z)=>val6(n,z,i))))}</strong></td></tr>`).join('')}<tr><th>Consolidado</th>${zones6.map((_,z)=>`<td><strong>${pct6(zoneAvg6(n,z))}</strong></td>`).join('')}<td><strong>${pct6(parkAvg6(n))}</strong></td></tr></tbody></table></div><div class="parkEditor601">${parkEditor601()}</div>`;}
function parkChoose6(n){parkLevel6=n;parkZone6=0;parkAct6=0;switchTab('parking6');}
function parkOpenMap601(n){if(n!==parkLevel6){parkLevel6=n;parkZone6=0;parkAct6=0;}switchTab('mapa');parkMapRender601();}
function nav631(){
 const current=el5('towerParking601').hidden?selectedMapLevel:parkLevel6-3
 const levels=Array.from({length:24},(_,i)=>i-2),mode=el5('mapColorMode').value
 const label=k=>k<=0?'E'+(k+3)+' · Estacionamiento':'Nivel de apartamentos '+String(k).padStart(2,'0')
 const sel=el5('mapLevelSelect')
 if(sel.options.length!==24)sel.innerHTML=levels.map(k=>`<option value="${k}">${label(k)}</option>`).join('')
 sel.value=String(current)
 el5('prev631').disabled=current===-2;el5('next631').disabled=current===21
 el5('mapLevelStrip').innerHTML=levels.map(k=>{
 const v=k<=0?parkAvg6(k+3):mapLevelValue6(k,mode)
 const code=k<=0?'E'+(k+3):'N'+String(k).padStart(2,'0')
 return `<button class="lv-pill ${k<=0?'deck631':''} ${current===k?'active':''}" aria-pressed="${current===k}" title="${label(k)}" onclick="go631(${k})"><span>${code}</span><small>${pct4(v)}</small></button>`
 }).join('')
}
function step631(d){go631(Math.min(21,Math.max(-2,+el5('mapLevelSelect').value+d)))}
function go631(k){
 if(k<=0){
 if(parkLevel6!==k+3){parkLevel6=k+3;parkZone6=0;parkAct6=0;zoom630=1}
 parkMapRender601()
 }else{parkCloseMap601();selectMapLevel(k)}
}

function parkCloseMap601(){el5('towerParking601').replaceChildren();document.getElementById('towerOriginal601').hidden=false;document.getElementById('towerParking601').hidden=true;}
var zoom630=1
function scale630(step){zoom630=step?Math.min(3,Math.max(1,zoom630+step)):1;el5('parkCanvas630').style.width=zoom630*100+'%'}
function parkMapRender601(){const scroll=el5('scroll630'),sx=scroll?.scrollLeft||0,sy=scroll?.scrollTop||0;el5("parking6root").replaceChildren();let n=parkLevel6,z=parkZone6,a=parkAct6,acts=activities6(n);let bounds={1:[55,75,960,690,445,365],2:[48,40,1015,765,470,390],3:[75,120,890,690,425,390]}[n];let [x,y,X,Y,mx,my]=bounds;let rects=[[x,y,mx-x,my-y],[mx,y,X-mx,my-y],[x,my,mx-x,Y-my],[mx,my,X-mx,Y-my]];document.getElementById('towerOriginal601').hidden=true;let root=document.getElementById('towerParking601');root.hidden=false;nav631();root.innerHTML=`<h2>E${n} · Estacionamiento · Avance general ${pct6(parkAvg6(n))}</h2><div class="v6form"><label>Actividad visible<select onchange="parkAct6=+this.value;parkMapRender601()">${acts.map((v,i)=>`<option value="${i}" ${i===a?'selected':''}>${v}</option>`).join('')}</select></label></div><div class="tools630">${btn6('Ampliar','scale630(.25)')}${btn6('Reducir','scale630(-.25)')}${btn6('Restablecer','scale630(0)')}<button class="btn btn-primary" onclick="el5('view-mapa').classList.toggle('large5')">Pantalla completa ↔</button><button class="btn btn-light" onclick="switchTab('parking6')">Ver desglose</button></div><div id="scroll630"><div class="v6map" id="parkCanvas630" style="width:${zoom630*100}%"><img src="plano${n}.webp" alt="Plano arquitectónico estacionamiento ${n}"><svg viewBox="0 0 1024 768" preserveAspectRatio="none">${rects.map(([x,y,w,h],i)=>{let v=val6(n,i,a),active=p6(n,i,a).active&&v<100,c=v===100?'#059669':active?'#2563eb':v?'#eab308':'#94a3b8';return `<g onclick="parkZone6=${i};parkMapRender601()" role="button" tabindex="0" onkeydown="if(event.key==='Enter'){parkZone6=${i};parkMapRender601()}"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" fill-opacity=".22" stroke="${i===z?'#0f172a':c}" stroke-width="${i===z?5:3}" ${active?'stroke-dasharray="10 6"':''}/><text x="${x+w/2}" y="${y+h/2}" text-anchor="middle">S${i+1} · ${pct6(v)}</text></g>`}).join('')}</svg></div></div><p class="v6muted">Gris: pendiente · azul discontinuo: en ejecución · amarillo: parcial · verde: completado.</p><div class="parkEditor601">${parkEditor601()}</div>`;el5('scroll630').scrollLeft=sx;el5('scroll630').scrollTop=sy;}
function parkSave6(form){if(!isAdmin())return;if(!form.querySelector('#pPct6').value)return alert('Ingresá el avance.');let pct=+form.querySelector('#pPct6').value,t=form.querySelector('#pTotal6').value,d=form.querySelector('#pDone6').value;if(t!==''||d!==''){if(t===''||d===''||+t<=0||+d<0||+d>+t)return alert('Revisá las cantidades.');pct=100*+d/+t;}if(!Number.isFinite(pct)||pct<0||pct>100)return alert('Avance inválido');state.parking6??={};state.parking6[`${parkLevel6}-${parkZone6}-${parkAct6}`]={pct,total:t===''?null:+t,done:d===''?null:+d,active:pct<100&&form.querySelector('#pActive6').checked,date:new Date().toLocaleDateString('sv-SE')};log5("Estacionamiento "+parkLevel6+" · S"+(parkZone6+1)+" · "+activities6(parkLevel6)[parkAct6]+" · "+pct6(pct));if(saveState()){refresh6();if(!document.getElementById("towerParking601").hidden)parkMapRender601();}}
function privateRead6(){if(!isAdmin())return [];try{return JSON.parse(localStorage.getItem(privateKey6)||'[]')}catch{return []}}
function staffRows6(){const rows=state.staff6?.[staffDate6]||[];return isAdmin()?rows:luxRows72(rows);}
async function book71(sheets,name){
 const zip=new SheetZip(),ns='http://schemas.openxmlformats.org/',main=ns+'spreadsheetml/2006/main',rels=ns+'officeDocument/2006/relationships',pack=ns+'package/2006/relationships'
 const xml='<?xml version="1.0" encoding="UTF-8"?>',put=(file,v)=>zip.file(file,xml+v)
 const rel=(i,target,t)=>'<Relationship Id="rId'+i+'" Type="'+rels+'/'+t+'" Target="'+target+'"/>'
 put('_rels/.rels','<Relationships xmlns="'+pack+'">'+rel(1,'xl/workbook.xml','officeDocument')+'</Relationships>')
 put('xl/workbook.xml','<workbook xmlns="'+main+'" xmlns:r="'+rels+'"><sheets>'+sheets.map((s,i)=>'<sheet name="'+s.name+'" sheetId="'+(i+1)+'" r:id="rId'+(i+1)+'"/>').join('')+'</sheets></workbook>')
 put('xl/_rels/workbook.xml.rels','<Relationships xmlns="'+pack+'">'+sheets.map((s,i)=>rel(i+1,'worksheets/sheet'+(i+1)+'.xml','worksheet')).join('')+'</Relationships>')
 put('[Content_Types].xml','<Types xmlns="'+ns+'package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>'+sheets.map((s,i)=>'<Override PartName="/xl/worksheets/sheet'+(i+1)+'.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>').join('')+'</Types>')
 sheets.forEach(({lines},i)=>put('xl/worksheets/sheet'+(i+1)+'.xml','<worksheet xmlns="'+main+'"><cols><col min="1" max="1" width="'+24+'" customWidth="1"/><col min="2" max="2" width="28" customWidth="1"/><col min="3" max="4" width="44" customWidth="1"/><col min="5" max="12" width="22" customWidth="1"/></cols><sheetData>'+lines.map(row=>'<row>'+row.map(v=>typeof v==='number'?'<c><v>'+v+'</v></c>':'<c t="inlineStr"><is><t>'+esc5(v).replace(/[\x00-\x08\x0B-\x1F]/g,'')+'</t></is></c>').join('')+'</row>').join('')+'</sheetData></worksheet>'))
 download5(await zip.generateAsync(),name+'.xlsx')
}
const jobs71=['Canalizado de apartamentos','Canalizado de pasillos','Canalizado de estacionamientos','Cableado','Montaje de tableros','Instalación de luminarias','Instalación de dispositivos','Pruebas eléctricas','Supervisión','Apoyo general']
const firm71=r=>r.company||'Sin clasificar'
const sum71=(a,k)=>+a.reduce((s,r)=>s+r[k],0).toFixed(2)
function totals71(rows){
 const count=k=>sum71(rows.filter(r=>r.role===k),'count')
 return [count('Técnico'),count('Auxiliar'),sum71(rows,'count'),sum71(rows,'hours')]
}
function tables71(){
 const rows=staffRows6(),companies=[...new Set(rows.map(firm71))].sort((a,b)=>a==='LUX'?-1:b==='LUX'?1:a.localeCompare(b))
 return [[['Empresa','Técnicos','Auxiliares','Presentes','Horas-hombre'],...companies.map(x=>[x,...totals71(rows.filter(r=>firm71(r)===x))]),['Total',...totals71(rows)]],
 [['Empresa','Ubicación','Actividad','Cargo','Personas','Horas-hombre'],...rows.map(r=>[firm71(r),r.location,stage611(r.activity),r.role,r.count,r.hours])]]
}
function staffExcel71(){
 const [a,b]=tables71()
 if(!isAdmin())a.splice(1,a.length-1,['LUX',...totals71(staffRows6())])
 book71([{name:'Empresas',lines:a},{name:'Distribución',lines:b}].map(s=>({...s,lines:s.lines.map(r=>[r===s.lines[0]?'Fecha':staffDate6,...r])})),(isAdmin()?'PRIVADO_Personal_':'Personal_LUX_')+staffDate6)
}
function planExcel71(){
 book71([week7,shift7(week7,-7)].map(d=>({name:d,lines:[['Semana','Nivel','Actividad','Unidad','Meta','Ejecutado','Pendiente','Cumplimiento (%)'],...plan7(d).tasks.map(r=>[range7(d),r.level,r.name,r.unit,r.goal,r.done,+Math.max(0,r.goal-r.done).toFixed(2),+Math.min(100,100*r.done/r.goal).toFixed(2)])]})).concat(weekExcel73(week7,true)),'Plan_'+week7)
}
function company71(id){
 const firms=[...new Set(['SEMATS','ENG','JMSAR',...Object.values(state.staff6||{}).flat().map(r=>r.company).filter(x=>x&&x!=='LUX')])]
 return `<label>Empresa<select id="${id}" onchange="this.nextElementSibling.hidden=this.value!=='+'"><option>LUX</option>${firms.map(x=>`<option>${e6(x)}</option>`).join('')}<option value="+">Nuevo subcontrato</option></select><input hidden maxlength="65" placeholder="Empresa subcontratada" aria-label="Empresa subcontratada"></label>`
}
function readFirm71(id){
 const f=el5(id),x=(f.value==='+'?f.nextElementSibling.value:f.value).trim().replace(/\s+/g,' ').toUpperCase()
 return ['LUX INGENIEROS','LUX'].includes(x)?'LUX':x==='+'?'':x
}
function crew71(form){
 if(!isAdmin())return
 const company=readFirm71('firm71'),c=form.elements,location=c.loc.value,activity=c.job.value,h=+c.hh.value
 if(!company||!staffDate6||!(+c.tech.value + +c.help.value))return alert('Indicá la empresa y al menos una persona.')
 const crew=crypto.randomUUID(),rows=staffRows6().slice()
 for(const [role,count] of [['Técnico',+c.tech.value],['Auxiliar',+c.help.value]])if(count)rows.push({crew,company,location,activity,role,count,hours:+(count*h).toFixed(2)})
 ;(state.staff6??={})[staffDate6]=rows
 if(saveState()){refresh6();showToast('Cuadrilla guardada')}
}
function remove71(i){
 if(!isAdmin())return
 const id=staffRows6()[i]?.crew
 if(id&&confirm('¿Eliminar esta cuadrilla del día seleccionado?')){
 state.staff6[staffDate6]=staffRows6().filter(x=>x.crew!==id)
 if(saveState())refresh6()
 }
}
function panel71(rows){
 const [a,b]=tables71(),lux=sum71(rows.filter(r=>r.company==='LUX'),'count'),sub=sum71(rows.filter(r=>r.company&&r.company!=='LUX'),'count')
 const table=t=>`<div class="v6table"><table><thead><tr>${t[0].map(x=>'<th>'+x+'</th>').join('')}</tr></thead><tbody>${t.slice(1).map(r=>'<tr>'+r.map(x=>'<td>'+e6(x)+'</td>').join('')+'</tr>').join('')}</tbody></table></div>`
 const options=xs=>xs.map(x=>'<option>'+e6(x)+'</option>').join('')
 if(!isAdmin())return `<div class="staffHead71"><h2>LUX · Distribución por frente</h2><button class="btn btn-primary" onclick="staffExcel71()">Descargar Excel del día</button></div>${rows.length?table([...b,['LUX','Total','','',sum71(rows,'count'),sum71(rows,'hours')]]):'<p>Sin personal registrado para esta fecha.</p>'}`
 return `<div class="staffHead71"><h2>Personal por empresa</h2><button class="btn btn-primary" onclick="staffExcel71()">Excel privado por empresa</button></div>
 <p>El desglose se conserva en este navegador. Al publicar se comparte únicamente el consolidado LUX.</p><p><b>LUX · ${lux}</b> &nbsp; | &nbsp; Subcontratos · ${sub} &nbsp; | &nbsp; Sin clasificar · ${sum71(rows,'count')-lux-sub}</p>${table(a)}
 ${isAdmin()?`<h2>Agregar cuadrilla</h2><p>Registrá cada persona una sola vez al día, en su actividad principal. Usá la cuadrilla o el registro individual.</p>
 <form id="crew71" onsubmit="event.preventDefault();window.crew71(this)">${company71('firm71')}
 <label>Ubicación<select name="loc" onchange="this.form.elements.job.selectedIndex=this.selectedIndex<3?0:this.selectedIndex===3?2:this.selectedIndex===4?1:9">${options(locations6)}</select></label>
 <label>Actividad<select name="job">${options([...new Set([jobs71[2],jobs71[1],jobs71[0],...jobs71,...activities6(1),...activities6(2),'Otros trabajos'])])}</select></label>
 <label>Técnicos<input name="tech" type="number" min="0" max="999" required value="0"></label>
 <label>Auxiliares<input name="help" type="number" min="0" max="999" required value="0"></label>
 <label>Horas por persona<input name="hh" type="number" min="0" max="24" step=".25" required value="8"></label>
 <button class="btn btn-primary">Agregar cuadrilla</button></form>
 ${rows.map((r,i)=>r.crew&&rows.findIndex(x=>x.crew===r.crew)===i?`<div class="staffHead71">${e6(r.company)} · ${e6(r.location)} · ${e6(r.activity)} · ${sum71(rows.filter(x=>x.crew===r.crew),'count')} personas <button class="btn" onclick="remove71(${i})">Eliminar cuadrilla</button></div>`:'').join('')}`:''}
 <h2>Distribución por frente</h2>${rows.length?table(b):'<p>Sin personal registrado para esta fecha.</p>'}`
}
const locations6=['Estacionamiento 01','Estacionamiento 02','Estacionamiento 03','Apartamentos','Pasillos','General'];
const fields72=['LUX','SEMATS','ENG','JMSAR','Ingenieros','Dibujantes','Encargado','Bodega']
const labels72=['Técnicos y auxiliares LUX','SEMATS','ENG','JMSAR','Ingenieros','Dibujantes','Encargado LUX','Bodeguero']
function team72(){
 const list={'2026-12-21':[39,4,1,1,1],...state.team72}
 const d=Object.keys(list).sort().reverse().find(k=>k<=staffDate6)
 if(!d)return {}
 const v=list[d],raw=isAdmin()?JSON.parse(localStorage.getItem('privateTeam72-'+d)||'null'):null
 const ok=raw&&JSON.stringify(group72(raw))===JSON.stringify(v)
 return {d,v,raw:ok?raw:null}
}
function group72(a){return [a.slice(0,4).reduce((x,y)=>x+y,0),...a.slice(4)]}
function saveTeam72(d,a){
 if(!isAdmin()||!/^\d{4}-\d\d-\d\d$/.test(d)||!d||a.length!==8||!a.every(n=>Number.isInteger(n)&&n>=0&&n<=9999))return alert('Revisá la fecha y las cantidades.')
 const key='privateTeam72-'+d,old=localStorage.getItem(key)
 if(old&&!confirm('¿Actualizar el resumen del '+d+'?'))return
 localStorage.setItem(key,JSON.stringify(a))
 ;(state.team72??={})[d]=group72(a)
 if(!saveState()){if(old)localStorage.setItem(key,old);else localStorage.removeItem(key);return}
 staffDate6=d;staffRender6();showToast('Resumen de personal guardado')
}
async function loadTeam72(input){
 if(!isAdmin()||!input.files.length)return
 try{const a=JSON.parse(await input.files[0].text());saveTeam72(a.fecha,fields72.map(k=>a[k]))}catch{alert('No se pudo importar el resumen.')}
}
function teamView72(){
 const {d,v,raw}=team72(),values=raw||v,labels=raw?labels72:[labels72[0],...labels72.slice(4)]
 const total=v?.reduce((a,b)=>a+b,0)
 const card=(l,n,i)=>`<div class="count72"><span>${l}</span><strong>${n}</strong><svg aria-hidden="true" width="42" height="42" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><circle cx="24" cy="18" r="9"/><path d="M8 42v-4q0-8 16-8t16 8v4M11 17h26M14 16Q14 5 24 5t10 11M24 4v7"/></svg></div>`
 return `<section class="team72"><div class="staffHead71"><div><h2>Resumen de personal</h2>Portal Alcalá · LUX Ingenieros</div>${d?`<button class="btn btn-light" onclick="excelTeam72()">Excel del resumen</button>`:''}</div>
 ${v?`<div class="tiles72">${card('Total colaboradores',total)}${values.map((n,i)=>n||labels[i]!=='JMSAR'?card(labels[i],n):'').join('')}</div><small>Dotación vigente desde el ${d.split('-').reverse().join('/')} · La asistencia diaria se registra por separado.</small>`:'Sin corte para esta fecha.'}</section>
 ${isAdmin()?`<details class="edit72" ${!raw?'open':''}><summary>Administrar dotación</summary><p>El desglose por empresa queda en este navegador. Solo se publica el total de técnicos y auxiliares junto con los demás cargos.</p>
 <label>Importar desglose privado<input type="file" accept=".json" onchange="loadTeam72(this)"></label>
 <form onsubmit="event.preventDefault();saveTeam72(staffDate6,Array.from(this.querySelectorAll('input'),x=>x.valueAsNumber))">${labels72.map((l,i)=>`<label>${l}<input required min="0" max="9999" type="number" value="${raw?.[i]??(i<4?'':v?.[i-3]??0)}"></label>`).join('')}<button class="btn btn-primary">Guardar al ${staffDate6.split('-').reverse().join('/')}</button></form></details>`:''}<h2 id="day74">Asistencia del día</h2>`
}
function excelTeam72(){
 const {d,v,raw}=team72(),labels=raw?labels72:[labels72[0],...labels72.slice(4)]
 book71([{name:'Dotación',lines:[['Fecha de corte','Personal','Cantidad'],...(raw||v).map((n,i)=>[d,labels[i],n]),[d,'Total colaboradores',v.reduce((a,b)=>a+b,0)]]}],(raw?'PRIVADO_':'')+'Resumen_LUX_'+d)
}

const sum73=a=>a.reduce((x,y)=>x+y,0)
const publicLabels73=['Técnicos y auxiliares LUX',...labels72.slice(4)]
function read73(day){
 const pub=state.attendance73?.[day]
 if(!pub||!isAdmin())return pub
 const detail=JSON.parse(localStorage.getItem('attendance73-'+day)||'null')
 return detail?.id===pub.id?detail:pub
}
function show73(){
 const day=staffDate6,saved=read73(day),{raw,v}=team72()
 const base=raw||v||saved?.base
 const admin=isAdmin(),prior=read73(new Date(Date.parse(day+'T00:00:00Z')-86400000).toISOString().slice(0,10))
 const chosen=admin?base:saved?.base
 const head=`<div class="staffHead71"><b>${fmt4(day)} · ${saved?'Asistencia guardada':'Sin pase de lista'}</b><button class="btn btn-light" onclick="weekExcel73()">Excel semanal</button></div>`
 if(!chosen)return head+'<p>Sin asistencia para esta fecha.</p>'
 const labels=chosen.length===8?labels72:publicLabels73
 const matches=saved&&JSON.stringify(saved.base)===JSON.stringify(chosen)
 const canCopy=prior&&prior.base.length===chosen.length
 const hasCrew=state.staff6?.[day]?.length
 return head+`<form id="att73" onsubmit="event.preventDefault();save73()" oninput="calc73()">
 ${admin?`<div class="staffHead71"><button type="button" class="btn btn-light" onclick="fill73(false)">Marcar todos presentes</button><button type="button" class="btn btn-light" onclick="fill73(true)" ${canCopy?'':'disabled'}>Copiar día anterior</button></div>
 <p>Ingresá las ausencias por grupo. ${canCopy?'Al copiar se trasladan las ausencias de ayer.':'Para copiar se necesita el mismo desglose del día anterior.'}</p>
 ${!raw?'<p>Registro consolidado LUX. Importá el desglose privado para controlar cada empresa.</p>':''}
 ${saved&&!matches?`<p>Guardado previamente · ${sum73(saved.base)-sum73(saved.abs)} presentes de ${sum73(saved.base)}. Cambió la dotación o el desglose. Revisá las ausencias antes de reemplazarlo.</p>`:''}`:''}
 <div class="grid73"><b>Personal</b><b>Asignados</b><b>Presentes</b><b>Ausentes</b>
 ${chosen.map((n,i)=>`<span>${labels[i]}</span><span>${n}</span><strong id="pres73${i}"></strong><input aria-label="Ausentes · ${labels[i]}" type="number" inputmode="numeric" min="0" max="${n}" required value="${matches?saved.abs[i]:''}" ${admin&&n?'':'readonly'}>`).join('')}</div>
 <div id="total73" aria-live="polite"></div>
 ${admin?`<button class="btn btn-primary">${saved?'Actualizar asistencia':'Guardar asistencia'}</button>`:''}</form>
 <p>El pase de lista define la asistencia del día. Las cuadrillas y los registros individuales detallan la distribución del personal y no se suman al pase.</p>`
}
function calc73(){
 const f=el5('att73');if(!f)return
 const fields=[...f.querySelectorAll('input')],base=fields.map(x=>+x.max)
 let ready=true
 const abs=fields.map((x,i)=>{
 if(!base[i])x.value=0
 const ok=x.validity.valid
 if(!ok)ready=false
 el5('pres73'+i).textContent=ok?base[i]-Number(x.value):'—'
 return Number(x.value)
 })
 const total=sum73(base),missing=sum73(abs),present=total-missing
 el5('total73').textContent=ready?`${present} de ${total} presentes · ${missing} ausentes · ${total?(100*present/total).toFixed(1)+' %':'Sin dotación'}`:'Completá las ausencias o marcá todos presentes.'
 return ready?{base,abs}:null
}
function fill73(copy){
 if(!isAdmin())return
 const prev=read73(shift7(staffDate6,-1))
 const inputs=[...el5('att73').querySelectorAll('input')]
 if(copy&&(!prev||prev.abs.length!==inputs.length||prev.abs.some((x,i)=>x>+inputs[i].max)))return alert('Las ausencias anteriores no son compatibles con la dotación de hoy.')
 inputs.forEach((x,i)=>x.value=copy?prev.abs[i]:0);calc73()
}
function save73(){
 if(!isAdmin())return
 const data=calc73(),day=staffDate6
 if(!data||!day)return
 if(read73(day)&&!confirm('¿Reemplazar la asistencia guardada del '+fmt4(day)+'?'))return
 const id=crypto.randomUUID(),key='attendance73-'+day,old=localStorage.getItem(key)
 const pack=a=>a.length===8?group72(a):a
 try{localStorage.setItem(key,JSON.stringify({...data,id}))}catch{return alert('No se pudo guardar el detalle local.')}
 ;(state.attendance73??={})[day]={id,base:pack(data.base),abs:pack(data.abs)}
 if(saveState()){refresh6();showToast('Asistencia guardada')}else if(old)localStorage.setItem(key,old);else localStorage.removeItem(key)
}
function weekExcel73(start=monday7(staffDate6),combined=false){
 const summary=[['Fecha','Asignados','Presentes','Ausentes','Asistencia (%)']],detail=[['Fecha','Personal','Asignados','Presentes','Ausentes']]
 let total=0,missing=0
 for(let i=0;i<7;i++){
 const day=shift7(start,i),r=read73(day)
 if(!r){summary.push([day,'Sin registro']);continue}
 const n=sum73(r.base),a=sum73(r.abs)
 total+=n;missing+=a
 summary.push([day,n,n-a,a,n?+(100*(n-a)/n).toFixed(1):'—'])
 r.base.forEach((x,j)=>detail.push([day,(r.base.length===8?labels72:publicLabels73)[j],x,x-r.abs[j],r.abs[j]]))
 }
 if(!combined&&summary.every(row=>row[1]==='Sin registro'||row[0]==='Fecha'))return alert('No hay pases de lista guardados esta semana.')
 summary.push(['Total personas-día',total,total-missing,missing,total?+(100*(total-missing)/total).toFixed(1):'—'])
 if(combined)return {name:'Asistencia',lines:summary}
 book71([{name:'Asistencia',lines:summary},{name:'Por grupo',lines:detail}],(isAdmin()?'PRIVADO_':'')+'Asistencia_'+start)
}
function history74(){
 const dates=Object.keys(state.attendance73||{}).filter(d=>/^\d{4}-\d\d-\d\d$/.test(d)).sort().reverse()
 return `<label>Historial de asistencia<select onchange="if(this.value)openDay74(this.value)"><option value="">${dates.length?'Ver fechas guardadas':'Sin pases guardados'}</option>${dates.map(d=>{const r=read73(d);return `<option value="${d}">${fmt4(d)} · ${sum73(r.base)-sum73(r.abs)} de ${sum73(r.base)}</option>`}).join('')}</select></label><button class="btn btn-light" onclick="openWeek74()">Ver resumen semanal</button>`
}
function openDay74(d){
 staffDate6=d;switchTab('staff6')
 el5('day74').scrollIntoView({block:'center'})
}
function openWeek74(){
 week7=monday7(staffDate6);switchTab('semana7')
 el5('week74').scrollIntoView({block:'center'})
}
function weekly74(start){
 const days=Array.from({length:7},(_,i)=>{
 const d=shift7(start,i),r=read73(d)
 if(!r)return {d}
 const n=sum73(r.base),a=sum73(r.abs)
 return {d,n,a,p:n-a}
 })
 const saved=days.filter(x=>x.n!=null),n=sum73(saved.map(x=>x.n)),p=sum73(saved.map(x=>x.p))
 return `<section class="panel" id="week74"><div class="line7"><h3>Asistencia semanal</h3><b>${range7(start)}</b></div>
 <div class="metrics74"><span>Asistencia<strong>${n?show62(100*p/n):'—'}</strong></span><span>Presentes por día<strong>${saved.length?Number((p/saved.length).toFixed(1)):'—'}</strong></span><span>Días registrados<strong>${saved.length} / 7</strong></span></div>
 <div class="days74">${days.map(({d,n,p,a},i)=>`<button onclick="openDay74('${d}')" class="${n==null?'empty74':''}"><b>${['Lun','Mar','Mié','Jue','Vie','Sáb','Dom'][i]} · ${d.slice(-2)}</b>${n==null?'<small>Sin registro</small>':`<strong>${p} de ${n}</strong><progress value="${p}" max="${n||1}"></progress><small>${a} ausentes</small>`}</button>`).join('')}</div>
 <small>Seleccioná un día para ver su pase de lista. El porcentaje y el promedio diario solo incluyen fechas guardadas.</small></section>`
}
function staffRender6(){let rows=staffRows6(),priv=privateRead6().filter(r=>r.date===staffDate6),total=rows.reduce((s,r)=>s+r.count,0);document.getElementById('staff6root').innerHTML=`<h1>Personal de obra</h1><div class="v6form"><label>Fecha<input type="date" value="${e6(staffDate6)}" onchange="if(this.value)staffDate6=this.value;staffRender6()"></label>${history74()}</div>${teamView72()}${show73()}<h2>Distribución diaria por actividad</h2><div class="v6grid">${tile6('Personas distribuidas',total)}${tile6('Técnicos',rows.filter(r=>r.role==='Técnico').reduce((s,r)=>s+r.count,0))}${tile6('Auxiliares',rows.filter(r=>r.role==='Auxiliar').reduce((s,r)=>s+r.count,0))}</div>${panel71(rows)}${isAdmin()?`<h2>Registro individual · solo dispositivo local</h2><p class="v6muted">Los nombres no se incluyen en el estado sincronizado. No es autenticación real; usá un dispositivo privado. No sobrescribás un día publicado desde otro dispositivo sin recuperar primero sus registros privados.</p><div class="v6form">${company71('personalFirm71')}<label>Nombre<input id="staffName6" autocomplete="off"></label><label>Cargo<select id="staffRole6"><option>Técnico</option><option>Auxiliar</option></select></label><label>Ubicación<select id="staffLoc6" onchange="el5('staffAct6').selectedIndex=this.selectedIndex<3?2:this.selectedIndex===3?0:this.selectedIndex===4?1:9">${locations6.map(x=>`<option>${x}</option>`).join('')}</select></label><label>Actividad<select id="staffAct6">${[...new Set([...jobs71,...activities6(1),...activities6(2),'Canalizado en losa','Canalizado A/C','Divisiones externas','Divisiones internas','Otros trabajos'])].map(x=>`<option value="${x}" ${x===jobs71[2]?'selected':''}>${stage611(x)}</option>`).join('')}</select></label><label>Horas<input id="staffHours6" type="number" min="0" max="24" value="8"></label><label>Presente<input id="staffPresent6" type="checkbox" checked></label><button class="btn btn-primary" onclick="staffAdd6()">Guardar trabajador</button></div><div class="v6table"><table><tbody>${priv.map((r,i)=>`<tr><td>${e6(r.name)} · ${e6(firm71(r))}</td><td>${e6(r.role)}</td><td>${e6(r.location)}</td><td>${r.present?'Presente':'Ausente'}</td><td>${r.hours}</td><td>${btn6('Eliminar',`staffDelete6(${i})`)}</td></tr>`).join('')}</tbody></table></div>${btn6('Descargar respaldo privado','staffBackup6()')}<label>Restaurar respaldo privado <input type="file" accept=".json" onchange="staffRestore6(this)"></label>`:''}`;calc73();}
function staffCommit6(all){if(!isAdmin())return;let previous=localStorage.getItem(privateKey6);try{localStorage.setItem(privateKey6,JSON.stringify(all));let groups={};for(let r of all.filter(r=>r.date===staffDate6&&r.present)){let k=JSON.stringify([r.company,r.role,r.location,r.activity]);let g=groups[k]??={company:r.company,role:r.role,location:r.location,activity:r.activity,count:0,hours:0};g.count++;g.hours+=r.hours;}state.staff6??={};state.staff6[staffDate6]=staffRows6().filter(x=>x.crew).concat(Object.values(groups));if(!saveState())throw Error();refresh6();}catch{if(previous===null)localStorage.removeItem(privateKey6);else localStorage.setItem(privateKey6,previous);alert('No se guardó el registro.');}}
function staffAdd6(){if(!isAdmin())return;let all=privateRead6(),name=document.getElementById('staffName6').value.trim(),hours=+document.getElementById('staffHours6').value;if(!name||!staffDate6||hours<0||hours>24||!Number.isFinite(hours))return alert('Revisá nombre, fecha y horas.');if(staffRows6().some(x=>!x.crew)&&!all.some(r=>r.date===staffDate6))return alert('Restaurá primero el respaldo privado de este día.');let company=readFirm71('personalFirm71');if(!company)return alert('Indicá la empresa.');let r={date:staffDate6,name,company,role:document.getElementById('staffRole6').value,location:document.getElementById('staffLoc6').value,activity:document.getElementById('staffAct6').value,hours,present:document.getElementById('staffPresent6').checked};let i=all.findIndex(x=>x.date===r.date&&x.name.toLowerCase()===name.toLowerCase());if(i>=0){if(!confirm('Ya hay un registro para esta persona y fecha. ¿Reemplazarlo?'))return;all[i]=r;}else all.push(r);staffCommit6(all);}
function staffDelete6(i){if(!isAdmin()||!confirm('¿Eliminar registro individual?'))return;let all=privateRead6(),r=all.filter(r=>r.date===staffDate6)[i];staffCommit6(all.filter(x=>x!==r));}
function staffBackup6(){if(!isAdmin())return;let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(privateRead6())],{type:'application/json'}));a.download='PRIVADO-personal-alcala.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);}
async function staffRestore6(input){if(!isAdmin()||!input.files[0])return;try{let a=JSON.parse(await input.files[0].text());if(!Array.isArray(a)||!a.every(r=>typeof r.name==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(r.date)&&(!r.company||typeof r.company==='string')&&['Técnico','Auxiliar'].includes(r.role)&&locations6.includes(r.location)&&[...jobs71,...activities6(1),...activities6(2),'Canalizado en losa','Canalizado A/C','Divisiones externas','Divisiones internas','Otros trabajos'].includes(r.activity)&&Number.isFinite(r.hours)&&r.hours>=0&&r.hours<=24&&typeof r.present==='boolean'))throw Error();if(confirm('¿Reemplazar registros privados locales?')){localStorage.setItem(privateKey6,JSON.stringify(a));staffRender6();}}catch{alert('Respaldo inválido');}}
function smartRender6(){let items=[];for(let n=1;n<=3;n++)for(let z=0;z<4;z++)activities6(n).forEach((a,i)=>{let r=p6(n,z,i);if(r.active&&r.pct<100){let days=Math.floor((Date.now()-Date.parse(r.date))/86400000);items.push(`Est. 0${n} · S${z+1} · ${a}: ${pct6(r.pct)}${days>=3?' · sin actualización reciente':''}`)}});let txt=`Estacionamientos: ${[1,2,3].map(n=>'0'+n+': '+pct6(parkAvg6(n))).join(' | ')}. Personal del ${staffDate6}: ${state.staff6?.[staffDate6]?staffRows6().reduce((s,r)=>s+r.count,0):'sin registro'}. Frentes activos: ${items.length}.`;document.getElementById('smart6root').innerHTML=`<h1>Alcalá Smart</h1><p class="v6muted">Indicadores de avance, distribución de personal y seguimiento de frentes de trabajo.</p><h2>Resumen automático</h2><p>${e6(txt)}</p><h2>Frentes activos de estacionamientos</h2>${items.map(x=>`<p>${e6(x)}</p>`).join('')||'<p>Sin frentes activos registrados.</p>'}<button class="btn btn-primary" onclick="navigator.clipboard.writeText(document.getElementById('smartText6').value)">Copiar resumen</button><textarea id="smartText6" readonly style="width:100%;min-height:100px">${e6(txt+'\n'+items.join('\n'))}</textarea>`;}
function refresh6(){if(document.body.dataset.page==="semana7")render7();nav631();fullTower63();draw62();qcRender();summary623();if(document.body.dataset.page==="mapa"&&!el5("towerParking601").hidden)parkMapRender601();else parkingRender6();staffRender6();smartRender6();}
function qcRender(){
 const rows=state.inspections61||[],open=rows.filter(x=>x.result==='Con observaciones'&&!rows.some(y=>y.link===x.id))
 el5('qcSummary').innerHTML=`<button onclick="switchTab('bitacora');el5('qcRoot').scrollIntoView() ">Supervisión eléctrica · ${rows.length} inspecciones · ${open.length} observaciones abiertas →</button>`
 const opts=items=>items.map(x=>'<option>'+e6(x)+'</option>').join('')
 const loc=['Estacionamiento 01','Estacionamiento 02','Estacionamiento 03','Apartamentos','Pasillo central','Pasillo sector norte','Pasillo sector sur']
 el5('qcRoot').innerHTML=`<details open><summary>Inspección eléctrica · ${open.length} pendientes de cierre</summary>
 <p>La conformidad se registra por alcance inspeccionado y se mantiene separada del porcentaje de ejecución.</p>
 ${open.map(x=>`<article><b>${e6(x.id)} · ${e6(bitLocation21({...x,n:x.level,z:x.zone,apts:x.apt?[x.apt]:[]}))} · ${e6(x.system)}</b><p>${e6(x.note)}</p>${e6(x.action)} · ${e6(x.owner)} · Fecha límite ${e6(x.due)} ${isAdmin()?btn6('Reinspeccionar',"qcStart('"+encodeURIComponent(x.id).replaceAll("'","%27")+"')"):''}</article>`).join('')}
 ${isAdmin()?`<button onclick="qcStart()">+ Nueva inspección</button><form id="qcForm" hidden>
 <label>Fecha de inspección<input name="date" type="date" required value="${date4()}"></label>
 <label>Ubicación<select name="zone">${opts(loc)}</select></label>
 <label>Nivel de torre<select name="level">${opts(range5(21))}</select></label>
 <label>Apartamento<select name="apt">${opts(range5(8))}</select></label>
 <label>Sector de estacionamiento<select name="sector">${opts(zones6)}</select></label>
 <label>Instalación<select name="system"></select></label>
 <label>Plano, revisión o especificación<input name="ref" required maxlength="100"></label>
 <label>Resultado<select name="result">${opts(['Con observaciones','Conforme'])}</select></label>
 <label class="wide">Elemento, criterio verificado y resultado observado<textarea required name="note" maxlength="500" placeholder="Identificá tramo o circuito, referencia de aceptación y medición con unidad, si corresponde."></textarea></label>
 <label>Acción correctiva<input name="action" maxlength="180"></label>
 <label>Empresa responsable<input name="owner" maxlength="70" required></label>
 <label>Fecha límite<input type="date" name="due"></label>
 <p class="wide">Registro publicable. Omití nombres personales, enlaces privados y planos de taller. Una reinspección conforme cierra el hallazgo. Si persiste, se conserva abierto con el nuevo registro.</p>
 <button type="submit">Guardar inspección</button></form>`:''}</details>`
}
function qcStart(id){
 if(!isAdmin())return
 const f=el5('qcForm'),c=f.elements,r=(state.inspections61||[]).find(x=>x.id===decodeURIComponent(id||''))
 f.reset();f.hidden=false
 if(r)for(let k of ['zone','level','apt','sector','owner','ref'])c[k].value=r[k]
 function fields(){
 const n=Number(c.zone.value.slice(-1)),park=!!n,apt=c.zone.value==='Apartamentos'
 for(let [k,hide] of Object.entries({level:park,apt:!apt,sector:!park})){c[k].parentNode.hidden=hide;c[k].disabled=hide}
 c.system.replaceChildren(...(park?activities6(n):apt?Object.values(workNames):hallFields(['central','norte','sur'][['Pasillo central','Pasillo sector norte','Pasillo sector sur'].indexOf(c.zone.value)]).map(o=>hallTitles[o.key])).map(x=>new Option(x,x)))
 }
 fields();c.zone.onchange=fields
 for(let k of ['zone','level','apt','sector','system'])if(!c[k].parentNode.hidden)c[k].disabled=!!r
 if(r){c.system.value=stage611(r.system);c.date.min=r.date}
 c.result.replaceChildren(...(r?['Con observaciones','Conforme']:['Con observaciones','Conforme']).map(x=>new Option(x,x)))
 c.result.onchange=()=>{for(const k of ['action','due']){c[k].required=c.result.selectedIndex>=0&&c.result.value!=='Conforme';c[k].disabled=!c[k].required}}
 c.result.onchange()
 f.onsubmit=e=>{
 e.preventDefault();if(!isAdmin())return
 let x={id:'IE-'+Date.now(),link:r?.id||''}
 for(const k of ['date','zone','sector','system','ref','result','note','action','owner','due'])x[k]=c[k].parentNode.hidden||(['action','due'].includes(k)&&c[k].disabled)?'':c[k].value.trim()
 x.level=c.level.parentNode.hidden?0:+c.level.value;x.apt=c.apt.parentNode.hidden?0:+c.apt.value
 if(!x.note||!x.ref||!x.owner||!x.system||x.date>date4()||r&&x.date<r.date||x.result!=='Conforme'&&(!x.action||x.due<x.date))return alert('Revisá el alcance, los campos y las fechas.')
 if(x.sector)x.note=x.sector+' · '+x.note
 ;(state.inspections61??=[]).push(x)
 log5(x.id+' · '+x.result)
 if(saveState()){qcRender();logView5();showToast('Inspección registrada')}
 }
 f.scrollIntoView({block:'nearest'})
}

const areas62=['Apartamentos','Pasillos','Estacionamientos']
const specs62=['Iluminación normal','Tomacorrientes','Telefonía','Aire acondicionado','Divisiones externas en apartamentos','Divisiones internas en apartamentos','Iluminación de emergencia','Ducto eléctrico','Busway']
const residential62=Array.from({length:21},(_,i)=>'N'+String(i+1).padStart(2,'0'))
const floors62=['E1','E2','E3',...residential62]
const pick62=[floors62,areas62,specs62].map(a=>new Set(a))
let closes62=false
function records62(){
 const out=[],add=(level,g,k,w,p,done)=>out.push({level,area:areas62[g],spec:specs62[k],w,p,done})
 for(const a of state.apartamentos){
 const l=residential62[a.nivel-1],w=state.weights
 ;['luces','tomas','telefonia'].forEach((key,i)=>{
 const pct=isDone(a.losa)?100:!isInProgress(a.losa)?0:a.losa.procesos?processValues(a.losa,'losa')[key]:null
 add(l,0,i,w.losa/3,pct,isDone(a.losa))})
 ;['ac','divApt','divInt'].forEach((key,i)=>{
 const o=a[key]
 add(l,0,i+3,Number(w[['ac','divAptos','divInternas'][i]]),isInProgress(o)&&!o.procesos&&!Number.isFinite(o.pct)?null:stageMap521(o,key,true),isDone(o))})
 }
 for(const {n,k,o} of halls4())add(residential62[n-1],1,({luces:0,iluminacion:0,tomas:1,tomacorrientes:1,telefonia:2,aires:3,emergencia:6,ducto:7})[k],1,hallValue(o),isDone(o))
 for(let n=1;n<=3;n++)activities6(n).forEach((_,a)=>zones6.forEach((_,z)=>{
 const v=val6(n,z,a)
 add('E'+n,2,[0,6,1,3,n===1?2:8,7][a],1/zones6.length,v,v===100)
 }))
 return out
}
function measure62(rows,closed=false){
 let base=0,sum=0,missing=0
 for(const r of rows){base+=r.w;sum+=r.w*(closed?(r.done?100:0):(r.p??0));if(r.p==null)missing++}
 return {v:base?sum/base:null,base,missing}
}
const show62=v=>v===null?'—':v.toFixed(1)+'%'
function filter62(rows){return rows.filter(r=>pick62[0].has(r.level)&&pick62[1].has(r.area)&&pick62[2].has(r.spec))}
function toggle62(i,j){
 const a=[floors62,areas62,specs62][i],s=pick62[i]
 if(j<0){s.clear();if(j===-1)a.forEach(v=>s.add(v))}
 else if(s.size===a.length){s.clear();s.add(a[j])}
 else if(s.has(a[j]))s.delete(a[j]);else s.add(a[j])
 draw62()
}
function draw62(){
 const root=el5('panel62');if(!root)return
 const all=records62(),rows=filter62(all),m=measure62(rows,closes62),total=measure62(all,closes62)
 const donut=(title,v,color,sub)=>`<article><div class="pie62" style="--fill:${color};--v:${v??0}%"><b>${show62(v)}</b></div><div><strong>${title}</strong><small>${v===null?'Sin alcance aplicable':sub}</small></div></article>`
 const chips=(a,i)=>`<div class="filter62"><b>${['Niveles de la torre','Áreas','Especialidades'][i]}</b><button onclick="toggle62(${i},-1)">Todos</button><button onclick="toggle62(${i},-2)">Ninguno</button><div>${a.map((x,j)=>`<button aria-pressed="${pick62[i].has(x)}" onclick="toggle62(${i},${j})">${x}</button>`).join('')}</div></div>`
 const breakdown=(labels,key)=>labels.map(label=>{
 const x=measure62(rows.filter(r=>r[key]===label),closes62)
 return x.v===null?'':`<div class="line62"><span>${label}</span><progress max="100" value="${x.v}"></progress><b>${show62(x.v)}</b></div>`}).join('')
 const opened=root.querySelector('details')?.open
 root.innerHTML=`<div class="head62"><div><small>SUPERVISIÓN ELÉCTRICA · TORRE DE 24 NIVELES</small><h2>Canalizado de la torre · índice provisional</h2></div><select aria-label="Criterio de avance" onchange="closes62=this.selectedIndex===1;draw62()"><option>Con avances parciales</option><option ${closes62?'selected':''}>Solo cierres</option></select></div>
 <div class="pies62" aria-live="polite">${donut('Torre completa',total.v,'#124c83','Todas las áreas · referencia fija')}${donut('Selección actual',m.v,'#007b70',m.v===null?'':show62(100-m.v)+' pendiente')}</div>
 ${Object.keys(state.parking6||{}).length?"":"<p><b>Estacionamientos sin registros.</b> Sus 15 actividades están incluidas con cero avance acreditado.</p>"}<p>El primer clic aísla una opción. Los siguientes agregan o quitan opciones. N = nivel residencial · E = estacionamiento.</p>
 ${[floors62,areas62,specs62].map(chips).join('')}
 <div class="head62"><button onclick="pick62.forEach((s,i)=>[floors62,areas62,specs62][i].forEach(x=>s.add(x)));closes62=false;draw62()">Restablecer filtros</button><button onclick="export62()" ${m.v===null?'disabled':''}>Descargar selección CSV</button></div>
 ${m.v===null?'<p>La combinación no tiene actividades aplicables. Revisá los filtros.</p>':`<h3>Distribución del avance seleccionado</h3><div class="areas62">${areas62.map((x,i)=>donut(x,measure62(rows.filter(r=>r.area===x),closes62).v,['#124c83','#007b70','#7549ad'][i],'Avance del área')).join('')}</div>
 <div class="columns62"><div><h3>Por especialidad</h3>${breakdown(specs62,'spec')}</div><div><h3>Por ubicación</h3>${breakdown(floors62,'level')}</div></div>`}
 <details ${opened?'open':''}><summary>Base de cálculo y limitaciones</summary><p>El avance se calcula mediante un promedio ponderado de los porcentajes seleccionados. Un apartamento completo, una actividad de pasillo y una actividad de estacionamiento valen una unidad cada uno. Se conservan los pesos configurados del apartamento y se divide la losa en tres partes iguales. Cada actividad de estacionamiento se reparte entre cuatro sectores iguales.</p><p>Los filtros recalculan el denominador. Telefonía incluye la bandeja de E1. En solo cierres se exige el cierre de la etapa de losa, aunque un componente ya esté terminado. Sin registro se acredita cero. No equivale a metros instalados, costo ni aceptación técnica.</p></details>
 <p>Base seleccionada · ${m.base.toFixed(2)} unidades equivalentes · ${m.missing} componentes en ejecución sin porcentaje. Los valores faltantes aportan cero.</p>`
}
function export62(){
 const rows=filter62(records62()),csv=[['Ubicación','Área','Especialidad','Peso','Avance (%)','Criterio'],...rows.slice().sort((a,b)=>floors62.indexOf(a.level)-floors62.indexOf(b.level)).map(r=>[r.level,r.area,r.spec,r.w,closes62?(r.done?100:0):r.p??'Sin dato',closes62?'Cierres':'Parcial']),['Total','','',measure62(rows).base,measure62(rows,closes62).v]]
 download5(new Blob(['\ufeff'+csv.map(row=>row.join(';')).join('\r\n')],{type:'text/csv;charset=utf-8'}),'Alcala_canalizado.csv')
}
refresh6();

function fullTower63(){
 const root=el5('full63'),all=records62(),total=measure62(all),closed=measure62(all,true)
 const parking=[1,2,3].map(n=>({n,filled:activities6(n).reduce((sum,_,a)=>sum+zones6.filter((_,i)=>p6(n,i,a).pct!=null).length,0),slots:activities6(n).length*zones6.length}))
 const missing=parking.reduce((s,x)=>s+x.slots-x.filled,0)
 const pieces=areas62.map((name,i)=>{
 const g=measure62(all.filter(x=>x.area===name))
 return `<div class="chunk63"><div class="split63"><b>${name}</b><span class="value63">${show62(g.v)}</span></div><progress value="${g.v||0}" max="100"></progress><div class="split63"><small>${['Cuatro etapas ponderadas por apartamento','Canalizado en pasillos central, norte y sur','Actividades distribuidas en cuatro sectores'][i]} · Peso ${show62(100*g.base/total.base)}</small><strong>Aporte al total · ${((g.v||0)*g.base/total.base).toFixed(2)} pp</strong></div></div>`
 }).join('')
 root.innerHTML=`<header><div class="wheel" style="--done:${total.v}%"><b>${show62(total.v)}</b></div><div><small>PORTAL ALCALÁ  /  SUPERVISIÓN ELÉCTRICA</small><h1>Avance total de canalizado</h1><p>24 niveles · 21 de apartamentos y 3 de estacionamientos · Incluye avance parcial registrado.</p><p><b>${show62(100-total.v)} pendiente de acreditar</b> · ${show62(closed.v)} acreditado por cierres</p></div></header>
 <section class="panel"><h2>¿Cuánto aporta cada área?</h2><p class="v6muted">Avance porcentual de toda la torre · Ponderación provisional</p>${pieces}<div class="split63"><strong>Total de la torre</strong><b class="value63">${show62(total.v)}</b></div><small>Los aportes en puntos porcentuales (pp) suman el total antes de redondear.</small></section>
 <section class="panel"><h2>Estacionamientos incluidos</h2><div class="v6grid">${parking.map(x=>tile6('E'+x.n,show62(parkAvg6(x.n)),bar6(parkAvg6(x.n))+'<small>'+x.filled+' de '+x.slots+' registros por sector</small>')).join('')}</div>
 <p class="scope611">${missing} registros de estacionamientos sin cargar · ${total.missing} componentes en ejecución sin porcentaje. Los faltantes permanecen en la base y aportan cero.</p>
 <details><summary>Cómo se calcula el avance total</summary><p>Cada apartamento aporta una unidad repartida según las cuatro ponderaciones configuradas. Cada actividad de pasillo y cada actividad de estacionamiento aportan una unidad. En estacionamientos cada sector representa un cuarto de la actividad. La losa se distribuye por igual entre iluminación, tomacorrientes y telefonía.</p><p>Se suman las fracciones ejecutadas y se dividen entre ${total.base.toFixed(2)} unidades equivalentes. El resultado mide el alcance de canalizado registrado. Las pruebas, la aprobación técnica y el avance contractual se evalúan por separado.</p></details>
 <div class="split63"><button class="btn btn-primary" onclick="el5('panel62').scrollIntoView({block:'start'})">Analizar por nivel o especialidad</button></div></section>`
}

function summary623(){
 const root=el5('summary6');if(!root)return
 const day=date4(),pass=state.attendance73?.[day],rows=pass?[{count:sum73(pass.base)-sum73(pass.abs)}]:state.staff6?.[day],all=records62(),v=measure62(all).v
 const slots=[1,2,3].reduce((sum,n)=>sum+activities6(n).reduce((a,_,i)=>a+zones6.filter((_,z)=>p6(n,z,i).pct!=null).length,0),0)
 const targets=['detalle','pasillos','parking6']
 const info=['Losa, A/C y divisiones externas e internas','Sector norte, pasillo central y sector sur',slots?'Estacionamientos 01, 02 y 03':'Sin registros · Se incluye como 0 % en el total']
 const cards=areas62.map((name,i)=>{
 const pct=measure62(all.filter(r=>r.area===name)).v
 return `<button class="area624" onclick="switchTab('${targets[i]}')">${name}<strong>${show62(pct)}</strong><progress aria-label="Avance de ${name}" max="100" value="${pct||0}"></progress><small>${info[i]}</small></button>`
 }).join('')
 root.innerHTML=`${cards}<button class="total624" onclick="switchTab('total63')">Avance general del canalizado eléctrico de la torre<strong>${show62(v)}</strong><progress aria-label="Avance general" max="100" value="${v||0}"></progress><small>Incluye avances parciales de las tres áreas · Ponderación provisional</small></button><button onclick="staffDate6=date4();switchTab('staff6')">Personal presente hoy<strong>${rows?rows.reduce((sum,r)=>sum+r.count,0):'—'}</strong><small>${fmt4(day)} · ${pass?'Pase de lista':rows?'Según distribución':'Sin registro de asistencia'}</small></button>`
}
