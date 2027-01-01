
'use strict'
function twoWays(){
 return `<div class="appGrid journeys">
 <article class="sheet stack"><div class="between"><span class="glyph mint">${icon('house',27)}</span><b>M Service</b></div>
 <h2>Ho un immobile</h2><p>Un guasto, una scadenza, il rapporto di un tecnico. Trova tutto nella scheda della casa o dell’appartamento, senza cercare fra email e messaggi.</p>
 ${splitList(['Apri un ticket con foto e segui la riparazione.','Ritrova le date e chi ha eseguito i lavori.','Conserva rapporti, manuali e garanzie.'])}
 ${link('immobile','Prova M Service','','house')}</article>
 <article class="sheet stack"><div class="between"><span class="glyph blue">${icon('doc',27)}</span><b>M Center</b></div>
 <h2>Ho un’impresa</h2><p>Gestisci i clienti, prepara preventivi e fatture e tieni sotto controllo incassi e spese. Puoi partire anche senza M Service.</p>
 <div class="subapp"><h3>${icon('wallet',20)} M Spese · dal telefono</h3><p>Fotografi lo scontrino o carichi un PDF. Lo ritrovi in M Center tra le spese da verificare.</p><a href="#spese" class="link">Prova a caricare una spesa</a></div>
 ${link('impresa','Prova M Center','','doc')}</article>
 </div>`
}
function demoSection(){return `<section class="mist space"><div class="wrap stack"><span class="eyebrow">App per immobili e imprese</span>${twoWays()}<a class="link" href="#insieme">Segui i lavori con una squadra? Scopri come unire le due app</a></div></section>`}
function apps(){return `<section class="mist space"><div class="wrap stack introtext"><span class="eyebrow">Le app Mainetti</span><h1>Cosa vuoi gestire?</h1>${twoWays()}</div></section>
 <section class="dark pad"><div class="wrap split"><div class="stack"><span class="label">M Service + M Center</span><h2>Coordini anche chi esegue i lavori?</h2><p class="lead">Pianifica le uscite, assegna gli interventi ai tecnici e passa le ore alla segreteria per la fatturazione.</p>${link('insieme','Prova il percorso combinato','primary')}</div><div class="deskExample">${example('service')}</div></div></section>`}
function ownerApp(j){
 let sel=['ticket','storia','file'].includes(arg)?arg:'ticket'
 let history=`<div class="stack"><div class="between"><h3>Ultimi interventi</h3><span class="tag sky">Esempio</span></div><ol class="progress">
 ${data.jobs.filter(x=>x.stage>=1&&x.town.toLowerCase()==='cresciano').map(t=>`<li class="now">${e(visit(t))}<p>${e(t.work||types[t.kind])}</p><a class="link" href="#clienti/${t.id}">Vedi pratica ${t.id}</a></li>`).join('')}
 <li class="past">18.11.2026 · Mainetti Solution<p>Grondaia lato giardino pulita e raccordo controllato.</p>${act('oldjob','Apri il bollettino')}</li><li class="past">16.11.2026 · Mainetti Vision<p>Ispezione della copertura con drone.</p>${act('report','Leggi il rapporto')}</li><li class="past">14.11.2026 · Segnalazione<p>Macchia di umidità in mansarda dopo la pioggia.</p></li></ol></div>`
 let docs=`<div class="cluster"><h3>Documenti dell’immobile</h3><p class="small">Apri i documenti di esempio o aggiungi un file solo per questa sessione.</p>${act('report','Rapporto di ispezione','btn line','doc')}${act('oldjob','Bollettino di lavoro','btn line','doc')}${act('photo','Foto della copertura','btn line','camera')}${uploadLocal('house','Aggiungi foto o PDF')}<div id="shelf" class="cluster">${shelf()}</div></div>`
 let tickets=`<div class="cluster"><div class="between"><h3>Ticket e richieste</h3>${link('richiesta/tetto','Nuovo ticket','compact','plus')}</div>${data.jobs.filter(t=>t.town.toLowerCase()==='cresciano').map(t=>`<a class="ticket" href="#clienti/${t.id}"><span class="tag ${t.stage>1?'ok':'warn'}">${stageClient(t)}</span><strong>${types[t.kind]} · ${t.id}</strong><p class="small">${e(t.description)}</p><span class="link">Segui la pratica</span></a>`).join('')}<a class="ticket" href="#immobile/storia"><span class="tag ok">Risolto</span><strong>Grondaia lato giardino</strong><p class="small">18.11.2026 · Mansarda</p><span class="link">Rivedi lo storico</span></a></div>`
 return pageWrap(`${head('M Service','Dalla segnalazione alla manutenzione, tutto quello che succede nel tuo immobile.','app','Le app')}<div class="sheet stack"><div class="between"><span class="mark">${icon('house')}Casa a Cresciano</span><span class="tag ok">Esempio</span></div><div><h2>È tornata la perdita dal tetto?</h2><p style="margin-top:10px">Nello storico trovi chi è intervenuto l’ultima volta. Nei file hai già il bollettino e le immagini del tetto.</p></div>
 <nav class="officeNav" aria-label="Scheda immobile">${[['ticket','Ticket'],['storia','Cronologia'],['file','File']].map(([k,t])=>`<a href="#immobile/${k}" class="${sel===k?'on':''}">${t}</a>`).join('')}</nav>${sel==='file'?docs:sel==='storia'?history:tickets}</div><div class="pad"><a href="#insieme" class="link">Gestisci anche una squadra? Unisci M Service e M Center</a></div>`)
}
function companyApp(j){
 return pageWrap(`<div class="intro"><div class="between"><a href="#app" class="back">Le app</a><span class="tag sky">Per le imprese</span></div><div class="cluster"><h1>M Center</h1><p>Clienti, preventivi, fatture e spese, anche senza M Service.</p></div></div><div class="sheet stack" style="border-left:4px solid #b81639"><span class="caps">Apri il tuo account</span><h2>15 giorni senza carta</h2><p>Parti con un archivio vuoto. Alla fine della prova scegli se abbonarti.</p><p><strong>M Center</strong> · CHF 29 al mese o 290 all’anno<br><strong>Con M Service Professionale</strong> · CHF 49 al mese o 490 all’anno</p><p class="small">5 posti inclusi. Dal sesto, CHF 5 al mese o CHF 50 all’anno per posto.</p><div class="actions"><a class="btn" style="background:#b81639;color:white" href="https://mservice.mainettisolution.ch/identity/mcenter/register?lang=it">Prova gratis per 15 giorni</a><a href="https://gestionale.mainettisolution.ch/" class="btn line">Accedi</a></div></div><div class="sheet stack" style="margin-top:22px"><span class="caps">Demo · solo dati fittizi, nessun invio</span><h2>Una fattura pronta da presentare.</h2><p>Apri la lettera e la fattura oppure cambia ore, prezzi e trasferte in una bozza. Nessun documento viene emesso.</p><div class="shade between"><div><strong>Anna Esempio</strong><p class="small">Manutenzione · Cresciano</p></div><b>CHF 205.00</b></div><div class="actions">${link('fattura/esempio','Vedi lettera e fattura','','doc')}${act('closedJob','Modifica una bozza','btn line')}</div>
 <div class="subapp cluster"><div class="mark">${icon('wallet')}M Spese · complemento per il telefono</div><h3>Lo scontrino è ancora in tasca?</h3><p>Scatta una foto o carica il PDF dal telefono. In M Center lo ritrovi tra le spese da verificare, senza aggiungerlo alla fattura del cliente.</p><div class="actions">${link('spese/'+j.id,'Carica una spesa','line compact','camera')}<a class="link" href="#center/${j.id}/spese">Controlla le spese</a></div></div></div>
 <div class="pad stack"><h3>Devi anche organizzare il personale?</h3><p>Abbina M Service per passare dalla pianificazione della squadra al bollettino di lavoro.</p>${link('insieme','Scopri come lavorano insieme','line')}</div>`)
}
function teamApp(j){
 const assigned=j.technician||'Da assegnare'
 return pageWrap(`${head('M Service + M Center','Dalla richiesta sull’immobile alla fattura, con un compito diverso per ciascun ruolo.','app','Le app')}
 <div class="stack"><div class="sheet stack"><div class="between"><span class="tag warn">${j.id} · ${stages[j.stage]}</span><b>${e(j.town)}</b></div><h2>${types[j.kind]}</h2><p>${e(j.description)}</p>
 <div class="cluster rule"><span class="caps">Titolare · M Service</span><h3>Assegna il lavoro</h3>${j.stage<2?select('tech','Tecnico di esempio',{'':'Da assegnare','Luca':'Luca','Sara':'Sara'},j.technician||''):`<b>${e(j.technician||'Intervento concluso')}</b>`}<div class="actions">${link('service/'+j.id,j.stage?'Vedi intervento':'Pianifica la visita','compact','cal')}${link('calendario','Disponibilità','compact line')}</div></div>
 <div class="cluster rule"><span class="caps">Tecnico · M Service</span><h3 id="techLabel">${e(assigned)}</h3><p>${visit(j)?e(visit(j)):'Visita da concordare'}. Il tecnico vede il lavoro assegnato e annota ore e trasferte. Non gli servono i dati contabili.</p>${link('service/'+j.id,j.stage>1?'Consulta il bollettino':'Apri intervento','line compact')}</div>
 <div class="cluster rule"><span class="caps">Segreteria · M Center</span><h3>${j.stage<2?'In attesa del bollettino':'Controlla la bozza'}</h3><p>La segreteria riprende le ore registrate, il titolare controlla gli importi. Il cliente vede solo i documenti condivisi.</p>${link('center/'+j.id,'Apri M Center','line compact')}</div></div>
 ${callout('Ruoli e pianificazione sono simulati per mostrare il percorso. Nessuna assegnazione o notifica reale.')}</div>`)
}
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

