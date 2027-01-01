
'use strict'
function twoWays(){
 return `<div class="appGrid journeys">
 <article class="sheet stack"><div class="between"><span class="glyph mint">${icon('house',27)}</span><b>M Service</b></div>
 <h2>Gestisco immobili</h2><p>Tieni in ordine manutenzioni e guasti di casa. Se lavori per una ditta, organizza la squadra e gli interventi dei clienti.</p>
 ${splitList(['Apri un ticket con foto e segui la riparazione.','Ritrova le date e chi ha eseguito i lavori.','Conserva rapporti, manuali e garanzie.'])}
 ${link('immobile','Guarda M Service','','house')}</article>
 <article class="sheet stack"><div class="between"><span class="glyph blue">${icon('doc',27)}</span><b>M Center</b></div>
 <h2>Gestisco un’impresa</h2><p>Gestisci i clienti, prepara preventivi e fatture e tieni sotto controllo incassi e spese. Puoi partire anche senza M Service.</p>
 <div class="subapp"><h3>${icon('wallet',20)} M Spese · dal telefono</h3><p>Fotografi lo scontrino o carichi un PDF. Lo ritrovi in M Center tra le spese da verificare.</p></div>
 ${link('impresa','Guarda M Center','','doc')}</article>
 </div>`
}
function demoSection(){return `<section class="mist space"><div class="wrap stack"><span class="eyebrow">App per immobili e imprese</span>${twoWays()}<a class="link" href="#insieme">Segui i lavori con una squadra? Scopri come unire le due app</a></div></section>`}
function apps(){return `<section class="mist space"><div class="wrap stack introtext"><span class="eyebrow">Le app Mainetti</span><h1>Cosa vuoi gestire?</h1><div class="mc-doc"><div><strong>Come funzionano M Service e M Center</strong><p>Chi fa cosa, dalla segnalazione del cliente alla fattura. Un esempio in tre pagine.</p></div><a class="btn" href="M-Service-e-M-Center-Come-funzionano.pdf?v=2" target="_blank" rel="noopener">Apri la guida in PDF <span aria-hidden="true">↗</span></a></div>${twoWays()}</div></section>
 <section class="dark pad"><div class="wrap split"><div class="stack"><span class="label">M Service + M Center</span><h2>Coordini anche chi esegue i lavori?</h2><p class="lead">Pianifica le uscite, assegna gli interventi ai tecnici e passa le ore alla segreteria per la fatturazione.</p>${link('insieme','Guarda le due app insieme','primary')}</div><a href="#insieme" aria-label="Apri la panoramica delle due app"><img src="ms-panoramica.jpg" alt="M Service Professionale con incarichi di esempio" style="width:100%;border-radius:14px"></a></div></section>`}
const galleryData={
 service:{name:'M Service',intro:'Dalla segnalazione alla visita del tecnico.',note:'Qui vedi la vista Professionale di una ditta di manutenzione. Se gestisci casa tua, il piano Base resta gratuito e puoi aggiungere i moduli che ti servono.',items:[
 ['ms-panoramica','Panoramica','Distingui subito gli interventi urgenti da quelli già pianificati.'],
 ['ms-elenco','Agenda','Controlla orario, indirizzo e tecnico assegnato per ogni visita.'],
 ['ms-ticket','Ticket','Apri la segnalazione per trovare le foto, cambiare appuntamento o assegnare un tecnico.']]},
 center:{name:'M Center',intro:'Dalla rubrica clienti alla fattura.',note:'Gestisci preventivi, fatture e spese anche senza M Service. Con M Spese puoi caricare un giustificativo dal telefono.',items:[
 ['mc-riepilogo','Riepilogo','Vedi quanto devi ancora incassare e quali fatture sono scadute.'],
 ['mc-clienti','Clienti','Cerca una ditta o una persona e ritrova i suoi recapiti.'],
 ['mc-fattura','Fattura','Controlla le ore, la tariffa e il totale prima di salvare la fattura.']]},
 both:{name:'M Service + M Center',intro:'Un intervento, dalla visita alla fattura.',note:'Lo Studio Tiglio chiede un controllo del climatizzatore. Segui il lavoro tra le due app, senza inserire due volte gli stessi dati.',items:[
 ['ms-elenco','1. Pianifica la visita','In M Service il tecnico vede l’appuntamento di lunedì alle 8:30.'],
 ['ms-ticket','2. Gestisci il ticket','Al termine il tecnico chiude il ticket con il bollettino da fatturare.'],
 ['mc-fattura','3. Controlla la fattura','In M Center verifichi la bozza e decidi quando emettere la fattura.']]}
}
galleryData.paper={name:'M Center',items:[
 ['mc-lettera','Lettera di accompagnamento','La lettera riepiloga l’intervento, l’importo da pagare e la scadenza.'],
 ['mc-stampa','Fattura stampata','FAT041 · Verifica dell’impianto di climatizzazione · CHF 205.39, IVA inclusa.']
]};
function printExample(){
 const thumbs=galleryData.paper.items.map(([file,label],i)=>'<button class="pv-sheet" type="button" aria-haspopup="dialog" aria-label="Ingrandisci: '+label+'" data-gallery="paper" data-index="'+i+'"><img alt="" width="1241" height="1754" src="'+file+'.jpg"><span>'+(i===0?'Lettera':'Fattura')+' <span aria-hidden="true">↗</span></span></button>').join('');
 return '<section class="pv-paper" aria-labelledby="pv-paper-h"><div><div class="pv-tag">Facsimile · 2 pagine A4</div><h2 id="pv-paper-h">Cosa riceve il cliente</h2><p>Guarda la lettera di accompagnamento e la fattura per il controllo del climatizzatore di Studio Tiglio.</p><a class="btn" href="mc-facsimile.pdf" target="_blank" rel="noopener" aria-label="Apri il facsimile in PDF, in una nuova scheda">Apri il facsimile in PDF <span aria-hidden="true">↗</span></a><p class="small">Dati fittizi, senza cedola di pagamento.</p></div><div class="pv-pages">'+thumbs+'</div></section>';
}
function showcase(kind){
 const g=galleryData[kind],ms=kind==='service',both=kind==='both';
 const url=ms?'https://mservice.mainettisolution.ch/':'https://mservice.mainettisolution.ch/identity/mcenter/register?lang=it';
 const pricing=ms?'Base gratuita per privati. Professionale per ditte: CHF 29 al mese o 290 all’anno.':both?'Pacchetto completo: CHF 49 al mese o 490 all’anno.':'M Center: CHF 29 al mese o 290 all’anno. Con M Service Professionale: CHF 49 al mese o 490 all’anno.';
 const guide=ms?'Scegli “Registrati”, poi indica se gestisci un immobile o una ditta.':both?'Seleziona “M Center + M Service” nel modulo.':'Scegli il piano e conferma la tua email.';
 return '<section class="wrap preview-page '+kind+'"><a class="back" href="#app">Le app</a><header class="pv-head"><div><h1>'+g.name+'</h1><h2>'+g.intro+'</h2></div><p>'+g.note+'</p></header><div class="pv-caption">Schermate reali con dati di esempio. Seleziona un’immagine per ingrandirla.</div><div class="pv-grid">'+g.items.map(([file,heading,desc],i)=>'<button type="button" class="pv-card" data-gallery="'+kind+'" data-index="'+i+'" aria-haspopup="dialog" aria-label="Ingrandisci: '+heading+'"><span class="pv-img"><img src="'+file+'.jpg" alt="'+heading+' di '+g.name+'"><span aria-hidden="true">↗</span></span><strong>'+heading+'</strong><span class="pv-desc">'+desc+'</span></button>').join('')+'</div>'+(kind==='center'?printExample():'')+'<div class="pv-cta"><div><h2>15 giorni senza carta</h2><p>'+pricing+'</p><p class="small">Per le ditte: 5 posti inclusi. Dal sesto, CHF 5 al mese o CHF 50 all’anno per posto.</p></div><div><a class="btn" href="'+url+'">Prova gratis per 15 giorni</a><p class="small">'+guide+'</p><a class="link" href="'+(ms?url:'https://gestionale.mainettisolution.ch/')+'">Hai già un account? Accedi</a></div></div><div class="pv-switch"><a href="M-Service-e-M-Center-Come-funzionano.pdf?v=2" target="_blank" rel="noopener">Come funzionano le due app (PDF)</a>'+(both?'<a href="#immobile">M Service</a><a href="#impresa">M Center</a>':'<a href="#insieme">Scopri le due app insieme</a><a href="#'+(ms?'impresa':'immobile')+'">Guarda '+(ms?'M Center':'M Service')+'</a>')+'</div></section>'
}
function ownerApp(){return showcase('service')}
function companyApp(){return showcase('center')}
function teamApp(){return showcase('both')}
function openGallery(kind,i){
 const g=galleryData[kind];if(!g?.items||!g.items[i])return
 const [file,heading,desc]=g.items[i];
 const dlg=document.getElementById('panel');
 dlg.classList.add('pv-dialog');
 dlg.innerHTML='<div class="hd"><h2 id="panel-title">'+heading+'</h2><button type="button" class="close" aria-label="Chiudi" data-dismiss-pv>'+icon('x')+'</button></div><div class="pv-window"><img src="'+file+'.jpg" alt="'+heading+' di '+g.name+'"></div><div class="pv-controls"><button type="button" aria-label="Precedente" data-prev-pv>‹</button><button type="button" data-zoom-pv aria-pressed="false">Ingrandisci</button><span>'+(i+1)+' / '+g.items.length+'</span><button type="button" aria-label="Successiva" data-next-pv>›</button></div><p class="small">'+desc+'</p>';
 const move=delta=>{openGallery(kind,(i+delta+g.items.length)%g.items.length);dlg.querySelector(delta===1?'[data-next-pv]':'[data-prev-pv]').focus()};
 dlg.querySelector('[data-dismiss-pv]').onclick=()=>dlg.close();
 dlg.querySelector('[data-prev-pv]').onclick=()=>move(-1);dlg.querySelector('[data-next-pv]').onclick=()=>move(1);
 const zoom=dlg.querySelector('[data-zoom-pv]'),frame=dlg.querySelector('.pv-window');
 zoom.onclick=()=>{const big=frame.classList.toggle('expanded');zoom.textContent=big?'Riduci':'Ingrandisci';zoom.setAttribute('aria-pressed',String(big));frame.scrollLeft=frame.scrollTop=0};
 frame.querySelector('img').onclick=()=>zoom.click();
 dlg.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();move(e.key==='ArrowRight'?1:-1)}};
 if(!dlg.open){dlg.addEventListener('close',()=>{dlg.classList.remove('pv-dialog');dlg.onkeydown=null},{once:true});dlg.showModal()}
 dlg.scrollTop=0;
}
document.addEventListener('click',ev=>{const b=ev.target.closest('button[data-gallery]');if(b)openGallery(b.dataset.gallery,Number(b.dataset.index))});
const localDocs=new Map()
function uploadLocal(mode,label){return `<div><label class="upload">${icon('plus')}${label}<input type="file" data-file="${mode}" accept="${mode==='house'?'image/jpeg,image/webp,image/png,':''}application/pdf"></label><small>Max 12 MB. Solo in questa scheda fino alla ricarica.</small></div>`}
function fileBtn(k){const item=localDocs.get(k);return item?`<div class="between"><a class="link filename" rel="noopener" target="_blank" href="${item.url}">${icon('doc')}${e(item.name)}</a>${item.type==='house'?act('delDoc:'+k,'Rimuovi'):''}</div>`:''}
function shelf(){return [...localDocs].filter(([,x])=>x.type==='house').map(([k])=>fileBtn(k)).join('')}
function dropDoc(k){if(localDocs.has(k)){URL.revokeObjectURL(localDocs.get(k).url);localDocs.delete(k)}}
let selectedPDF='',serial=0
document.addEventListener('change',ev=>{
 const x=ev.target
 if(x.name==='tech'&&page==='insieme'){cur().technician=x.value;persist();$('#techLabel').textContent=x.value||'Da assegnare';toast('Assegnazione di prova aggiornata.');return}
 if(!x.dataset.file)return
 const f=x.files[0];if(!f)return
 if(f.size>12*1024*1024||!['application/pdf','image/jpeg','image/png','image/webp'].includes(f.type)||(x.dataset.file==='expense'&&f.type!=='application/pdf')){x.value='';toast('Controlla il formato e il limite di 12 MB.');return}
 const k=Date.now()+'-'+(++serial)
 localDocs.set(k,{url:URL.createObjectURL(f),name:f.name,type:x.dataset.file})
 if(x.dataset.file==='house')$('#shelf').innerHTML=shelf()
 else {dropDoc(selectedPDF);selectedPDF=k;$('#pdfExpense').innerHTML=fileBtn(k)+act('delReceipt','Togli PDF')}
 x.value=''
})

