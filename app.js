
'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const glyphs={
 person:'M8 8a4 4 0 1 0 8 0a4 4 0 1 0-8 0M4 21v-2c0-5 16-5 16 0v2',
 lock:'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3M12 15v2',
 menu:'M3 6h18M3 12h18M3 18h18',x:'M5 5l14 14M19 5 5 19',
 pin:'M19.5 10c0 5-7.5 12-7.5 12S4.5 15 4.5 10a7.5 7.5 0 1 1 15 0ZM9.5 10a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0',
 camera:'M3 6.5h4L9 4h6l2 2.5h4a1 1 0 0 1 1 1V19a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V7.5a1 1 0 0 1 1-1zM8 13a4 4 0 1 0 8 0a4 4 0 1 0-8 0',
 fix:'M20.9 5.6a6 6 0 0 1-7.6 7.7l-8 8a2.25 2.25 0 0 1-3.1-3.2l8-8a6 6 0 0 1 7.7-7.5L14 6.5l3 3z',
 drone:'M7.5 3.5a3 3 0 1 1-4 4M16.5 3.5a3 3 0 1 0 4 4M3.5 16.5a3 3 0 1 1 4 4M20.5 16.5a3 3 0 1 0-4 4M5 5l4.5 4.5M19 5l-4.5 4.5M5 19l4.5-4.5M19 19l-4.5-4.5M9 9h6v6H9z',
 app:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 house:'M2 11 12 3l10 8M5 9v12h14V9M10 21v-7h4v7', tick:'M4 12l5 5 11-11',
 doc:'M5 2h10l4 4v16H5zM14 2v5h5M9 11h6M9 15h6M9 18h3',wallet:'M4 7h16v14H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2l14-2v5M20 12h-5v5h5',
 info:'M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0M12 11v5M12 7.5v.5',compare:'M5 8v8M10 6v12M14 6v12M19 8v8',
 printer:'M6 8V3h12v5M5 17H2V8h20v9h-3M6 14h12v7H6zM18 11h.1',
 cal:'M3 5h18v16H3zM7 3v4M17 3v4M3 10h18M7 15h3M14 15h3',plus:'M5 12h14M12 5v14'
}
function icon(key,n=20){return `<svg width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${glyphs[key]}"/></svg>`}
const e=v=>String(v??'').replace(/[&<>"']/g,s=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[s]));
const money=n=>'CHF '+(+n).toFixed(2), day=s=>s?s.split('-').reverse().join('.'): 'Da concordare';
const today=()=>{const now=new Date();return new Date(now-now.getTimezoneOffset()*60000).toISOString().slice(0,10)}
const link=(url,text,style='',ic='')=>`<a href="#${url}" class="btn ${style}">${ic?icon(ic):''}${text}</a>`;
const act=(action,text,style='textbtn',ic='')=>`<button type="button" data-act="${action}" class="${style}">${ic?icon(ic):''}${text}</button>`;
const splitList=arr=>`<ul class="feat">${arr.map(t=>`<li>${icon('tick',18)}<span>${t}</span></li>`).join('')}</ul>`;
const callout=t=>`<div class="safe">${icon('info')}<div>${t}</div></div>`;
const brand=(v=false)=>`<a href="#${v?'vision':'home'}" class="brand ${v?'mv':''}"><img src="${v?'vision':'solution'}.webp" alt=""><div>MAINETTI<span>${v?'VISION':'SOLUTION'}</span></div></a>`;
let page='',arg='',sub='',tabApp='service',timer;
const panel=$('#panel');
function modal(title,html){panel.innerHTML=`<div class="hd"><h2 id="panel-title">${title}</h2><button class="close" data-act="close" aria-label="Chiudi">${icon('x')}</button></div><article class="stack">${html}</article>`;panel.showModal();panel.scrollTop=0}
function toast(text){const t=$('#toast');t.textContent=text;t.hidden=false;clearTimeout(timer);timer=setTimeout(()=>t.hidden=true,4000)}
function header(v){
 const links=[['home','Interventi'],['vision','Mainetti Vision'],['app','Le app'],['contatti','Contatti']]
 return `${brand(v)}<nav class="menu" id="nav" aria-label="Menu principale">${links.map(([u,t])=>`<a href="#${u}" aria-current="${page===u}">${t}</a>`).join('')}</nav><div class="util"><a href="#accesso" class="btn">${icon('person',18)}Area clienti</a><button type="button" class="hamb" aria-label="Menu" aria-expanded="false" aria-controls="nav" data-act="menu">${icon('menu',25)}</button></div>`
}
function footer(v){return `<div class="wrap"><div class="grid"><div class="logos">${brand(v)}<p class="small">Cresciano · Canton Ticino</p></div><div class="cluster"><b>Servizi</b><a href="#home/servizi">Manutenzione e guasti</a><a href="#vision">Ispezioni con drone</a><a href="#app">Le app</a><a href="#contatti">Contatti</a></div><div class="cluster"><b>Area clienti e demo</b><a href="#accesso">Area clienti</a><a href="#immobile">M Service · Immobili</a><a href="#impresa">M Center · Imprese</a><a href="#insieme">Le due app insieme</a></div></div><div class="between rule"><p class="small">Mainetti Solution · Mainetti Vision · Cresciano TI</p><div class="actions">${act('about','Informazioni')}${act('reset','Azzera prova')}</div></div></div>`}
const questions=rows=>`<div class="faq">${rows.map(([q,t,u,l])=>`<details><summary>${q}</summary><div><p>${t}</p>${u?`<a href="#${u}" class="textbtn">${l}</a>`:''}</div></details>`).join('')}</div>`;
const path=(k,col,t,s,l,url)=>`<a class="path" href="#${url}"><span class="glyph ${col}">${icon(k,27)}</span><h3>${t}</h3><p>${s}</p><span class="under">${l}</span></a>`;
function compare(){return `<figure><div class="camera"><img src="tetto.webp" class="normal" alt="Vista a colori dei pannelli sul tetto"><img src="termica.webp" class="heat" alt="Ripresa termica della stessa copertura"><div class="bar"><span class="handle">${icon('compare',23)}</span></div><span class="tag lt">Foto RGB</span><span class="tag rt">Termica</span><input type="range" min="0" max="100" value="53" aria-label="Confronta foto e immagine termica" aria-valuetext="53 per cento foto a colori"></div><figcaption class="caption">Trascina la linea per confrontare i due scatti di Mainetti Vision.</figcaption></figure>`}
const demoApps={
 service:['M Service','fix','Interventi e manutenzioni','Dalla prima segnalazione al bollettino di lavoro. Pianifica le visite e conserva la storia di ogni immobile.','Infiltrazione dal tetto','Cresciano · Casa unifamiliare','Da pianificare','Pianifica un intervento'],
 center:['M Center','doc','Fatture e contabilità','Riprendi le ore e le trasferte dal bollettino. Correggi la bozza, controlla i costi e gestisci le spese.','Prestazione tecnica','1,5 ore + trasferta','Bozza','Prova la fattura'],
 spese:['M Spese','wallet','Ricevute dal telefono','Fotografa il giustificativo mentre sei fuori. Ritrovalo in M Center, tra le spese da controllare.','Materiale di consumo','Acquisto per la riparazione','Da verificare','Prova una ricevuta']
}
function example(t){
 let [name,ic,, ,a,b,c,d]=demoApps[t]
 return `<div class="sheet stack"><div class="between"><span class="mark">${icon(ic)}${name}</span><span class="tag sky">Esempio</span></div><div class="cluster rule"><span class="tag ${t==='service'?'warn':''}">${c}</span><div><h3>${a}</h3><p class="small">${b}</p></div><div class="between shade"><b>${t==='center'?'Totale':t==='spese'?'Importo':'Sopralluogo'}</b><strong>${t==='center'?'CHF 205.00':t==='spese'?'CHF 38.50':'Mattina'}</strong></div></div>${link(t,d,'compact')}</div>`
}
function home(){return `<section class="hero"><img class="backdrop" src="casa.webp" alt="" fetchpriority="high"><div class="wrap"><div class="heroText"><div class="label">${icon('pin',17)} Cresciano · Canton Ticino</div><h1>Manutenzione<br>e riparazioni<span>.</span></h1><p>Mandaci una foto del problema. Ti diciamo come intervenire e quando possiamo passare.</p><div class="actions">${link('scrivi/stabile','Segnala un guasto','primary','camera')}<a href="#home/servizi" class="textbtn">I nostri servizi</a></div></div></div></section>
<section class="wrap pathways"><h2>Di cosa hai bisogno?</h2><div class="grid hubGrid">
 ${path('fix','','Ho un guasto','Piccole riparazioni, infiltrazioni e manutenzione dello stabile.','Richiedi un intervento','scrivi')}
 ${path('drone','mint','Voglio controllare il tetto','Ispezioni con drone e termografia per tetti e pannelli fotovoltaici.','Scopri Mainetti Vision','vision')}
 ${path('house','mint','Ho un immobile','Ticket, cronologia e documenti della casa o del condominio.','Scopri M Service','immobile')}
 ${path('doc','blue','Ho un’impresa','Preventivi, fatture e spese. Anche dal telefono con M Spese.','Scopri M Center','impresa')}
</div></section>
<section class="space dark visionBlock"><div class="wrap split">${compare()}<div class="stack"><div class="label">${icon('drone')}Mainetti Vision</div><h2>Prima di salire sul tetto, guardiamolo dall’alto.</h2><p class="lead">Un’infiltrazione non sempre nasce dove affiora la macchia. Le immagini del drone aiutano a scegliere dove controllare da vicino.</p><div class="actions">${link('vision','Come funziona l’ispezione','primary')}${act('report','Vedi un rapporto')}</div></div></div></section>
<section id="servizi" class="wrap space split faq-set"><div class="stack"><div class="eyebrow">Mainetti Solution</div><h2>Un intervento, piccolo o grande.</h2><p>Per privati, aziende e amministrazioni immobiliari in Ticino. Prima di fissare l’uscita, concordiamo il lavoro e i costi.</p>${link('scrivi','Descrivi il problema','primary','camera')}</div>
${questions([['Manutenzione dello stabile','Montaggi, piccole riparazioni e controlli programmati. Indica il locale e, se puoi, allega una foto del componente da sistemare.','scrivi/stabile','Chiedi una manutenzione'],['Tetti, grondaie e infiltrazioni','Controllo di tegole, canali e lattoneria. Se hai già un rapporto Mainetti Vision, segnalalo nella richiesta per valutare uno sconto sui lavori.','scrivi/tetto','Segnala un’infiltrazione'],['Guasti elettrici','Descrivi quale apparecchio non funziona. Valutiamo la ricerca del guasto e l’eventuale necessità di un installatore autorizzato. Non aprire quadri o componenti per fare una foto.','scrivi/elettrico','Descrivi il guasto'],['Fotovoltaico','Per sporco o manutenzione ordinaria puoi richiedere un intervento. Se noti un calo di produzione, Vision può valutare un’ispezione termica.','vision','Guarda le ispezioni'],['Quanto costa l’uscita?','Dipende dalla località e dal lavoro. Per gli interventi programmati prepariamo un preventivo. Per i lavori a ore concordiamo prima tariffa e trasferta.','contatti','Vedi i contatti']])}</section>${demoSection()}`}
const packs=[['Base',149,'Per un primo controllo',['Tetto oppure fotovoltaico','Foto originali e riscontro a voce','Senza rapporto scritto']],['Pro',279,'Per pianificare i lavori',['Tetto, grondaie e fotovoltaico','Immagini dei punti da verificare','Rapporto breve in PDF']],['Premium',449,'Per documentare nel dettaglio',['Immagini a colori e termiche','Mappa delle anomalie osservate','Rapporto esteso e archivio foto']]]
function vision(){return `<section class="vtop visionBlock dark space"><div class="wrap split"><div class="stack"><div class="label">${icon('drone',22)} Mainetti Vision · Ticino</div><h1>Il tuo tetto, visto dal drone.</h1><p class="lead">Confronta una foto a colori con la ripresa termica dello stesso tetto. Le differenze aiutano a individuare i punti da approfondire sul posto.</p><div class="actions">${link('scrivi/vision','Richiedi un’ispezione','primary')}${act('report','Esempio di rapporto')}</div></div>${compare()}</div></section>
<section class="wrap space stack" id="pacchetti"><div class="between"><h2>Quale controllo ti serve?</h2>${act('prices','Mostra prezzi indicativi','btn line compact')}</div><div class="grid packs">${packs.map(([t,m,s,l],i)=>`<article class="path ${i===1?'mainpack':''}"><div class="between"><h3>${t}</h3><span class="money" hidden>da CHF ${m}</span></div><p>${s}</p>${splitList(l)}${link('scrivi/'+t,'Richiedi '+t,i===1?'':'line')}</article>`).join('')}</div><p class="small">Il preventivo dipende da località, dimensioni della copertura e condizioni di volo.</p></section>
<section class="mist space"><div class="wrap split faq-set"><div class="stack"><h2>Dopo il volo</h2><p class="lead">Se serve una riparazione, Mainetti Solution può ripartire dal rapporto senza farti raccontare tutto da capo.</p>${link('scrivi/rapporto','Ho già un rapporto','line','doc')}</div>${questions([['Cosa controllate sui pannelli?','Confrontiamo la distribuzione delle temperature e cerchiamo differenze localizzate tra moduli. Un colore da solo non conferma un guasto elettrico.'],['E su un tetto senza pannelli?','Verifichiamo visivamente tegole, colmi, camini e canali. Eventuali difetti nascosti richiedono ulteriori controlli.'],['Devo essere presente?','Possiamo concordare un’ispezione in autonomia se l’area è accessibile e le condizioni lo consentono. Se il meteo impedisce il volo, riprogrammiamo.'],['Dove trovo le foto?','Concordiamo la consegna con te. Puoi anche esplorare un esempio nell’area clienti dimostrativa.','clienti','Prova l’Area clienti']])}</div></section>`}
const types={stabile:'Manutenzione dello stabile',tetto:'Infiltrazione, tetto o grondaia',elettrico:'Guasto elettrico',fv:'Manutenzione fotovoltaico',vision:'Ispezione con drone',altro:'Altra richiesta'};
const times=['Orario flessibile','Mattina','Pomeriggio','Sera'];
const stages=['Richiesta ricevuta','Visita pianificata','Bollettino pronto','Bozza pronta'];
const sample={kind:'tetto',description:'Mi entra acqua dal tetto. Dopo la pioggia ho trovato una macchia sul soffitto della mansarda.',town:'Cresciano',when:'Mattina',customer:'Anna Esempio',contact:'anna@example.com',picture:'tetto.webp',pack:'',vision:true};
const KEY='mainetti-demo-202701';
function initial(){return {slots:firstSlots(),n:2,current:'MS-001',jobs:[{...sample,id:'MS-001',stage:0,expenses:[],sample:true}],draft:null}}
let data=initial(),saved=true;
try{let cache=JSON.parse(sessionStorage.getItem(KEY));if(cache?.jobs?.length && cache.current)data=cache}catch{}
data.slots??=firstSlots();
function persist(){try{sessionStorage.setItem(KEY,JSON.stringify(data));saved=true}catch{try{sessionStorage.removeItem(KEY)}catch{}saved=false;toast('Dati disponibili in memoria fino alla ricarica.')}}
const cur=()=>data.jobs.find(t=>t.id===data.current)||data.jobs[0];
function goto(path){if(location.hash==='#'+path)render();else location.hash=path}
const head=(title,description,back='home',label='Home')=>`<div class="intro"><div class="between"><a href="#${back}" class="back">${label}</a><span class="tag sky">${icon('lock',14)}Simulazione</span></div><div class="cluster"><h1>${title}</h1>${description?`<p>${description}</p>`:''}</div></div>`;
function field(k,label,v='',attr='',cl=''){return `<label class="field ${cl}">${label}<input name="${k}" value="${e(v)}" ${attr}></label>`}
function select(k,label,opts,v,cl=''){return `<label class="field ${cl}">${label}<select name="${k}" ${k==='pack'?'':'required'}>${Object.entries(opts).map(([i,x])=>`<option value="${e(i)}"${v===i?' selected':''}>${e(x)}</option>`).join('')}</select></label>`}
const opt=x=>Object.fromEntries(x.map(a=>[a,a]))
const ta=(k,t,v,n=5)=>`<label class="field full">${t}<textarea name="${k}" maxlength="650" minlength="${n}" required rows="3">${e(v)}</textarea></label>`
const details=rows=>`<dl>${rows.filter(([,t])=>!!t).map(([k,t,full])=>`<div class="${full?'full':''}"><dt>${k}</dt><dd>${e(t)}</dd></div>`).join('')}</dl>`;
const submit=(t,ic='')=>`<button type="submit" class="btn primary">${ic?icon(ic):''}${t}</button>`;
const err=`<div role="alert" class="alert" id="error" hidden></div>`;
function showErr(msg){let f=$('#error');if(!f){toast(msg);return}f.textContent=msg;f.hidden=false;f.scrollIntoView({block:'center'})}
const newReq=arg=>{let pack=packs.find(([p])=>p===arg)?.[0]||'';return arg==='esempio'?{...sample}:{kind:pack?'vision':arg==='rapporto'?'tetto':types[arg]?arg:'',description:arg==='rapporto'?'Ho già un rapporto Mainetti Vision. Vorrei un preventivo per ':'' ,pack,when:times[0],town:'',customer:'',contact:'',picture:''}}
let receiptPic='',filePending=false,reading=0;
function imageBox(pic){return pic?`<img alt="Allegato della prova" class="previewimg" src="${e(pic)}">${pic==='tetto.webp'?'<small>Foto d’esempio · Mainetti Vision</small>':''}`:''}
function imageField(label,pic){return `<div class="full"><label class="upload">${icon('camera',24)}${label}<input type="file" id="pic" accept="image/jpeg,image/png,image/webp" aria-label="${label}"></label><div class="fileview" id="image">${imageBox(pic)}${pic?act('remove','Togli foto'):''}</div><small>JPG, PNG o WebP fino a 12 MB. La foto rimane su questo dispositivo.</small></div>`}
function setPic(src){
 if(page==='richiesta'){data.draft.picture=src;data.draft.ready=false;persist()}else receiptPic=src;
 if($('#image'))$('#image').innerHTML=imageBox(src)+(src?act('remove','Togli foto'):'')
}
async function readFile(f){
 if(!f)return;
 if(f.size>12582912||!['image/jpeg','image/png','image/webp'].includes(f.type))return showErr('Scegli una foto JPG, PNG o WebP fino a 12 MB.');
 $('#error').hidden=true;
 let url=URL.createObjectURL(f),i=++reading;filePending=true
 try{
 const im=new Image();im.src=url;await im.decode();if(i!==reading)return;
 let canvas=document.createElement('canvas'),scale=Math.min(1,960/Math.max(im.width,im.height));
 canvas.width=Math.max(1,Math.round(im.width*scale));canvas.height=Math.max(1,Math.round(im.height*scale));
 const ctx=canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(im,0,0,canvas.width,canvas.height);
 setPic(canvas.toDataURL('image/jpeg',.77))
 }catch{if(i===reading)showErr('Questa foto non si apre. Prova con un’altra immagine.')}finally{URL.revokeObjectURL(url);if(i===reading)filePending=false}
}
const pageWrap=(body,w='narrow')=>`<section class="page"><div class="wrap ${w}">${body}</div></section>`;
function request(){
 if(!data.draft||data.draft.origin!==arg)data.draft={...newReq(arg),origin:arg}
 let d=data.draft, review=sub==='riepilogo'&&d.ready;
 let body=head(review?'Controlla la richiesta':d.kind==='vision'?'Richiedi un’ispezione':'Segnala un guasto','',review?'richiesta/'+arg:d.kind==='vision'?'vision':'home',review?'Modifica':d.kind==='vision'?'Mainetti Vision':'Mainetti Solution')
 let note=callout('Prova con dati di fantasia. Non parte nessun messaggio e non prenoti una visita.')
 body+=`<div class="sheet stack"><div class="between"><b>${review?'Riepilogo':'Il tuo intervento'}</b><small>Passaggio ${review?2:1} di 2</small></div><div class="stepper"><i class="done"></i><i class="${review?'done':''}"></i></div>`
 if(review)body+=`${infoJob(d)}${note}<div class="actions">${act('create','Conferma richiesta di prova','btn primary','tick')}${link('richiesta/'+arg,'Modifica','line')}</div>`
 else body+=`<form class="stack" id="job" autocomplete="off">${note}<div class="between"><b>Da dove partiamo?</b>${act('example','Usa un esempio')}</div><div class="formgrid">
 ${select('kind','Tipo di richiesta',{'':'Scegli il servizio',...types},d.kind,'full')}<div id="pack" class="full" ${d.kind==='vision'?'':'hidden'}>${select('pack','Pacchetto Vision',{'':'Da valutare',...opt(packs.map(p=>p[0]))},d.pack)}</div>
 ${ta('description','Cosa hai notato?',d.description)}
 ${imageField('Aggiungi una foto (facoltativo)',d.picture)}
 ${field('town','Località',d.town,'placeholder="Es. Cresciano" required maxlength="70"')}
 <div class='field'>Contatto e orario<small>Ti confermiamo l’appuntamento dopo aver valutato la richiesta.</small></div>
 ${field('customer','Nome',d.customer,'placeholder="Nome di prova" required maxlength="80"')}
 ${field('contact','Email o telefono',d.contact,'placeholder="nome@example.com" maxlength="120" required')}
 ${pickDate(d)}
 </div>${err}<div class="actions">${submit('Controlla la richiesta')}${act('blank','Svuota i campi')}</div></form>`
 return pageWrap(body+'</div>')
}
function infoJob(j,contact=true,pic=true){return `<div class="cluster">${details([['Servizio',types[j.kind]+(j.pack?' · '+j.pack:'')],['Località',j.town],['Problema segnalato',j.description,1],['Disponibilità',j.when],['Richiedente',j.customer],['Recapito',contact?j.contact:'']])}${pic?imageBox(j.picture):''}</div>`}
function created(j){return pageWrap(`${head('Richiesta di prova registrata','', 'home','Pagina iniziale')}<div class="sheet stack"><div class="safe good">${icon('tick')}<b>${j.id} · ${e(j.town)} · ${stages[j.stage]}</b></div><p>La richiesta è visibile nella demo. Non è stata inviata a un tecnico.</p><div class="actions">${link('clienti/'+j.id,'Segui la pratica','primary','person')}${link('service/'+j.id,'Apri in M Service','line','fix')}</div>${infoJob(j)}</div>`)}
const stageClient=j=>['In attesa di conferma','Visita pianificata','Intervento concluso'][Math.min(2,j.stage)];
const visit=j=>j.date?day(j.date)+' · '+(shifts[j.slot]||j.slot):'';
function client(j){
 const steps=['Richiesta ricevuta','Visita pianificata','Intervento concluso'],s=Math.min(j.stage,2)
 return pageWrap(`${head('Area clienti','Qui vedi soltanto la pratica selezionata e i documenti condivisi.')}
 <div class="stack"><div class="sheet stack"><div class="between"><span class="caps">${j.id}${j.sample?' · Esempio':''}</span><span class="tag ${s===2?'ok':'warn'}">${stageClient(j)}</span></div><h2>${types[j.kind]} · ${e(j.town)}</h2>
 <ol class="progress">${steps.map((t,i)=>`<li class="${s>i?'past':s===i?'now':''}">${t}${i===1&&visit(j)?'<p class="small">'+e(visit(j))+'</p>':''}</li>`).join('')}</ol>
 ${s===0&&j.proposal?'<div class="safe">Proposta: '+slotName(j.proposal)+'</div>':''}${s===0?'<p>La visita non è ancora confermata.</p>':s===1?`<div class="safe">${icon('cal')} ${j.vision?'Sopralluogo con Mainetti Vision':'Visita di Mainetti Solution'} · ${e(visit(j))}</div>`:''}
 <div class="cluster rule"><h3>Documenti condivisi</h3>${j.sharedReport||j.sharedWork?`<div class="actions">${j.sharedReport?act('reportJob','Rapporto Vision','btn line compact','doc'):''}${j.sharedWork?act('work','Bollettino','btn line compact','doc'):''}</div>`:'<p>Nessun documento condiviso per ora.</p>'}</div>
 <details><summary>Rivedi la segnalazione</summary><br>${infoJob(j)}</details></div>
 <aside class="shade stack" style="border:1px dashed #94a9b8"><span class="caps">Comandi della simulazione</span><p class="small">Simula l’altro lato della stessa richiesta. Questi comandi non fanno parte dell’area destinata ai clienti.</p><div class="actions">${link('service/'+j.id,'Passa a M Service','compact','fix')}${link('richiesta','Nuova richiesta','line compact','plus')}</div>${data.jobs.length>1?chooser(j):''}</aside></div>`)
}
function chooser(j){return select('switch','Pratica di prova',Object.fromEntries(data.jobs.map(t=>[t.id,t.id+' · '+t.town+' · '+t.customer])),j.id)}
function office(j){
 return pageWrap(`${head(demoApps[page][0],demoApps[page][2],'app','Le app').replace(/<\/div>$/,`<nav class="officeNav" aria-label="Cambia app">${Object.entries(demoApps).filter(([k])=>k!=='spese').map(([t,[name,ic]])=>`<a href="#${t}/${j.id}" class="${page===t||page==='spese'&&t==='center'?'on':''}">${icon(ic,18)}${name}</a>`).join('')}<a href="#insieme">Squadra</a></nav></div>`)}
 <div class="columns"><div class="stack"><div class="sheet cluster"><div class="between"><span class="caps">${j.id} · ${j.sample?'Caso di esempio':'Prova'}</span><span class="tag ${j.stage>=2?'ok':'sky'}">${stages[j.stage]}</span></div><h2>${types[j.kind]}${j.pack?' · '+e(j.pack):''}</h2><p>${e(j.customer)} · ${e(j.town)}</p>${j.technician&&page==='service'?'<b>Tecnico: '+e(j.technician)+'</b>':''}
 ${data.jobs.length>1?chooser(j):''}</div>${page==='service'?service(j):page==='center'?center(j):spese(j)}</div>
 <aside class="side stack">${page==='service'?link('calendario','Gestisci disponibilità','line','cal'):''}<div class="sheet stack"><h3>La stessa pratica</h3><ol class="progress">${stages.map((t,i)=>`<li class="${j.stage===i?'now':j.stage>i?'past':''}">${t}</li>`).join('')}</ol><a class="btn line" href="#clienti/${j.id}">${icon('person')}Vista cliente</a><small>Le bozze e le spese non sono visibili al cliente.</small></div>
 <div class="sheet"><div class="between"><h3>Pratiche</h3>${link('richiesta','Nuova','line compact','plus')}</div>${data.jobs.map(t=>`<a class="ticket ${j===t?'on':''}" href="#${page}/${t.id}"><small>${t.id} · ${stages[t.stage]}</small><strong>${e(t.town)} · ${e(t.customer)}</strong></a>`).join('')}</div>
 ${callout('Dati di prova in questa scheda del browser. Nessun accesso ai gestionali reali.')}</aside></div>`,'')
}
function service(j){
 const isV=j.kind==='vision'
 const form=`<form id="visit" class="sheet stack"><h3>${j.stage?'Modifica appuntamento':'Pianifica la visita'}</h3><p>${e(j.description)}</p><p class="small">Preferenza: ${e(j.when)} · ${e(j.contact)}</p>${imageBox(j.picture)}
 ${planFields(j)}
 <label class="check"><input type="checkbox" name="vision" ${j.vision||isV?'checked':''} ${isV?'disabled':''}>Includi l’ispezione con Mainetti Vision</label>${err}
 <div class="actions">${data.slots.some(s=>available(s,j.id))?submit(j.stage?'Salva appuntamento':'Conferma visita di prova','cal'):''}${j.stage?act('cancelEdit','Annulla'):''}</div></form>`
 if(!j.stage||sub==='modifica'&&j.stage===1)return form
 return `<div class="sheet cluster"><div class="between"><span class="mark">${icon('cal')} ${e(visit(j))}</span>${j.stage===1?link('service/'+j.id+'/modifica','Modifica','compact line'):''}</div>
 <p>${e(j.description)}</p><details><summary>Apri segnalazione e foto</summary><br>${infoJob(j)}</details>
 ${j.vision?`<div class="rule cluster"><h3>Ispezione Vision</h3><p class="small">Usa il rapporto dimostrativo per provare la condivisione. Nessuna analisi automatica della foto.</p><div class="actions">${act('reportJob','Apri esempio','btn line compact','doc')}${act('shareReport',j.sharedReport?'Ritira rapporto':'Condividi con il cliente','btn compact')}</div><span class="tag ${j.sharedReport?'ok':''}">${j.sharedReport?'Condiviso in prova':'Solo interno'}</span></div>`:''}</div>
 ${j.stage===1?`<form id="finish" class="sheet stack"><h2>Bollettino di lavoro</h2>${ta('work','Lavoro svolto','')}<div>${act('workSample','Compila un esempio')}</div><div class="formgrid">${field('hours','Ore di lavoro','1.5','type="number" step=".25" min=".25" max="240" required')}${field('trips','Trasferte','1','type="number" min="0" max="20" step="1" required')}</div><label class="check"><input type="checkbox" name="share">Mostra il bollettino al cliente nella demo</label><p class="small">Il bollettino passa all’ufficio. Non viene emessa nessuna fattura.</p>${err}${submit('Concludi e prepara il bollettino')}</form>`:`<div class="sheet stack"><h3>Intervento concluso</h3>${details([['Prestazione',j.work,1],['Ore',j.hours],['Trasferte',String(j.trips)]])}<div class="actions">${act('work','Apri bollettino','btn line compact','doc')}${act('shareWork',j.sharedWork?'Ritira bollettino':'Condividi con il cliente','textbtn')}</div>${link('center/'+j.id,j.invoice?'Rivedi bozza in M Center':'Prepara fattura in M Center','primary','doc')}</div>`}
 ${link('spese/'+j.id,'Aggiungi una spesa','line','wallet')}`
}
const baseLines=j=>[{label:'Prestazione tecnica',qty:j.hours,price:120},{label:'Trasferta',qty:j.trips,price:25}]
const calc=lines=>lines.reduce((tot,l)=>tot+Math.round(l.qty*l.price*100),0)/100;
const lineEditor=(l,i)=>`<div class="pos rule">${field('label'+i,'Prestazione',l.label,'maxlength="60" required')}${field('qty'+i,i?'Quantità':'Ore',l.qty,`type="number" required min="0" step="${i?1:.25}" max="999"`)}${field('price'+i,'CHF / unità',l.price,'type="number" min="0" required step=".01" max="99999"')}<strong id="line${i}">${money(l.qty*l.price)}</strong></div>`
function center(j){
 const lines=j.invoice||baseLines(j)
 let receiptList=`<section class="sheet stack" id="receipts"><h3>Spese interne (${j.expenses.length})</h3><p class="small">I giustificativi di M Spese non vengono addebitati al cliente.</p>${j.expenses.map((x,i)=>`<div class="cluster rule"><div class="between"><b>${e(x.what)}</b><b>${money(x.cost)}</b></div><small>${day(x.date)} · ${x.ok?'Verificata':'Da verificare'}</small>${imageBox(x.picture)}${x.pdf?fileBtn(x.pdf)||'<small>PDF non conservato dopo la ricarica.</small>':''}${act('verify:'+i,x.ok?'Rimetti in verifica':'Segna verificata','btn line compact')}</div>`).join('')}${j.expenses.length?`<div class="between sum"><b>Totale spese</b><b>${money(j.expenses.reduce((acc,l)=>acc+l.cost,0))}</b></div>`:''}${link('spese/'+j.id,'Apri M Spese','line compact','wallet')}</section>`
 return (j.stage<2?`<section class="sheet stack"><h3>Il bollettino non è ancora pronto.</h3><p>Per la pratica ${j.id} completa prima la visita in M Service. Se vuoi partire da un lavoro già concluso, usa un altro esempio.</p>${link('service/'+j.id,'Prosegui in M Service','','fix')}${act('closedJob','Carica un intervento concluso')}${link('fattura/esempio','Vedi lettera e fattura','line','doc')}</section>`:`<form id="invoice" class="sheet stack"><div class="between"><h2>Bozza di fattura</h2><span class="tag warn">Non fiscale</span></div><p>${e(j.work)}</p><p class="small">Ore e trasferte dal bollettino ${j.id}. Importi indicativi, senza calcolo IVA.</p>
 ${lines.map(lineEditor).join('')}<div class="between sum"><b>Totale bozza</b><b id="total">${money(calc(lines))}</b></div>${err}<div class="actions">${submit('Salva bozza')}${act('rates','Riprendi dal bollettino')}</div>
 ${j.invoice?`<div class="cluster" id="savedInvoice"><div class="safe good">${icon('tick')}Bozza salvata in prova · ${money(calc(j.invoice))}</div>${link('fattura/'+j.id,'Apri lettera e fattura','line','doc')}</div>`:''}</form>`)+receiptList
}
function spese(j){
 return `<form class="sheet stack" id="expense"><span class="eyebrow">M Center · Dal telefono</span><h2>Aggiungi una spesa</h2><p>Registra il costo per la pratica ${j.id}. L’ufficio potrà verificarlo in M Center.</p>${act('expenseSample','Usa un esempio')}${imageField('Foto della ricevuta (facoltativa)',receiptPic)}${uploadLocal('expense','Carica ricevuta PDF')}<div id="pdfExpense"></div>
 ${field('what','Descrizione','','placeholder="Es. Materiale di consumo" maxlength="100" required')}<div class="formgrid">${field('date','Data',today(),`type="date" required max="${today()}"`)}${field('cost','Totale in CHF','','type="number" min=".01" max="99999" step=".01" inputmode="decimal" required')}</div>${err}${submit('Passa a M Center per verifica','wallet')}${link('center/'+j.id+'/spese','Vedi le spese ('+j.expenses.length+')','line')}</form>`
}


function report(j){
 modal('Rapporto di ispezione',`<div class="between">${brand(true)}<span class="tag warn">Facsimile · ${j?j.id:'Vision'}</span></div>
 <p>Questo esempio illustra come leggere il rapporto. Gli scatti sono di Mainetti Vision e non si riferiscono alla richiesta inserita.</p>
 ${compare()}<h3>Copertura e impianto fotovoltaico</h3><p><b>Foto a colori.</b> La vista dall’alto permette di localizzare i moduli rispetto alle falde e al colmo del tetto.</p><p><b>Termografia.</b> Le differenze di tonalità evidenziano il comportamento delle superfici. Le zone rosse non indicano da sole un guasto o una perdita.</p>
 <div class="shade cluster"><h3>Passo successivo</h3><p>Confrontare i moduli esposti alle stesse condizioni. Per un’infiltrazione serve anche un controllo mirato della copertura.</p></div>
 <div class="actions">${act('print','Stampa esempio','btn line','printer')}${j?act('close','Chiudi','btn'):link('scrivi/rapporto','Valuta la riparazione','primary')}</div>`)
}
const forms={contactForm:prepareReal,slots:addSlot,job,visit:plan,finish,expense,invoice};
function values(f){return Object.fromEntries([...new FormData(f)].filter(([k,v])=>typeof v==='string').map(([k,v])=>[k,v.trim()]))}
function job(vals){
 if(!vals.town||!vals.customer||vals.description.length<5)return showErr('Inserisci nome, località e almeno cinque caratteri di descrizione.')
 if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(vals.contact)&&!(/^\+?[\d\s().-]+$/.test(vals.contact)&&vals.contact.replace(/\D/g,'').length>=7))return showErr('Usa un recapito di prova come anna@example.com o un numero di telefono valido.')
 if(vals.kind!=='vision')vals.pack=''
 if(vals.proposal&&!available(vals.proposal))return showErr('Questa fascia non è più disponibile. Seleziona un’altra data.');vals.when=slotName(vals.proposal)
 Object.assign(data.draft,vals,{ready:true,vision:vals.kind==='vision'||vals.kind==='tetto',sample:false})
 persist();goto('richiesta/'+arg+'/riepilogo')
}
function addJob(fields){
 let j={...fields,expenses:[],id:'MS-'+String(data.n++).padStart(3,'0'),stage:fields.stage||0};data.jobs.unshift(j);data.current=j.id;persist();return j
}
function plan(vals){
 let j=cur();if(j.stage>1||!available(vals.choice,j.id))return showErr('Seleziona una fascia libera.');[vals.date,vals.slot]=vals.choice.split('|')
 Object.assign(j,{date:vals.date,slot:vals.slot,vision:!!vals.vision||j.kind==='vision',stage:1});persist();goto('service/'+j.id);toast('Appuntamento aggiornato nella prova.')
}
function finish(vals){
 let j=cur();if(j.stage!==1)return;if(vals.work.length<5)return showErr('Descrivi brevemente il lavoro eseguito.')
 Object.assign(j,{work:vals.work,hours:Number(vals.hours),trips:Number(vals.trips),sharedWork:!!vals.share,stage:2});persist();render();toast('Bollettino disponibile in M Center.')
}
function expense(vals){
 if(!vals.what)return showErr('Inserisci una descrizione.')
 const j=cur();j.expenses.push({what:vals.what,cost:Number(vals.cost),date:vals.date,ok:false,picture:receiptPic,pdf:selectedPDF});receiptPic='';selectedPDF='';persist();goto('center/'+j.id+'/spese');toast('Spesa di prova aggiunta.')
}
const readLines=f=>[0,1].map(i=>({label:f.elements['label'+i].value.trim(),qty:+f.elements['qty'+i].value,price:+f.elements['price'+i].value}))
function invoice(vals,form){
 let j=cur();if(j.stage<2)return;let lines=readLines(form)
 if(!lines.every(l=>l.label&&Number.isFinite(l.qty*l.price))||calc(lines)<=0)return showErr('Controlla le voci e inserisci un totale maggiore di zero.')
 j.invoice=lines;j.invoiceDate=today();j.stage=3;persist();render(false);$('#savedInvoice').scrollIntoView({block:'center'});toast('Bozza salvata. Nessuna fattura emessa.')
}
function updateCalc(f){const ls=readLines(f);ls.forEach((l,i)=>$('#line'+i).textContent=money(l.qty*l.price));$('#total').textContent=money(calc(ls));if($('#savedInvoice'))$('#savedInvoice').hidden=true}
const jobPages=['service','center','spese','clienti','ricevuta']
function render(top=true){
 reading++;filePending=false;receiptPic='';dropDoc(selectedPDF);selectedPDF=''
 if(panel.open)panel.close();[page,arg,sub]=location.hash.slice(1).split('/');page=page||(visionHost?'vision':'home');arg=arg||'';
 if(['contatto','contact'].includes(page))page='contatti';if(['servizi','tariffe','pacchetti','esempi','processo','sicurezza','faq','ecosystem'].includes(page)){arg=visionHost?'pacchetti':'servizi';page=visionHost?'vision':'home'}
 if(![...jobPages,'scrivi','accesso','immobile','impresa','insieme','calendario','fattura','home','vision','app','contatti','richiesta'].includes(page))page=visionHost?'vision':'home'
 if(page==='fattura'&&arg!=='esempio'){let target=data.jobs.find(j=>j.id===arg&&j.invoice);if(target)data.current=target.id;else arg='esempio'}
 if(jobPages.includes(page)){
  const hit=data.jobs.find(t=>t.id===arg);if(hit){data.current=hit.id;persist()}else if(arg){goto('clienti');toast('Questa prova non è più disponibile.');return}
 }
 const j=cur(),v=page==='vision'||(visionHost&&['accesso','contatti'].includes(page))||['richiesta','scrivi'].includes(page)&&['vision',...packs.map(p=>p[0])].includes(arg)
 document.body.className=v?'vision':['service','center','spese','app','impresa','insieme'].includes(page)?'business':''
 document.title=({scrivi:'Richiesta · '+(v?'Mainetti Vision':'Mainetti Solution'),accesso:'Area clienti',vision:'Mainetti Vision | Ispezioni con drone',home:'Mainetti Solution | Manutenzione e riparazioni in Ticino',clienti:'Area clienti',richiesta:'Richiesta intervento',calendario:'Disponibilità',fattura:'Lettera e fattura',immobile:'M Service | Il mio immobile',impresa:'M Center | La mia impresa',insieme:'M Service + M Center',contatti:'Contatti Mainetti',app:'Le app',ricevuta:'Richiesta di prova'}[page]||demoApps[page]?.[0])+(['home','vision','contatti','scrivi','accesso','app'].includes(page)?'':' · Demo')
 $('link[rel=icon]').href=v?'vision.webp':'solution.webp'
 $('#top').innerHTML='<div class="wrap">'+header(v)+'</div>'
 $('#bottom').innerHTML=footer(v)
 $('#contenuto').innerHTML=({home,vision,scrivi:inquiry,accesso:accessChoice,calendario:scheduleEditor,fattura:invoiceView,app:apps,immobile:ownerApp,impresa:companyApp,insieme:teamApp,contatti:contacts,richiesta:request,clienti:client,ricevuta:created,service:office,center:office,spese:office})[page](j)
 webRouting();if(page==='fattura'){scaleDocs();requestAnimationFrame(scaleDocs)}
 $('#contenuto').querySelectorAll('form').forEach(f=>f.setAttribute('autocomplete','off'))
 if(top){
 let section=page==='vision'&&arg==='pacchetti'?$('#pacchetti'):page==='home'&&arg==='servizi'?$('#servizi'):page==='center'&&sub==='spese'?$('#receipts'):null
 $('#contenuto').focus({preventScroll:true})
 if(section)section.scrollIntoView({block:'start'});else window.scrollTo(0,0)
 }
}
function closeMenu(){const m=$('#nav');if(!m)return;m.classList.remove('open');let t=$('.hamb');t.setAttribute('aria-expanded','false');t.innerHTML=icon('menu',25)}
function command(a,value,btn){
 let j=cur();
 switch(a){
 case 'menu':{let open=$('#nav').classList.toggle('open');btn.setAttribute('aria-expanded',String(open));btn.innerHTML=icon(open?'x':'menu',25);break}
 case 'close':panel.close();break
 case 'print':window.print();break
 case 'prices':{
 let show=$('.money').hidden;$$('.money').forEach(n=>n.hidden=!show);btn.textContent=(show?'Nascondi':'Mostra')+' prezzi indicativi';btn.setAttribute('aria-pressed',String(show));break}
 case 'about':modal('Le app di prova',`<p>Le app dimostrative usano dati di esempio. Per una richiesta reale scegli Contatti e conferma l’invio nella tua app.</p><p>Prova la segnalazione con «Usa un esempio», poi cambia punto di vista tra cliente, tecnico e ufficio. I ruoli sono simulati, senza accesso ad account reali.</p><p>I dati della prova sono conservati ${saved?'in questa scheda del browser':'temporaneamente in memoria'}. Puoi cancellarli con «Azzera prova». Usa solo dati di fantasia.</p><p class="small">Loghi e riprese: Mainetti Solution e Mainetti Vision. Immagine di copertina della casa creata con IA a scopo illustrativo, non un lavoro documentato.</p><div class="actions">${link('richiesta/esempio','Prova il percorso','primary')}${act('reset','Azzera prova')}</div>`);break
 case 'photo':modal('Copertura · Foto di esempio','<img class="previewimg" src="tetto.webp" alt="Foto del tetto con pannelli"><small>Immagine dimostrativa di Mainetti Vision</small>');break
 case 'oldjob':modal('Bollettino di esempio',details([['Immobile','Casa a Cresciano'],['Data','18.11.2026'],['Eseguito da','Mainetti Solution'],['Lavoro','Pulizia della grondaia lato giardino e verifica del raccordo in prossimità della mansarda.',1]])+link('richiesta/tetto','Segnala di nuovo il problema','line'));break
 case 'delReceipt':dropDoc(selectedPDF);selectedPDF='';$('#pdfExpense').innerHTML='';break
 case 'delDoc':dropDoc(value);$('#shelf').innerHTML=shelf();break
 case 'reset':modal('Azzera la prova?',`<p>Verranno cancellati solo dati, foto e bozze creati qui. La pratica d’esempio tornerà allo stato iniziale.</p><div class="actions">${act('close','Annulla','btn line')}${act('clear','Azzera prova','btn')}</div>`);break
 case 'clear':for(let k of localDocs.keys())dropDoc(k);data=initial();tabApp='service';receiptPic='';persist();goto('home');toast('Prova azzerata.');break
 case 'tab':tabApp=value;$$('.demoTabs button').forEach(x=>x.setAttribute('aria-pressed',String(x===btn)));$('#tabdesc').textContent=demoApps[value][3];$('#tabContent').innerHTML=example(value);break
 case 'report':report();break
 case 'reportJob':if(page==='service'||j.sharedReport)report(j);break
 case 'shareReport':j.sharedReport=!j.sharedReport;persist();btn.textContent=j.sharedReport?'Ritira rapporto':'Condividi con il cliente';{let badge=btn.parentElement.nextElementSibling;badge.textContent=j.sharedReport?'Condiviso in prova':'Solo interno';badge.classList.toggle('ok',j.sharedReport)}toast(j.sharedReport?'Rapporto nella vista cliente.':'Rapporto ritirato.');break
 case 'shareWork':j.sharedWork=!j.sharedWork;persist();render(false);toast(j.sharedWork?'Bollettino nella vista cliente.':'Bollettino ritirato.');break
 case 'wa':modal('Testo per WhatsApp',`<p>Completa il testo e copialo. Non viene inviato automaticamente.</p><label class="field">Messaggio<textarea id="msg" rows="5">Buongiorno, avrei bisogno di un intervento a [località]. Ho notato [descrizione]. Sono disponibile [giorno e fascia oraria]. Quando potremmo sentirci?</textarea></label>${act('copy','Copia il testo','btn')}`);break
 case 'copy':{let msg=$('#msg');msg.select();Promise.resolve().then(()=>navigator.clipboard.writeText(msg.value)).then(()=>btn.textContent='Testo copiato').catch(()=>{msg.focus();msg.select();btn.textContent='Usa Copia sul testo selezionato'});break}
 case 'remove':reading++;filePending=false;$('#pic').value='';setPic('');break
 case 'blank':data.draft={...newReq(''),origin:arg};persist();render(false);break
 case 'example':{let v=$('#job').elements.kind.value==='vision';data.draft={...sample,origin:arg,...(v?{kind:'vision',description:'Vorrei controllare il tetto e i pannelli fotovoltaici dopo il temporale.',pack:$('#job').elements.pack.value}:{})};persist();render(false);toast('Puoi modificare i dati di esempio.');break}
 case 'create':if(data.draft?.ready){if(data.draft.proposal&&!available(data.draft.proposal)){toast('Scegli un nuovo orario.');goto('richiesta/'+arg);break}let fields=data.draft;data.draft=null;btn.disabled=true;let t=addJob(fields);goto('ricevuta/'+t.id)}break
 case 'cancelEdit':goto('service/'+j.id);break
 case 'workSample':$('#finish').elements.work.value=j.vision?'Sopralluogo e controllo visivo della copertura. Documentati i punti da verificare.':'Sopralluogo e verifica del problema segnalato. Eseguita la manutenzione concordata.';break
 case 'closedJob':{let prev=data.jobs.find(t=>t.sample&&t.stage===2);let t=prev||addJob({...sample,stage:2,date:today(),slot:'Mattina',work:'Controllo della copertura e pulizia della grondaia.',hours:1.5,trips:1,sample:true});goto('center/'+t.id);break}
 case 'rates':baseLines(j).forEach(({label,qty,price},i)=>{let fields=$('#invoice').elements;fields['label'+i].value=label;fields['qty'+i].value=qty;fields['price'+i].value=price});updateCalc($('#invoice'));break
 case 'expenseSample':{const f=$('#expense').elements;f.what.value='Materiale di consumo';f.cost.value='38.50';f.date.value=today();break}
 case 'verify':j.expenses[value].ok=!j.expenses[value].ok;persist();let el=j.expenses[value];btn.textContent=el.ok?'Rimetti in verifica':'Segna verificata';btn.parentElement.querySelector('small').textContent=day(el.date)+' · '+(el.ok?'Verificata':'Da verificare');break
 case 'work':if(j.stage>1&&(page==='service'||j.sharedWork))modal('Bollettino di lavoro',`<span class="tag sky">Prova · ${j.id}</span>${details([['Cliente',j.customer],['Località',j.town],['Data della visita',day(j.date)],['Servizio',types[j.kind]],['Attività svolta',j.work,1],['Ore',j.hours],['Trasferte',String(j.trips)]])}${act('print','Stampa bollettino','btn line','printer')}`);break
 case 'pdf':downloadDemo(arg==='esempio'||!j.invoice?exampleBill():j);break
 case 'part':$('#foglio'+value).scrollIntoView({block:'start'});break
 case 'zoom':{let big=$('.proof').classList.toggle('large');btn.textContent=big?'Adatta':'Ingrandisci';scaleDocs();break}
 case 'slot':{let q=btn.dataset.when;for(let b of $$('.slotgrid button'))b.setAttribute('aria-pressed',String(b===btn));$('#job').elements.proposal.value=q;data.draft.proposal=q;data.draft.ready=false;persist();break}
 case 'unslot':{const q=btn.dataset.when;if(available(q)){data.slots=data.slots.filter(s=>s!==q);persist();render(false);toast('Fascia ritirata dalla demo.')}break}
 }
}
document.addEventListener('click',ev=>{
 let a=ev.target.closest('a[href^="#"]'),btn=ev.target.closest('[data-act]')
 if(btn?.dataset.act!=='menu')closeMenu()
 if(a){if(panel.open)panel.close();if(a.classList.contains('skip')){ev.preventDefault();$('#contenuto').focus();return}if(a.hash===location.hash){ev.preventDefault();render()}return}
 if(btn){const [action,value]=btn.dataset.act.split(':');command(action,value,btn)}
})
document.addEventListener('keydown',ev=>{if(ev.key==='Escape')closeMenu()})
document.addEventListener('input',ev=>{
 let f=ev.target.form
 if(ev.target.type==='range'){let el=ev.target;el.closest('.camera').style.setProperty('--at',el.value+'%');el.setAttribute('aria-valuetext',el.value+' per cento foto a colori');el.parentElement.querySelector('.lt').style.opacity=el.value<30?'0':'1';el.parentElement.querySelector('.rt').style.opacity=el.value>70?'0':'1';return}
 if(f?.id==='job'&&ev.target.type!=='file'){
 data.draft[ev.target.name]=ev.target.value;data.draft.ready=false;persist()
 if(ev.target.name==='kind')$('#pack').hidden=ev.target.value!=='vision'
 }
 if(f?.id==='invoice')updateCalc(f)
})
document.addEventListener('change',ev=>{
 if(ev.target.id==='pic')readFile(ev.target.files[0])
 if(ev.target.name==='switch')goto(page+'/'+ev.target.value)
})
document.addEventListener('submit',ev=>{
 ev.preventDefault();const f=ev.target
 if(filePending)return showErr('Attendi che la foto appaia nel modulo.')
 if($('#error'))$('#error').hidden=true
 forms[f.id]?.(values(f),f)
})
window.addEventListener('hashchange',()=>render())
render()

