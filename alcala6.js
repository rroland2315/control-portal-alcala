'use strict';
var parkLevel6=1,parkAct6=0,staffDate6=date4(),privateKey6='alcala_staff_private_v6';
const activities6=n=>['Iluminación normal · EMT','Iluminación de emergencia · EMT','Tomacorrientes · EMT','Aire acondicionado · EMT',...(n===1?['Bandeja de telefonía']:n===2?['Busway','Ducto eléctrico para áreas comunes']:[])];
const e6=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const p6=(n,z,a)=>state.parking6?.[`${n}-${z}-${a}`]||{};
const avg6=a=>a.length?a.reduce((s,v)=>s+v,0)/a.length:0;
function list82(n,a){return state.areas81?.[n+'-'+a]||[]}
function calc82(n,a){
 const direct=state.direct84?.[n+'-'+a]
 if(Number.isFinite(direct))return {pct:direct,filled:true}
 const list=list82(n,a),cfg=state.scope82?.[n+'-'+a]
 const legacy=[0,1,2,3].map(i=>p6(n,i,a)),old=legacy.some(r=>r.pct!=null)
 const weight=list.reduce((v,r)=>v+(r.weight||0),0)
 const missing=list.filter(r=>!r.weight).length
 const weighted=cfg?.weighted||weight>0
 const previous=cfg?.total?100*list.reduce((s,r)=>s+(Number(r.m)||0),0)/cfg.total:cfg?.pct??avg6(legacy.map(r=>Number(r.pct)||0))
 const pct=weighted?list.reduce((v,r)=>v+(r.weight||0)*(r.pct||0)/100,0):previous
 return {pct:Math.min(100,+pct.toFixed(10)),inherited:weighted||!!cfg||old,weight,missing,old:!weighted&&(!!cfg||old),filled:weighted?weight>0:!!cfg||old}
}
function count82(n){return activities6(n).filter((_,a)=>calc82(n,a).filled).length}
const parkAvg6=n=>avg6(activities6(n).map((_,a)=>calc82(n,a).pct))
var drafts84={}
function select84(i){
 if(i===parkAct6)return
 if(edit81&&!confirm('¿Descartar el dibujo sin guardar?'))return
 edit81=null;parkAct6=i;parkMapRender601()
}
function panel84(n){
 const admin=isAdmin(),draft=admin?drafts84[n]||{}:{}
 if(!admin)drafts84={}
 return `<form class="side84" onsubmit="event.preventDefault();save84(this)">
 <h3>Avance por especialidad</h3><small>Seleccioná una fila para ver sus marcas. Cada especialidad representa ${pct6(100/activities6(n).length)} del nivel.</small>
 ${activities6(n).map((name,i)=>{
 const v=calc82(n,i),value=draft[i]??+v.pct.toFixed(4)
 return `<div class="item84 ${i===parkAct6?'on84':''}"><button type="button" aria-pressed="${i===parkAct6}" onclick="select84(${i})">${name}<small>${list82(n,i).length} áreas${v.inherited?' · Revisar valor anterior':''}</small></button>
 ${admin?`<label><input aria-label="Avance de ${name}" type="number" min="0" max="100" step="any" required inputmode="decimal" value="${e6(value)}" oninput="(drafts84[${n}]??={})[${i}]=this.value;updatePreview84()"> %</label>`:`<strong>${pct6(v.pct)}</strong>`}</div>`
 }).join('')}
 ${admin?'<output id="preview84" aria-live="polite"></output><button class="btn btn-primary">Guardar porcentajes</button>':''}
 <small>El avance del nivel es el promedio de sus especialidades. Los dibujos solo indican dónde se trabajó.</small></form>`
}
function updatePreview84(){
 const out=el5('preview84')
 if(!out)return
 const inputs=[...out.form.querySelectorAll('input')]
 out.textContent=inputs.some(x=>!x.validity.valid)?'Ingresá valores entre 0 y 100.':(drafts84[parkLevel6]?'Vista previa · ':'Nivel · ')+pct6(avg6(inputs.map(x=>+x.value)))
}
function save84(f){
 if(!isAdmin()||!f.reportValidity())return
 const n=parkLevel6
 ;[...f.querySelectorAll('input')].forEach((x,i)=>{
 if(drafts84[n]?.[i]!=null||calc82(n,i).inherited)(state.direct84??={})[n+'-'+i]=+x.value
 })
 if(saveState()){delete drafts84[n];refresh6();showToast('Porcentajes guardados · E'+n)}
}
function parkingRender6(){
 if(document.body.dataset.page==='parking6')el5('towerParking601').replaceChildren()
 const n=parkLevel6
 el5('parking6root').innerHTML=`<h1>Estacionamientos</h1><div class="v6grid">${[1,2,3].map(i=>tile6('E'+i,pct6(parkAvg6(i)),bar6(parkAvg6(i))+btn6('Ver desglose',`parkChoose6(${i})`))).join('')}</div>
 <h2>E${n} · Avance por especialidad</h2><p>Seleccioná una especialidad para consultar o marcar áreas en su plano.</p>
 ${activities6(n).map((name,i)=>`<div class="staffHead71">${btn6(name,'parkAct6='+i+';parkOpenMap601('+n+')')}<span>${list82(n,i).length} áreas · ${pct6(calc82(n,i).pct)}</span></div>`).join('')}`
}
const pct6=v=>Number(v).toFixed(1)+'%';
const bar6=v=>`<div class="v6bar"><i style="width:${Math.max(0,Math.min(100,v))}%"></i></div>`;
const tile6=(label,v,extra='')=>`<div class="v6tile">${e6(label)}<strong>${e6(v)}</strong>${extra}</div>`;
const btn6=(t,fn)=>`<button class="btn btn-light" onclick="${fn}">${t}</button>`;
function parkChoose6(n){parkLevel6=n;parkAct6=0;switchTab('parking6');}
function parkOpenMap601(n){if(n!==parkLevel6){parkLevel6=n;parkAct6=0;}switchTab('mapa');parkMapRender601();}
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
 if(parkLevel6!==k+3){parkLevel6=k+3;parkAct6=0;zoom630=1}
 parkMapRender601()
 }else{parkCloseMap601();selectMapLevel(k)}
}

function parkCloseMap601(){edit81=null;el5('towerParking601').replaceChildren();document.getElementById('towerOriginal601').hidden=false;document.getElementById('towerParking601').hidden=true;}
var zoom630=1
function scale630(step){zoom630=step?Math.min(3,Math.max(1,zoom630+step)):1;el5('parkCanvas630').style.width=zoom630*100+'%'}
var edit81=null
function key81(){return parkLevel6+'-'+parkAct6}
function areas81(){return state.areas81?.[key81()]||[]}
function pick81(i){
 const r=areas81()[i]
 if(isAdmin())start81(i)
 else alert(r.name+' · '+(r.pct==null?'Sin porcentaje':pct6(r.pct))+' · '+r.date)
}
function start81(i=-1){
 if(!isAdmin())return
 const r=areas81()[i]
 edit81={key:key81(),i,pct:r?.pct??0,active:r?.active??true,pts:r?r.pts.map(p=>p.slice()):[],name:r?.name||'',vertex:-1}
 parkMapRender601()
}
function check81(){
 if(edit81&&(edit81.key!==key81()||!isAdmin()))edit81=null
}
function tools81(){
 check81()
 const d=edit81,rows=areas81()
 if(d)return `<div class="edit81"><b>E${parkLevel6} · ${activities6(parkLevel6)[parkAct6]}</b>
 <div class="tools630"><label>Nombre del área<input maxlength="65" placeholder="Ej. Rampa junto a columna G" value="${e6(d.name)}" oninput="edit81.name=this.value"></label>
 <label>Avance del área (%)<input type="number" id="pct82" min="0" max="100" step="any" value="${d.pct}" oninput="edit81.pct=this.value"></label>
 <small>El porcentaje del área describe únicamente esta marca.</small>
 <label><input type="checkbox" ${d.active?'checked':''} onchange="edit81.active=this.checked"> En ejecución</label></div>
 <p>Tocá los puntos del contorno en orden. Para mover un punto, seleccionalo y tocá su nueva posición.</p>
 <div class="tools630">${btn6('Quitar último punto','edit81.pts.pop();edit81.vertex=-1;paint81()')}${btn6('Redibujar','edit81.pts=[];edit81.vertex=-1;paint81()')}<button class="btn btn-primary" onclick="save81()">Guardar área</button>${btn6('Cancelar','edit81=null;parkMapRender601()')}</div><small id="msg81"></small></div>`
 return `<div class="tools630">${isAdmin()?'<button class="btn btn-primary" onclick="start81()">＋ Marcar área trabajada</button>':''}<b>${rows.length} áreas · ${activities6(parkLevel6)[parkAct6]}</b></div>
 ${rows.map((r,i)=>`<div class="tools630">${btn6('A'+(i+1)+' · '+e6(r.name)+' · '+(r.pct==null?'Sin porcentaje':pct6(r.pct)),'pick81('+i+')')}<span>${r.active?'En ejecución · ':''}${e6(r.date)}</span>${isAdmin()?btn6('Modificar','start81('+i+')')+btn6('Eliminar','save81('+i+')'):''}</div>`).join('')}`
}
function paint81(){
 const svg=el5('marks81')
 if(!svg)return
 check81()
 const d=edit81
 svg.style.pointerEvents=d?'auto':'none'
 svg.style.cursor=d?'crosshair':'default'
 svg.innerHTML=areas81().map((r,i)=>{
 if(i===d?.i)return ''
 const v=r.pct,c=v===100?'#047857':r.active?'#155bd6':v?'#b45309':'#475569'
 return `<g style="pointer-events:${d?'none':'auto'}" onclick="pick81(${i})"><polygon points="${e6(r.pts.join(' '))}" fill="${c}" fill-opacity=".48" stroke="${c}" stroke-width="4"/><text x="${+r.pts[0][0]}" y="${+r.pts[0][1]}">A${i+1}${v==null?'':' · '+pct6(v)}</text></g>`
 }).join('')
 if(!d){svg.onclick=null;return}
 svg.innerHTML+=`<polygon points="${d.pts.join(' ')}" fill="#0f85ee" fill-opacity=".28" stroke="#065ccc" stroke-width="4"/>`+d.pts.map(([x,y],i)=>`<circle data-v="${i}" cx="${+x}" cy="${+y}" r="10" stroke="#fff" stroke-width="3" fill="${i===d.vertex?'#f97316':'#0755ad'}"/>`).join('')
 el5('msg81').textContent=d.vertex<0?d.pts.length+' puntos · Cambios sin guardar':'Elegí la nueva ubicación del punto.'
 svg.onclick=e=>{
 if(!isAdmin()||edit81!==d)return
 const b=svg.getBoundingClientRect(),p=[Math.round(1024*(e.clientX-b.left)/b.width),Math.round(768*(e.clientY-b.top)/b.height)]
 if(e.target.hasAttribute('data-v')){const i=+e.target.dataset.v;d.vertex=d.vertex===i?-1:i}
 else if(d.vertex>=0){d.pts[d.vertex]=p;d.vertex=-1}
 else d.pts.push(p)
 paint81()
 }
}
function save81(del){
 if(!isAdmin())return
 const rows=areas81().slice(),d=edit81
 if(del!=null){
 if(!confirm('¿Eliminar el dibujo? El avance de la especialidad se conserva.'))return
 rows.splice(del,1)
 }else{
 if(!d||d.key!==key81())return
 const p=d.pts
 if(p.length<3||Math.abs(p.reduce((s,[x,y],i)=>{const [a,b]=p[(i+1)%p.length];return s+x*b-y*a},0))<2)return alert('Marcá al menos tres puntos que encierren un área.')
 if(d.pct===''||!Number.isFinite(+d.pct)||+d.pct<0||+d.pct>100)return alert('Revisá el avance del área.')
 rows[d.i<0?rows.length:d.i]={...rows[d.i],pts:p,pct:+d.pct,active:+d.pct<100&&d.active,name:d.name.trim()||'Área trabajada',date:date4()}
 }
 const previous=calc82(parkLevel6,parkAct6)
 if(previous.inherited)(state.direct84??={})[key81()]=previous.pct
 ;(state.areas81??={})[key81()]=rows
 if(saveState()){edit81=null;refresh6();showToast('Plano actualizado')}
}
function parkMapRender601(){const scroll=el5('scroll630'),sx=scroll?.scrollLeft||0,sy=scroll?.scrollTop||0;el5("parking6root").replaceChildren();let n=parkLevel6,a=parkAct6,acts=activities6(n);document.getElementById('towerOriginal601').hidden=true;let root=document.getElementById('towerParking601');root.hidden=false;nav631();root.innerHTML=`<h2>E${n} · Estacionamiento · Avance general ${pct6(parkAvg6(n))}</h2><div class="layout84"><div><h3>Plano · ${acts[a]}</h3><div class="tools630">${btn6('Ampliar','scale630(.25)')}${btn6('Reducir','scale630(-.25)')}${btn6('Restablecer','scale630(0)')}<button class="btn btn-primary" onclick="el5('view-mapa').classList.toggle('large5')">Pantalla completa ↔</button><button class="btn btn-light" onclick="switchTab('parking6')">Ver desglose</button></div>${tools81()}<div id="scroll630"><div class="v6map" id="parkCanvas630" style="width:${zoom630*100}%"><img src="plano${n}.webp" alt="Plano arquitectónico estacionamiento ${n}"><svg id="marks81" viewBox="0 0 1024 768" preserveAspectRatio="none"></svg></div></div><p class="v6muted">Gris · Sin avance o sin porcentaje · Azul · En ejecución · Amarillo · Parcial · Verde · Completado</p></div>${panel84(n)}</div>`;updatePreview84();el5('scroll630').scrollLeft=sx;el5('scroll630').scrollTop=sy;paint81();}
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
const labels72=['Personal operativo LUX','SEMATS','ENG','JMSAR','Ingenieros','Dibujantes','Encargado LUX','Bodeguero']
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
const publicLabels73=['Personal operativo LUX',...labels72.slice(4)]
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
function staffRender6(){let rows=staffRows6(),priv=privateRead6().filter(r=>r.date===staffDate6),total=rows.reduce((s,r)=>s+r.count,0);document.getElementById('staff6root').innerHTML=`<h1>Personal de obra</h1><div class="v6form"><label>Fecha<input type="date" value="${e6(staffDate6)}" onchange="if(this.value)staffDate6=this.value;staffRender6()"></label>${history74()}</div>${isAdmin()?panel85():teamView72()+show73()}<h2>Distribución diaria por actividad</h2><div class="v6grid">${tile6('Personas distribuidas',total)}${tile6('Técnicos',rows.filter(r=>r.role==='Técnico').reduce((s,r)=>s+r.count,0))}${tile6('Auxiliares',rows.filter(r=>r.role==='Auxiliar').reduce((s,r)=>s+r.count,0))}</div>${panel71(rows)}${isAdmin()?`<h2>Distribución individual LUX · opcional</h2><p class="v6muted">Los nombres no se incluyen en el estado sincronizado. No es autenticación real; usá un dispositivo privado. No sobrescribás un día publicado desde otro dispositivo sin recuperar primero sus registros privados.</p><div class="v6form"><input type="hidden" id="personalFirm71" value="LUX"><label>Nombre<input id="staffName6" autocomplete="off"></label><label>Cargo<select id="staffRole6"><option>Técnico</option><option>Auxiliar</option></select></label><label>Ubicación<select id="staffLoc6" onchange="el5('staffAct6').selectedIndex=this.selectedIndex<3?2:this.selectedIndex===3?0:this.selectedIndex===4?1:9">${locations6.map(x=>`<option>${x}</option>`).join('')}</select></label><label>Actividad<select id="staffAct6">${[...new Set([...jobs71,...activities6(1),...activities6(2),'Canalizado en losa','Canalizado A/C','Divisiones externas','Divisiones internas','Otros trabajos'])].map(x=>`<option value="${x}" ${x===jobs71[2]?'selected':''}>${stage611(x)}</option>`).join('')}</select></label><label>Horas<input id="staffHours6" type="number" min="0" max="24" value="8"></label><label>Presente<input id="staffPresent6" type="checkbox" checked></label><button class="btn btn-primary" onclick="staffAdd6()">Guardar trabajador</button></div><div class="v6table"><table><tbody>${priv.map((r,i)=>`<tr><td>${e6(r.name)} · ${e6(firm71(r))}</td><td>${e6(r.role)}</td><td>${e6(r.location)}</td><td>${r.present?'Presente':'Ausente'}</td><td>${r.hours}</td><td>${btn6('Eliminar',`staffDelete6(${i})`)}</td></tr>`).join('')}</tbody></table></div>${btn6('Descargar respaldo privado','staffBackup6()')}<label>Restaurar respaldo privado <input type="file" accept=".json" onchange="staffRestore6(this)"></label>`:''}`;calc73();calc85();}
function staffCommit6(all){if(!isAdmin())return;let previous=localStorage.getItem(privateKey6);try{localStorage.setItem(privateKey6,JSON.stringify(all));let groups={};for(let r of all.filter(r=>r.date===staffDate6&&r.present)){let k=JSON.stringify([r.company,r.role,r.location,r.activity]);let g=groups[k]??={company:r.company,role:r.role,location:r.location,activity:r.activity,count:0,hours:0};g.count++;g.hours+=r.hours;}state.staff6??={};state.staff6[staffDate6]=staffRows6().filter(x=>x.crew).concat(Object.values(groups));if(!saveState())throw Error();refresh6();}catch{if(previous===null)localStorage.removeItem(privateKey6);else localStorage.setItem(privateKey6,previous);alert('No se guardó el registro.');}}
function staffAdd6(){if(!isAdmin())return;let all=privateRead6(),name=document.getElementById('staffName6').value.trim(),hours=+document.getElementById('staffHours6').value;if(!name||!staffDate6||hours<0||hours>24||!Number.isFinite(hours))return alert('Revisá nombre, fecha y horas.');if(staffRows6().some(x=>!x.crew)&&!all.some(r=>r.date===staffDate6))return alert('Restaurá primero el respaldo privado de este día.');let company=readFirm71('personalFirm71');if(!company)return alert('Indicá la empresa.');let r={date:staffDate6,name,company,role:document.getElementById('staffRole6').value,location:document.getElementById('staffLoc6').value,activity:document.getElementById('staffAct6').value,hours,present:document.getElementById('staffPresent6').checked};let i=all.findIndex(x=>x.date===r.date&&x.name.toLowerCase()===name.toLowerCase());if(i>=0){if(!confirm('Ya hay un registro para esta persona y fecha. ¿Reemplazarlo?'))return;all[i]=r;}else all.push(r);staffCommit6(all);}
function staffDelete6(i){if(!isAdmin()||!confirm('¿Eliminar registro individual?'))return;let all=privateRead6(),r=all.filter(r=>r.date===staffDate6)[i];staffCommit6(all.filter(x=>x!==r));}
function staffBackup6(){if(!isAdmin())return;let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(privateRead6())],{type:'application/json'}));a.download='PRIVADO-personal-alcala.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);}
async function staffRestore6(input){if(!isAdmin()||!input.files[0])return;try{let a=JSON.parse(await input.files[0].text());if(!Array.isArray(a)||!a.every(r=>typeof r.name==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(r.date)&&(!r.company||typeof r.company==='string')&&['Técnico','Auxiliar'].includes(r.role)&&locations6.includes(r.location)&&['Ducto eléctrico',...jobs71,...activities6(1),...activities6(2),'Canalizado en losa','Canalizado A/C','Divisiones externas','Divisiones internas','Otros trabajos'].includes(r.activity)&&Number.isFinite(r.hours)&&r.hours>=0&&r.hours<=24&&typeof r.present==='boolean'))throw Error();if(confirm('¿Reemplazar registros privados locales?')){localStorage.setItem(privateKey6,JSON.stringify(a));staffRender6();}}catch{alert('Respaldo inválido');}}
function smartRender6(){let items=[];for(let n=1;n<=3;n++)activities6(n).forEach((a,i)=>list82(n,i).forEach(r=>{if(r.active&&r.pct<100)items.push('E'+n+' · '+a+' · '+r.name+' · '+pct6(r.pct))}));let txt=`Estacionamientos: ${[1,2,3].map(n=>'0'+n+': '+pct6(parkAvg6(n))).join(' | ')}. Personal del ${staffDate6}: ${state.staff6?.[staffDate6]?staffRows6().reduce((s,r)=>s+r.count,0):'sin registro'}. Frentes activos: ${items.length}.`;document.getElementById('smart6root').innerHTML=`<h1>Alcalá Smart</h1><p class="v6muted">Indicadores de avance, distribución de personal y seguimiento de frentes de trabajo.</p><h2>Resumen automático</h2><p>${e6(txt)}</p><h2>Frentes activos de estacionamientos</h2>${items.map(x=>`<p>${e6(x)}</p>`).join('')||'<p>Sin frentes activos registrados.</p>'}<button class="btn btn-primary" onclick="navigator.clipboard.writeText(document.getElementById('smartText6').value)">Copiar resumen</button><textarea id="smartText6" readonly style="width:100%;min-height:100px">${e6(txt+'\n'+items.join('\n'))}</textarea>`;}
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
 <label>Área trabajada<input name="sector" maxlength="65" placeholder="Referencia en plano"></label>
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
const specs62=['Iluminación normal','Tomacorrientes','Telefonía','Aire acondicionado','Divisiones externas en apartamentos','Divisiones internas en apartamentos','Iluminación de emergencia','Ducto eléctrico / áreas comunes en E2','Busway']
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
 for(let n=1;n<=3;n++)activities6(n).forEach((_,a)=>{
 const v=calc82(n,a).pct
 add('E'+n,2,[0,6,1,3,n===1?2:8,7][a],1,v,v===100)
 })
 const weights=new Map()
 const group=r=>r.area===areas62[2]?r.level:r.area
 for(const r of out)weights.set(group(r),(weights.get(group(r))||0)+r.w)
 const target=new Map([[areas62[0],60],[areas62[1],20],['E1',6],['E2',9],['E3',5]])
 for(const r of out)r.w=r.w*target.get(group(r))/weights.get(group(r))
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
 root.innerHTML=`<div class="head62"><div><small>SUPERVISIÓN ELÉCTRICA · TORRE DE 24 NIVELES</small><h2>Canalizado de la torre por selección</h2></div><select aria-label="Criterio de avance" onchange="closes62=this.selectedIndex===1;draw62()"><option>Con avances parciales</option><option ${closes62?'selected':''}>Solo cierres</option></select></div>
 <div class="pies62" aria-live="polite">${donut('Torre completa',total.v,'#124c83','Todas las áreas · referencia fija')}${donut('Selección actual',m.v,'#007b70',m.v===null?'':show62(100-m.v)+' pendiente')}</div>
 ${[1,2,3].some(count82)?"":"<p><b>Estacionamientos sin registros.</b> Sus 15 actividades están incluidas con cero avance acreditado.</p>"}<p>El primer clic aísla una opción. Los siguientes agregan o quitan opciones. N = nivel residencial · E = estacionamiento.</p>
 ${[floors62,areas62,specs62].map(chips).join('')}
 <div class="head62"><button onclick="pick62.forEach((s,i)=>[floors62,areas62,specs62][i].forEach(x=>s.add(x)));closes62=false;draw62()">Restablecer filtros</button><button onclick="export62()" ${m.v===null?'disabled':''}>Descargar selección CSV</button></div>
 ${m.v===null?'<p>La combinación no tiene actividades aplicables. Revisá los filtros.</p>':`<h3>Distribución del avance seleccionado</h3><div class="areas62">${areas62.map((x,i)=>donut(x,measure62(rows.filter(r=>r.area===x),closes62).v,['#124c83','#007b70','#7549ad'][i],'Avance del área')).join('')}</div>
 <div class="columns62"><div><h3>Por especialidad</h3>${breakdown(specs62,'spec')}</div><div><h3>Por ubicación</h3>${breakdown(floors62,'level')}</div></div>`}
 <details ${opened?'open':''}><summary>Base de cálculo y limitaciones</summary><p>El avance se calcula mediante un promedio ponderado de los porcentajes seleccionados. Apartamentos 60 %, pasillos 20 % y estacionamientos 20 %. Dentro de estacionamientos, E1 pesa 30 %, E2 pesa 45 % y E3 pesa 25 %. Sus aportes máximos a la torre son 6, 9 y 5 puntos porcentuales. Cada actividad de un mismo estacionamiento pesa igual. El avance de cada especialidad se registra directamente. Los dibujos no afectan el cálculo.</p><p>Los filtros recalculan el denominador. Telefonía incluye la bandeja de E1. En solo cierres se exige el cierre de la etapa de losa, aunque un componente ya esté terminado. Sin registro se acredita cero. El indicador no mide costo ni aceptación técnica.</p></details>
 <p>Selección · ${m.base.toFixed(2)} % del peso de la torre · ${m.missing} componentes en ejecución sin porcentaje. Los valores faltantes aportan cero.</p>`
}
function export62(){
 const rows=filter62(records62()),csv=[['Ubicación','Área','Especialidad','Peso en la torre (%)','Avance (%)','Criterio'],...rows.slice().sort((a,b)=>floors62.indexOf(a.level)-floors62.indexOf(b.level)).map(r=>[r.level,r.area,r.spec,r.w,closes62?(r.done?100:0):r.p??'Sin dato',closes62?'Cierres':'Parcial']),['Total','','',measure62(rows).base,measure62(rows,closes62).v]]
 download5(new Blob(['\ufeff'+csv.map(row=>row.join(';')).join('\r\n')],{type:'text/csv;charset=utf-8'}),'Alcala_canalizado.csv')
}
refresh6();

function fullTower63(){
 const root=el5('full63'),all=records62(),total=measure62(all),closed=measure62(all,true)
 const parking=[1,2,3].map(n=>({n,filled:count82(n),slots:activities6(n).length}))
 const missing=parking.reduce((s,x)=>s+x.slots-x.filled,0)
 const pieces=areas62.map((name,i)=>{
 const g=measure62(all.filter(x=>x.area===name))
 return `<div class="chunk63"><div class="split63"><b>${name}</b><span class="value63">${show62(g.v)}</span></div><progress value="${g.v||0}" max="100"></progress><div class="split63"><small>${['Cuatro etapas ponderadas por apartamento','Canalizado en pasillos central, norte y sur','Especialidades por estacionamiento'][i]} · Peso ${show62(100*g.base/total.base)}</small><strong>Aporte al total · ${((g.v||0)*g.base/total.base).toFixed(2)} pp</strong></div></div>`
 }).join('')
 root.innerHTML=`<header><div class="wheel" style="--done:${total.v}%"><b>${show62(total.v)}</b></div><div><small>PORTAL ALCALÁ  /  SUPERVISIÓN ELÉCTRICA</small><h1>Avance total de canalizado</h1><p>24 niveles · 21 de apartamentos y 3 de estacionamientos · Incluye avance parcial registrado.</p><p><b>${show62(100-total.v)} pendiente de acreditar</b> · ${show62(closed.v)} acreditado por cierres</p></div></header>
 <section class="panel"><h2>¿Cuánto aporta cada área?</h2><p class="v6muted">Peso de cada área y aporte al avance general</p>${pieces}<div class="split63"><strong>Total de la torre</strong><b class="value63">${show62(total.v)}</b></div><small>Los aportes en puntos porcentuales (pp) suman el total antes de redondear.</small></section>
 <section class="panel"><h2>Estacionamientos incluidos</h2><div class="v6grid">${parking.map(x=>tile6('E'+x.n,show62(parkAvg6(x.n)),bar6(parkAvg6(x.n))+'<small>'+x.filled+' de '+x.slots+' especialidades registradas</small>')).join('')}</div>
 <p class="scope611">${missing} registros de estacionamientos sin cargar · ${total.missing} componentes en ejecución sin porcentaje. Los faltantes permanecen en la base y aportan cero.</p>
 <details><summary>Cómo se calcula el avance total</summary><p>Apartamentos 60 %, pasillos 20 % y estacionamientos 20 %. Dentro de estacionamientos, E1 pesa 30 %, E2 pesa 45 % y E3 pesa 25 %. Sus aportes máximos a la torre son 6, 9 y 5 puntos porcentuales. Cada actividad de un mismo estacionamiento pesa igual. El avance de cada especialidad se registra directamente. Los dibujos no afectan el cálculo. En apartamentos se conservan las ponderaciones por etapa. La losa se reparte entre iluminación, tomacorrientes y telefonía. El resultado mide el alcance de canalizado registrado. Las pruebas, la aprobación técnica y el avance contractual se evalúan por separado.</p></details>
 <div class="split63"><button class="btn btn-primary" onclick="el5('panel62').scrollIntoView({block:'start'})">Analizar por nivel o especialidad</button></div></section>`
}

function summary623(){
 const root=el5('summary6');if(!root)return
 const day=date4(),pass=state.attendance73?.[day],rows=pass?[{count:sum73(pass.base)-sum73(pass.abs)}]:state.staff6?.[day],all=records62(),v=measure62(all).v
 const slots=[1,2,3].some(count82)
 const targets=['detalle','pasillos','parking6']
 const info=['Losa, A/C y divisiones externas e internas','Sector norte, pasillo central y sector sur',slots?'Estacionamientos 01, 02 y 03':'Sin registros · Se incluye como 0 % en el total']
 const cards=areas62.map((name,i)=>{
 const pct=measure62(all.filter(r=>r.area===name)).v
 return `<button class="area624" onclick="switchTab('${targets[i]}')">${name}<strong>${show62(pct)}</strong><progress aria-label="Avance de ${name}" max="100" value="${pct||0}"></progress><small>${info[i]}</small></button>`
 }).join('')
 root.innerHTML=`${cards}<button class="total624" onclick="switchTab('total63')">Avance general del canalizado eléctrico de la torre<strong>${show62(v)}</strong><progress aria-label="Avance general" max="100" value="${v||0}"></progress><small>Avance consolidado de apartamentos, pasillos y estacionamientos, incluidos los trabajos en ejecución.</small></button><button onclick="staffDate6=date4();switchTab('staff6')">Personal presente hoy<strong>${rows?rows.reduce((sum,r)=>sum+r.count,0):'—'}</strong><small>${fmt4(day)} · ${pass?'Pase de lista':rows?'Según distribución':'Sin registro de asistencia'}</small></button>`
}

function key85(){return 'lux85:'+location.pathname.replace(/index\.html$/,'')}
function db85(){return JSON.parse(localStorage.getItem(key85())||'{"names":[],"days":{}}')}
function panel85(){
 const db=db85(),day=staffDate6,current=db.days[day],dates=Object.keys(db.days).sort().reverse(),prev=db.days[dates.find(d=>d<day)]
 const intro='<p>Lista privada en este navegador. Solo los totales pasan al resumen compartido. Guardá un respaldo antes de cambiar de dispositivo.</p><label>Importar lista o respaldo privado <input type="file" accept=".json" onchange="import85(this)"></label>'
 if(!db.names.length)return '<section class="panel"><h2>Lista de asistencia LUX</h2>'+intro+'</section>'+teamView72()+show73()
 const sub=current?.sub|| (team72().raw?.slice(1,4)||['','','']).map(n=>[n,n===0?0:''])
 const history=dates.flatMap(d=>db.days[d].rows.filter(r=>r.s==='T').map(r=>'<tr><td>'+fmt4(d)+'</td><td>'+e6(r.n)+'</td><td>'+e6(r.p)+'</td></tr>'))
 return `<style>
 #lux85{margin:16px 0}#lux85 summary{cursor:pointer;font-weight:700;padding:12px 0}
 #lux85 .bar85{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:12px 0}
 #lux85 .person85{display:grid;grid-template-columns:minmax(160px,1fr) 145px minmax(200px,370px);gap:8px;align-items:center;border-bottom:1px solid #93a9bb50;padding:10px 0;font-size:13px}
 #lux85 .person85[hidden],#lux85 [hidden]{display:none!important}
 #lux85 .opts85{display:flex;gap:4px;flex-wrap:wrap}
 #lux85 button[data-s]{border:1px solid #b6c6d6;background:#f5f8fc;color:#274364;border-radius:9px;min-height:40px;padding:6px 10px;font-weight:600;cursor:pointer}
 #lux85 button[aria-pressed=true]{background:#087763;color:white}
 #lux85 button[data-s=A][aria-pressed=true]{background:#ae3434}
 #lux85 button[data-s=T][aria-pressed=true]{background:#225ccc}
 #lux85 button[data-s=F][aria-pressed=true]{background:#475569}
 #lux85 .dest85,#lux85 .extra86{grid-column:1/-1}
 #lux85 .extra86 summary{padding:3px;color:#3482c9}
 #lux85 .extra86 input[type=checkbox],#lux85 #pay86 input[type=checkbox]{width:auto}
 #lux85 .opts85{max-width:370px}
 #lux85 button[data-s=L][aria-pressed=true]{background:#995608}
 #pay86{padding:14px;border-radius:14px;border:1px solid #739bbb66;margin-bottom:20px}
 #pay86>summary{font-size:18px}
 #pay86 label{display:block;margin:5px 0;font-size:13px}
 #pay86 .list86{max-height:280px;overflow:auto}
 #pay86 .list86 label{padding:6px;border-bottom:1px solid #93a9bb40}
 #pay86 output{display:block;font-weight:bold;padding:12px 0}
 #lux85 .grid86{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:10px}
 #lux85 .extra86 label{display:block}
 
 #stats85{background:#102e51;color:white;border-radius:12px;padding:14px;font-weight:700;line-height:1.8}
 #lux85 .sub85{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;align-items:center;margin:8px 0}
 #lux85 input,#lux85 select{min-width:0;max-width:100%;width:100%}
 @media(max-width:1050px){#lux85 .person85{grid-template-columns:1fr}#lux85 button[data-s]{flex:1;padding:5px;font-size:12px}}
 </style><section id="lux85">${form86(db,day)}<h2 id="day74">Asistencia LUX · ${fmt4(day)}</h2>
 <details><summary>Administrar lista y respaldos · ${db.names.length} nombres</summary>${intro}
 <div class="bar85"><button class="btn btn-light" onclick="backup85()">Descargar respaldo de asistencia</button><button class="btn btn-light" onclick="add85()">Agregar persona</button></div></details>
 <details><summary>Historial de traslados · ${history.length} registros diarios</summary><div class="v6table"><table><tr><th>Fecha</th><th>Nombre</th><th>Proyecto</th></tr>${history.join('')}</table></div></details>
 <p>${current?'Asistencia guardada':read73(day)?'Ya existe un pase consolidado. Revisá antes de reemplazarlo.':'Pendiente de guardar'} · Revisá los cargos antes del primer pase. Los resúmenes generales cuentan como ausentes a quienes no están en obra. La planilla separa permisos, incapacidades, vacaciones y asuetos. Los traslados y las bajas quedan fuera del cálculo de asistencia. Marcá Presente al regresar.</p>
 <div id="stats85" aria-live="polite"></div>
 <div class="bar85"><button class="btn btn-light" onclick="all85()">Marcar pendientes visibles como presentes</button><button class="btn btn-light" onclick="excel85()">Excel privado semanal</button></div>
 <div class="bar85"><input type="search" placeholder="Buscar por nombre" oninput="filter85()" id="find85"><select id="filter85" onchange="filter85()"><option value="*">Toda la lista</option><option value="">Pendientes</option><option value="P">Presentes</option><option value="A">Ausentes</option><option value="L">Permisos</option><option value="I">Incapacidades</option><option value="V">Vacaciones</option><option value="H">Asuetos</option><option value="T">Otro proyecto</option><option value="F">Fuera de plantilla</option></select></div>
 <form id="pass85" onsubmit="event.preventDefault();save85()" oninput="this.dataset.dirty=1;calc85()">
 ${(current?current.rows.map(r=>r.n):db.names).map((n,i)=>{
 const last=prev?.rows.find(r=>r.n===n),r=current?.rows[i]||last,s=current?r.s:['T','F'].includes(r?.s)?r.s:''
 return `<div class="person85" data-status="${s}"><b>${e6(n)}</b><select aria-label="Cargo de ${e6(n)}">${[0,4,5,6,7].map(k=>`<option value="${k}" ${k===r?.k?'selected':''}>${k===0?'Operativo LUX':labels72[k]}</option>`).join('')}</select>
 <div class="opts85">${Object.entries({P:'Presente',A:'Ausente',L:'Permiso',I:'Incapacidad',V:'Vacaciones',H:'Asueto',T:'Otro proyecto',F:'Baja'}).map(([k,t])=>`<button type="button" data-s="${k}" aria-pressed="${s===k}" onclick="mark85(this)">${t}</button>`).join('')}</div>
 <input class="dest85" placeholder="Proyecto destino (opcional)" maxlength="100" value="${e6(s==='T'?r.p:'')}" ${s==='T'?'':'hidden'}>${extra86(current?.rows[i],s)}</div>`
 }).join('')}
 <h3>Subcontratos</h3><div class="sub85"><b>Empresa</b><b>Asignados</b><b>Presentes</b>
 ${sub.map((pair,i)=>'<b>'+labels72[i+1]+'</b>'+pair.map((v,j)=>`<input aria-label="${labels72[i+1]} ${j?'presentes':'asignados'}" type="number" required min="0" max="9999" inputmode="numeric" value="${v}">`).join('')).join('')}</div>
 <p id="sum85"></p><button class="btn btn-primary">${current?'Actualizar':'Guardar'} asistencia y resumen</button></form></section>
 <details><summary>Resumen de dotación guardado</summary>${teamView72().split('<details')[0].split('<h2 id="day74"')[0]}</details>`
}
function people85(){return [...document.querySelectorAll('#lux85 .person85')]}
function filter85(){for(const x of people85())x.hidden=!x.querySelector('b').textContent.toLowerCase().includes(el5('find85').value.toLowerCase())||!['*',x.dataset.status].includes(el5('filter85').value)}
function set85(x,s){
 x.dataset.status=s
 x.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.s===s))
 x.querySelector('input').hidden=s!=='T'
 x.querySelector('.proof86').hidden=s!=='L'
 if(s==='L')x.querySelector('details').open=true
}
function mark85(b){el5("pass85").dataset.dirty=1;let x=b.closest('.person85');set85(x,x.dataset.status===b.dataset.s?'':b.dataset.s);calc85();if(x.dataset.status==='T')x.querySelector('input').focus();else filter85()}
function all85(){el5("pass85").dataset.dirty=1;people85().filter(x=>!x.dataset.status&&!x.hidden).forEach(x=>set85(x,'P'));calc85();filter85()}
function calc85(){
 if(!el5('pass85'))return
 const rows=people85().map(x=>({...capture86(x),n:x.querySelector('b').textContent,k:+x.querySelector('select').value,s:x.dataset.status,p:x.dataset.status==='T'?x.querySelector('input').value.trim():''}))
 const count=s=>rows.filter(r=>r.s===s).length
 const base=Array(8).fill(0),abs=base.slice()
 for(const r of rows)if(['P','A','L','I','V','H'].includes(r.s)){base[r.k]++;if(r.s!=='P')abs[r.k]++}
 const a=[...document.querySelectorAll('#pass85 .sub85 input')]
 const sub=[0,2,4].map((i,j)=>{a[i+1].max=a[i].value||9999;const n=+a[i].value,p=+a[i+1].value;base[j+1]=n;abs[j+1]=n-p;return [n,p]})
 el5('stats85').textContent=`LUX · ${rows.length} en lista · ${rows.length-count('T')-count('F')-count('')} asignados a Alcalá · ${count('P')} presentes · ${count('A')} faltas · ${count('L')} permisos · ${count('I')+count('V')+count('H')} incapacidades, vacaciones o asuetos · ${count('T')} en otro proyecto · ${count('F')} bajas · ${count('')} pendientes`
 el5('sum85').textContent=count('')?'Falta revisar a '+count('')+' personas.':a.every(x=>x.validity.valid)?'Total en obra · '+(sum73(base)-sum73(abs))+' de '+sum73(base)+' asignados, incluidos subcontratos.':'Revisá las cantidades de subcontratos. Indicá 0 si no hay personal.'
 return {rows,sub,base,abs}
}
function save85(){
 if(!isAdmin())return
 const day=staffDate6,db=db85(),{rows,sub,base,abs}=calc85()
 if(rows.some(r=>!r.s))return alert('Completá los pendientes de LUX.')
 if(!el5('pass85').reportValidity())return
 if(read73(day)&&!confirm('¿Reemplazar el pase y la dotación del '+fmt4(day)+'?'))return
 const id=crypto.randomUUID()
 db.days[day]={rows,sub,id}
 const changes={[key85()]:db,['attendance73-'+day]:{base,abs,id},['privateTeam72-'+day]:base}
 const old=Object.keys(changes).map(k=>[k,localStorage.getItem(k)])
 try{
 for(const [k,v] of Object.entries(changes))localStorage.setItem(k,JSON.stringify(v))
 ;(state.team72??={})[day]=group72(base)
 ;(state.attendance73??={})[day]={id,base:group72(base),abs:group72(abs)}
 if(!saveState())throw Error()
 }catch{for(const [k,v] of old)v===null?localStorage.removeItem(k):localStorage.setItem(k,v);return alert('No se guardaron los cambios.')}
 refresh6();showToast('Asistencia y dotación guardadas')
}
function backup85(){
 if(!isAdmin())return
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(db85())],{type:'application/json'}));a.download='PRIVADO_LUX_'+staffDate6+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
async function import85(input){
 if(!isAdmin()||!input.files[0])return
 try{
 const b=JSON.parse(await input.files[0].text()),old=db85()
 if(b.lux85!==true||!Array.isArray(b.names)||!b.names.length||!b.names.every(n=>typeof n==='string'&&n.trim()&&n.length<=140)||new Set(b.names).size!==b.names.length||!b.days||Array.isArray(b.days)||typeof b.days!=='object')throw Error()
 for(const [d,v] of Object.entries(b.days)){
 if(!/^\d{4}-\d\d-\d\d$/.test(d)||!Array.isArray(v.rows)||!v.rows.length||!v.rows.every(r=>b.names.includes(r.n)&&[0,4,5,6,7].includes(r.k)&&['P','A','T','F','L','I','V','H'].includes(r.s)&&typeof r.p==='string')||!Array.isArray(v.sub)||v.sub.length!==3||!v.sub.every(a=>Array.isArray(a)&&a.length===2&&a.every(n=>Number.isInteger(n)&&n>=0&&n<=9999)&&a[1]<=a[0]))throw Error()
 }
 if(old.names.length&&!confirm('Se conservarán las personas y fechas locales. Las fechas coincidentes se actualizarán con el respaldo. ¿Continuar?'))return
 if(b.field86&&!Array.isArray(b.field86))throw Error();if(!b.field86&&old.field86)b.field86=old.field86;b.names=[...new Set([...old.names,...b.names])];b.days={...old.days,...b.days}
 localStorage.setItem(key85(),JSON.stringify(b));staffRender6()
 }catch{alert('No se pudo cargar la lista privada. Revisá el archivo y el espacio disponible.')}
}
function add85(){
 if(!isAdmin())return
 const n=prompt('Nombre completo')?.trim().toUpperCase(),db=db85()
 if(!n)return
 if(db.names.includes(n)||n.length>140)return alert('Nombre repetido o demasiado largo.')
 db.names.push(n);localStorage.setItem(key85(),JSON.stringify(db))
 const group=el5('pass85'),row=people85()[0].cloneNode(true)
 row.querySelector('b').textContent=n
 row.querySelector('select').value='0'
 row.querySelector('select').setAttribute('aria-label','Cargo de '+n)
 row.querySelector('input').value='';row.querySelectorAll('details input').forEach(a=>{a.value='';a.checked=false});row.querySelector('details').open=false
 set85(row,'');group.insertBefore(row,group.querySelector('h3'))
 el5('find85').value='';el5('filter85').value='*';filter85();calc85();row.scrollIntoView({block:'center'})
}
function excel85(){
 if(!isAdmin())return
 const b=db85(),start=monday7(staffDate6),lines=[['Fecha','Nombre','Cargo','Estado','Destino']],sub=[['Fecha','Empresa','Asignados','Presentes','Ausentes']]
 for(let i=0;i<7;i++){
 const d=shift7(start,i),v=b.days[d];if(!v)continue
 for(const r of v.rows)lines.push([d,r.n,labels72[r.k],{P:'Presente',A:'Ausente',L:'Permiso',I:'Incapacidad',V:'Vacaciones',H:'Asueto',T:'Otro proyecto',F:'Baja'}[r.s],r.p])
 v.sub.forEach(([n,p],j)=>sub.push([d,labels72[j+1],n,p,n-p]))
 }
 if(lines.length===1)return alert('Sin registros nominales esta semana.')
 book71([{name:'LUX',lines},{name:'Subcontratos',lines:sub}],'PRIVADO_LUX_'+start)
}
function extra86(r={},s){
 return `<details class="extra86"><summary>Observaciones y adicionales${r.note||r.he||r.vi||r.alt?' •':''}</summary>
 <div class="proof86" ${s==='L'?'':'hidden'}><label><input type="checkbox" class="paper86" ${r.paper?'checked':''}> Permiso físico anexado</label>Oficina revisará si corresponde pago.</div>
 <input class="note86" maxlength="220" placeholder="Observación para oficina" value="${e6(r.note)}">
 <div class="grid86">${[['he','Horas extras'],['vi','Viáticos'],['alt','Trabajo en altura']].map(([k,t])=>`<label>${t}<input type="number" step="0.01" min="0" max="${k==='he'?24:99999}" class="${k}86" value="${e6(r[k]||'')}"></label>`).join('')}</div></details>`
}
function capture86(x){
 const val=k=>x.querySelector('.'+k+'86').value
 return {note:val('note').trim(),paper:x.dataset.status==='L'&&x.querySelector('.paper86').checked,he:+val('he')||0,vi:+val('vi')||0,alt:+val('alt')||0}
}
function form86(db,d){
 const q=+d.slice(-2)>15,chosen=Array.isArray(db.field86)?db.field86:db.names
 return `<details id="pay86" ontoggle="if(this.open)review86()" onchange="review86()"><summary>Planilla quincenal · Personal de campo</summary>
 <p>Solo se incluyen trabajadores LUX seleccionados con al menos un día presente en la quincena. Se usan los pases guardados en este navegador. PR se aplica solo si la última marca disponible al corte es trabajo o asueto. Los pases reales sustituyen la proyección. Verificá el grupo de campo y los permisos antes de enviar a oficina.</p>
 <div class="grid86"><label>Mes<input id="m86" type="month" value="${d.slice(0,7)}"></label>
 <label>Quincena<select id="q86" onchange="el5('c86').value=this.value==='1'?10:25"><option value="1">Primera · 1 al 15</option><option value="2" ${q?'selected':''}>Segunda · 16 al cierre</option></select></label>
 <label>Día de corte<input type="number" id="c86" min="1" max="31" value="${q?25:10}"></label>
 <label>Cierre de segunda<select id="end86"><option value="30">30 o fin de febrero</option><option value="31">Último día del mes</option></select></label></div>
 <label><input type="checkbox" id="adv86" checked> Proyectar los días sin registro posteriores al corte para personal activo</label>
 <details><summary>Elegir trabajadores de campo</summary>
 <button class="btn btn-light" onclick="pick86(true)">Todos</button> <button class="btn btn-light" onclick="pick86(false)">Ninguno</button>
 <div class="list86">${db.names.map((n,i)=>`<label><input type="checkbox" value="${i}" ${chosen.includes(n)?'checked':''}> ${e6(n)}</label>`).join('')}</div>
 <button class="btn btn-light" onclick="remember86()">Guardar selección</button></details>
 <output id="review86"></output><button class="btn btn-primary" onclick="export86()">Descargar planilla Excel</button>
 <p>El anticipo es una estimación. La hoja de ajuste muestra las incidencias del período anterior sin descontarlas automáticamente.</p></details>`
}
function pick86(v){document.querySelectorAll('.list86 input').forEach(x=>x.checked=v);review86()}
function selected86(db){return [...document.querySelectorAll('.list86 input:checked')].map(x=>db.names[+x.value]).filter(Boolean)}
function remember86(){
 if(!isAdmin())return
 const db=db85();db.field86=selected86(db)
 if(!db.field86.length)return alert('Seleccioná al menos una persona.')
 localStorage.setItem(key85(),JSON.stringify(db));showToast('Selección guardada')
}
function period86(m,q,c,end,adv){
 if(!/^\d{4}-\d\d$/.test(m))throw Error('Elegí un mes.')
 const last=new Date(Date.UTC(+m.slice(0,4),+m.slice(5),0)).getUTCDate()
 const day=n=>m+'-'+String(n).padStart(2,'0'),a=q===1?1:16,b=q===1?15:Math.min(last,end)
 if(!Number.isInteger(c)||c<a||c>b)throw Error('El corte debe estar entre el '+a+' y el '+b+'.')
 const start=day(a),finish=day(b),adj=q===1?shift7(start,-1).slice(0,8)+'25':day(10)
 const span=(x,y)=>{let out=[];for(let d=x;d<=y;d=shift7(d,1))out.push(d);return out}
 return {m,q,cut:day(c),start,finish,dates:span(start,finish),prev:span(adj,shift7(start,-1)),adv}
}
function model86(db,names,t){
 names=[...new Set(names)].filter(n=>db.names.includes(n));if(!names.length)throw Error('Elegí los trabajadores de campo LUX.')
 const codes={P:'T',H:'A',A:'F',L:'P',I:'I',V:'V',T:'TR',F:'B'}
 const staff=names.map(n=>{
 let active=false
 const records=dates=>dates.map(d=>{
 const r=db.days[d]?.rows.find(x=>x.n===n)
 if(!r&&d<=t.cut)active=false; if(r)active=['P','H'].includes(r.s)
 return {d,r,code:r?codes[r.s]:d>t.cut?(t.adv&&active?'PR':'–'):'?'}
 })
 const days=records(t.dates),prev=records(t.prev)
 return {n,days,prev}
 }).filter(person=>person.days.some(day=>day.r?.s==='P'))
 if(!staff.length)throw Error('Sin personal LUX de campo con presencia registrada en esta quincena.')
 const all=staff.flatMap(x=>x.days),count=s=>all.filter(x=>x.code===s).length
 const summary=`${staff.length} personas LUX · ${count('T')+count('A')} jornadas T/A · ${count('PR')} proyectadas · ${count('?')} sin registro hasta el corte · ${count('P')} permisos (${all.filter(x=>x.code==='P'&&!x.r.paper).length} sin físico)`
 return {staff,t,summary}
}
function review86(){
 if(!isAdmin()||!el5('review86'))return
 try{
 const db=db85(),v=id=>el5(id+'86').value,model=model86(db,selected86(db),period86(v('m'),+v('q'),+v('c'),+v('end'),el5('adv86').checked))
 el5('review86').textContent=model.summary;return model
 }catch(e){el5('review86').textContent=e.message}
}
async function export86(){
 if(!isAdmin())return
 if(el5('pass85').dataset.dirty)return alert('Guardá la asistencia del día antes de exportar.')
 const model=review86();if(!model)return
 if(model.staff.some(x=>x.days.some(y=>y.code==='?'))&&!confirm('Hay jornadas sin registro hasta el corte. ¿Descargar como borrador para revisión?'))return
 remember86()
 try{download5(await workbook86(model),'PRIVADO_Planilla_PA_'+model.t.m+'_Q'+model.t.q+'.xlsx')}catch(e){console.error(e);alert('No se pudo generar el Excel.')}
}
async function workbook86({staff,t,summary}){
 const zip=new SheetZip(),ns='http://schemas.openxmlformats.org/',main=ns+'spreadsheetml/2006/main',rel=ns+'officeDocument/2006/relationships',pack=ns+'package/2006/relationships'
 const put=(file,x)=>zip.file(file,'<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'+x)
 const esc=x=>e6(x).replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g,'')
 const colors=['FFFFFF','102D4E','106A70','EBF2F9','DDF4E9','FFF0C8','FCE2DD','DFEAFF','F1F4F7','D9ECEC']
 const fonts=[['193752',10,0],['FFFFFF',15,1],['FFFFFF',10,1],['0B6463',10,1],['925000',10,1],['9D362B',10,1],['194F99',10,1],['415D74',9,0]]
 const styles=[[0,0,0],[1,1,0],[2,2,1],[0,3,0],[3,4,1],[4,5,1],[5,6,1],[6,7,1],[7,8,1],[3,9,1],[0,0,1],[7,3,0],[2,1,1],[0,8,0]]
 put('xl/styles.xml',`<styleSheet xmlns="${main}"><fonts count="${fonts.length}">${fonts.map(([c,h,b])=>`<font>${b?'<b/>':''}<sz val="${h}"/><color rgb="FF${c}"/><name val="Calibri"/></font>`).join('')}</fonts><fills count="${colors.length+2}"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>${colors.map(c=>`<fill><patternFill patternType="solid"><fgColor rgb="FF${c}"/><bgColor indexed="64"/></patternFill></fill>`).join('')}</fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="${styles.length}">${styles.map(([f,b,c])=>`<xf numFmtId="0" fontId="${f}" fillId="${b+2}" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1"><alignment horizontal="${c?'center':'left'}" vertical="center" wrapText="1"/></xf>`).join('')}</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`)
 const tabs=[],col=n=>n>26?col(Math.floor((n-1)/26))+String.fromCharCode(65+(n-1)%26):String.fromCharCode(64+n)
 const C=(v,s=10,f='')=>({v,s,f}),date=d=>d.split('-').reverse().join('/'),title=`Portal Alcalá   /   LUX Ingenieros     •     ${date(t.start)} – ${date(t.finish)}     •     Corte ${date(t.cut)}     •     ${t.q}ª quincena`
 function sheet(name,widths,heading,info,headers,data,notes=[],freeze=2){
 const last=col(widths.length),rows=[],merges=[]
 function row(items,h=23){
 const i=rows.length+1
 rows.push(`<row r="${i}" ht="${h}" customHeight="1">${items.map(({v,s,f},j)=>`<c r="${col(j+1)}${i}" s="${s}"${typeof v==='number'?`>${f?'<f>'+esc(f)+'</f>':''}<v>${v}</v>`:` t="inlineStr"><is><t>${esc(v)}</t></is>`}</c>`).join('')}</row>`)
 }
 function band(txt,s,h){row([C(txt,s)],h);merges.push('A'+rows.length+':'+last+rows.length)}
 band(heading,1,32);band(title,3,25);band(info,11,32)
 row(headers.map(x=>C(x,2)),36)
 data.forEach(a=>row(a,name==='Incidencias'?Math.max(42,18*Math.ceil((a[5]?.v?.length||0)/48)):30))
 notes.forEach((x,i)=>band(x,i===notes.length-1?3:11,29))
 const id=tabs.push({name,last,len:rows.length})
 put('xl/worksheets/sheet'+id+'.xml',`<worksheet xmlns="${main}"><sheetPr><pageSetUpPr fitToPage="1"/></sheetPr><dimension ref="A1:${last}${rows.length}"/><sheetViews><sheetView workbookViewId="0" showGridLines="0" zoomScale="85"><pane xSplit="${freeze}" ySplit="4" topLeftCell="${col(freeze+1)}5" activePane="bottomRight" state="frozen"/></sheetView></sheetViews><sheetFormatPr defaultRowHeight="18"/><cols>${widths.map((w,i)=>`<col min="${i+1}" max="${i+1}" width="${w}" customWidth="1"/>`).join('')}</cols><sheetData>${rows.join('')}</sheetData>${data.length?`<autoFilter ref="A4:${last}${data.length+(name==='Planilla'?3:4)}"/>`:''}<mergeCells count="${merges.length}">${merges.map(m=>'<mergeCell ref="'+m+'"/>').join('')}</mergeCells><printOptions horizontalCentered="1"/><pageMargins left="0.22" right="0.22" top="0.35" bottom="0.5" header="0.15" footer="0.2"/><pageSetup paperSize="5" orientation="landscape" fitToWidth="1" fitToHeight="0"/><headerFooter><oddFooter>&amp;LPrivado · Personal de campo&amp;RPágina &amp;P de &amp;N</oddFooter></headerFooter></worksheet>`)
 }
 const day=d=>['Do','Lu','Ma','Mi','Ju','Vi','Sá'][new Date(d).getUTCDay()]+String.fromCharCode(10)+d.slice(-2)
 const mark=x=>C(x.code,({T:4,A:4,F:6,P:7,I:7,V:7,TR:8,B:8,PR:5,'?':6})[x.code]||8)
 const legend='T trabajado  ·  A asueto  ·  F falta  ·  P permiso  ·  I incapacidad  ·  V vacaciones  ·  TR traslado  ·  B baja  ·  PR proyección  ·  ? sin registro  ·  – sin proyectar'
 const incidents=[],extras=[],adjust=[],matrix=[]
 const hasExtras=x=>x.r&&(x.r.he||x.r.vi||x.r.alt)
 const lastExtra=4+Math.max(1,staff.reduce((num,z)=>num+[...z.prev,...z.days].filter(hasExtras).length,0))
 const labels={T:'Trabajado',A:'Asueto',F:'Falta',P:'Permiso',I:'Incapacidad',V:'Vacaciones',TR:'Traslado',B:'Baja'}
 staff.forEach(({n,days,prev},i)=>{
 const name=C(n,i%2?3:0),row=i+5,range='C'+row+':'+col(days.length+2)+row
 const count=(codes,style)=>C(days.filter(x=>codes.includes(x.code)).length,style,codes.map(s=>'COUNTIF('+range+',"'+s+'")').join('+'))
 const ref=col(days.length+3)+row,pr=col(days.length+4)+row
 const total=days.filter(x=>['T','A','PR'].includes(x.code)).length
 const sums=['he','vi','alt'].map((k,j)=>{
 const vals=[...prev,...days].map(x=>Number(x.r?.[k])||0)
 return C(vals.reduce((a,b)=>a+b,0),i%2?8:10,'SUMIF(Adicionales!$B$5:$B$'+lastExtra+',B'+row+',Adicionales!$'+col(j+4)+'$5:$'+col(j+4)+'$'+lastExtra+')')
 })
 matrix.push([C(i+1,8),name,...days.map(mark),count(['T','A'],9),count(['PR'],5),C(total,12,ref+'+'+pr),count(['F'],6),count(['P'],7),...sums])
 adjust.push([C(i+1,8),name,...prev.map(mark),C(prev.filter(x=>x.code==='F').length,6,'COUNTIF(C'+row+':'+col(prev.length+2)+row+',"F")'),C(prev.filter(x=>x.code==='?').length,5,'COUNTIF(C'+row+':'+col(prev.length+2)+row+',"~?")')])
 for(const x of [...prev,...days]){
 const r=x.r||{},phase=x.d<t.start?'Ajuste':x.d>t.cut?'Tras corte':'Quincena'
 if(r.s&&(!['T','A','PR'].includes(x.code)||r.note))incidents.push([C(r.periodNote?'Sin fecha':date(x.d)),name,C(r.periodNote?'Quincena':phase),C(r.periodNote?'Nota general':labels[x.code],mark(x).s),C(x.code==='P'?r.paper?'Anexado':'Pendiente':'—',x.code==='P'&&!r.paper?5:8),C([r.p,r.note].filter(Boolean).join(' · '),0)])
 if(hasExtras(x))extras.push([C(date(x.d)),name,C(phase),...['he','vi','alt'].map(k=>C(Number(r[k])||0,r[k]?9:8))])
 }
 })
 if(!extras.length)extras.push([C('—'),C('Sin adicionales registrados',3),C('—'),C(0),C(0),C(0)])
 const totals=[C('',12),C('TOTAL · por día solo T',12),...t.dates.map((d,j)=>{const r=col(j+3)+'5:'+col(j+3)+(staff.length+4);return C(staff.filter(z=>z.days[j].code==='T').length,9,'COUNTIF('+r+',"T")')})]
 for(let j=2+t.dates.length;j<matrix[0].length;j++)totals.push(C(matrix.reduce((a,b)=>a+b[j].v,0),12,'SUM('+col(j+1)+'5:'+col(j+1)+(staff.length+4)+')'))
 matrix.push(totals)
 const missing=staff.some(x=>x.days.some(y=>y.code==='?'))
 sheet('Planilla',[5,38,...t.dates.map(()=>5.5),8,8,11,7,8,9,10,9],(missing?'BORRADOR   /   ':'')+'Planilla de campo   ·   Jornada diurna',summary,['N.º','Apellidos y nombres',...t.dates.map(day),'T + A','PR','Días estim.','Faltas','Perm.','H. extra','Viáticos','Altura'],matrix,[legend,'Días estimados = T + A + PR. Oficina revisa permisos e incidencias. Los adicionales abarcan ajuste y quincena. Verificar los ya reconocidos antes del pago.','Elaborado por   Ing. Rolando Alvarado      ____________________                           Autorizado por   Ing. Héctor Orellana      ____________________'])
 sheet('Incidencias',[16,42,16,20,18,62],'Incidencias y permisos','Anexar los permisos físicos a las hojas de asistencia. El estado del respaldo no determina el pago.',['Fecha','Personal','Período','Registro','Físico','Proyecto u observación'],incidents.length?incidents:[ [C('—'),C('Sin incidencias registradas',3)] ],['Las jornadas sin registro aparecen con ? en Planilla y Ajuste.'])
 sheet('Ajuste',[7,42,...t.prev.map(()=>10),12,14],'Revisión del anticipo anterior',date(t.prev[0])+' al '+date(t.prev.at(-1))+' · Comparar con la planilla presentada. No se aplican descuentos automáticos.',['N.º','Personal',...t.prev.map(day),'Faltas','Sin registro'],adjust,[legend])
 sheet('Adicionales',[16,44,19,16,16,18],'Adicionales diarios','Los totales incluyen el ajuste y la quincena. Los ceros indican que no hay adicionales registrados.',['Fecha','Personal','Período','Horas extras','Viáticos','Trabajo en altura'],extras)
 const refs=arr=>`<Relationships xmlns="${pack}">${arr.map(([type,path],i)=>`<Relationship Id="rId${i+1}" Type="${rel}/${type}" Target="${path}"/>`).join('')}</Relationships>`
 put('_rels/.rels',refs([['officeDocument','xl/workbook.xml']]))
 put('xl/_rels/workbook.xml.rels',refs([...tabs.map((a,i)=>['worksheet','worksheets/sheet'+(i+1)+'.xml']),['styles','styles.xml']]))
 put('xl/workbook.xml',`<workbook xmlns="${main}" xmlns:r="${rel}"><sheets>${tabs.map(({name},i)=>`<sheet name="${name}" sheetId="${i+1}" r:id="rId${i+1}"/>`).join('')}</sheets><definedNames>${tabs.map(({name},i)=>`<definedName name="_xlnm.Print_Titles" localSheetId="${i}">'${name}'!$1:$4</definedName>`).join('')}</definedNames><calcPr calcId="191029" fullCalcOnLoad="1"/></workbook>`)
 const mime='application/vnd.openxmlformats-officedocument.spreadsheetml.'
 put('[Content_Types].xml',`<Types xmlns="${ns}package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>${[['workbook','sheet.main'],['styles','styles'],...tabs.map((a,i)=>['worksheets/sheet'+(i+1),'worksheet'])].map(([path,type])=>`<Override PartName="/xl/${path}.xml" ContentType="${mime}${type}+xml"/>`).join('')}</Types>`)
 return zip.generateAsync()
}
