
'use strict'
const visionHost=document.documentElement.dataset.brand==='vision'
const linksWeb={home:'https://www.mainettisolution.ch/',vision:'https://www.mainettivision.ch/'}
const agency={home:'Mainetti Solution',vision:'Mainetti Vision'}
const mailboxes={home:'info@mainettisolution.ch',vision:'info@mainettivision.ch'}
function inquiry(){
 const pack=packs.find(t=>t[0]===arg)?.[0]
 const key=pack||arg==='vision'?'vision':types[arg]?arg:arg==='rapporto'?'tetto':visionHost?'vision':'stabile'
 const v=key==='vision'
 return `<section class="page"><div class="wrap narrow"><div class="intro"><div class="between"><a class="back" href="#${v?'vision':'home'}">${v?agency.vision:agency.home}</a>${link('contatti','Tutti i contatti','compact line')}</div><h1>${v?'Richiedi un’ispezione':'Richiedi un intervento'}</h1></div>
 <form class="sheet stack" id="contactForm" autocomplete="on"><p>Descrivi il lavoro e indica la località. Scegli poi se scriverci via email o WhatsApp. Ti confermiamo noi data e costi.</p>
 <div class="formgrid">${select('kind','Servizio',types,key,'full')}<div class="full" id="visPack" ${v?'':'hidden'}>${select('pack','Pacchetto Vision',{'':'Da valutare',...opt(packs.map(p=>p[0]))},pack||'')}</div>${field('customer','Nome e cognome','','autocomplete="name" maxlength="90" required')}${field('town','Località','','placeholder="Es. Bellinzona" maxlength="80" required')}${ta('description','Come possiamo aiutarti?',arg==='rapporto'?'Ho già un rapporto Mainetti Vision. Vorrei un preventivo per ':'')}${field('when','Disponibilità (facoltativa)','','placeholder="Es. mercoledì mattina" maxlength="100"','full')}</div>
 ${callout('Il modulo prepara solo il messaggio. Se vuoi aggiungere una foto, allegala in WhatsApp o nella tua app di posta prima di premere Invia. Non salire sul tetto e non aprire quadri elettrici per scattarla.')}
 <p class="small" id="sendTo">Email: ${v?mailboxes.vision:mailboxes.home}</p>${err}${submit('Prepara il messaggio')}
 <small>Le informazioni non sono inviate da questa pagina. Per completare la richiesta, invia il messaggio nell’app che scegli. Nessuna prenotazione automatica.</small></form></div></section>`
}
function prepareReal(v){
 if(!v.customer||!v.town||v.description.length<5)return showErr('Completa il nome, la località e la descrizione.')
 let target=v.kind==='vision'?'vision':'home',email=mailboxes[target],title=types[v.kind]+(target==='vision'&&v.pack?' · '+v.pack:'')
 let body=`Buongiorno ${agency[target]},\n\nvorrei richiedere un intervento a ${v.town}.\nServizio: ${title}\n${v.description}${v.when?'\nDisponibilità: '+v.when:''}\n\nPotete indicarmi disponibilità e costi?\nGrazie,\n${v.customer}`
 modal('Controlla il messaggio',`<div class="cluster"><b>${agency[target]} · ${email}</b><p style="white-space:pre-line;overflow-wrap:anywhere">${e(body)}</p></div>${callout('Non è ancora stato inviato nulla. Apri l’app, allega eventuali foto e conferma lì l’invio.')}<div class="actions"><a class="btn primary" href="mailto:${email}?subject=${encodeURIComponent('Richiesta: '+title)}&amp;body=${encodeURIComponent(body)}">Apri email</a><a class="btn line" target="_blank" rel="noopener noreferrer" href="https://wa.me/41786622588?text=${encodeURIComponent(body)}">Apri WhatsApp</a>${act('close','Modifica')}</div><small>Se l’app non si apre, copia il testo e scrivi a ${email}.</small>`)
}
function contacts(){
 return `<section class="wrap space stack introtext"><div class="eyebrow">Cresciano · Ticino</div><h1>Parliamone.</h1><p class="lead">Da dove cominciamo? Scegli a chi scrivere o mandaci una foto su WhatsApp.</p><div class="pair">${[false,true].map(v=>`<div class="sheet stack">${brand(v)}<h3>${v?'Ispezioni aeree e termografia':'Guasti e manutenzione'}</h3><a class="link filename" href="mailto:${v?mailboxes.vision:mailboxes.home}">${v?mailboxes.vision:mailboxes.home}</a>${link(v?'scrivi/vision':'scrivi/stabile',v?'Richiedi un’ispezione':'Segnala un guasto',v?'':'primary')}</div>`).join('')}</div><div class="between shade"><div><b>+41 78 662 25 88</b><p class="small">Per località, foto e informazioni sull’intervento.</p></div><a class="btn" href="https://wa.me/41786622588" rel="noopener noreferrer" target="_blank">Apri WhatsApp</a></div><p class="small">Mainetti Solution · Via Cantonale 90 · 6705 Cresciano TI</p></section>`
}
function accessChoice(){
 return pageWrap(`${head('Area clienti','',visionHost?'vision':'home',visionHost?agency.vision:agency.home).replace(/<span class="tag sky">.*?<\/span>/,'')}<section class="sheet stack"><h2>Hai già un accesso?</h2><p>Usa il collegamento ricevuto con il tuo invito oppure apri il servizio abilitato. Alcuni accessi richiedono un’autorizzazione.</p><div class="actions"><a class="btn" href="https://mservice.mainettisolution.ch/">M Service</a><a class="btn line" href="https://gestionale.mainettisolution.ch/">M Center</a></div><div class="rule cluster"><h3>Non hai un account?</h3><p>Per chiedere un intervento non serve registrarsi.</p>${link('scrivi/'+(visionHost?'vision':'stabile'),'Contattaci','primary')}</div></section><div class="pad"><p>Vuoi solo vedere come funziona?</p><a class="link" href="#clienti">Apri la simulazione cliente</a></div>`)
}
function webRouting(){
 const test=['app','immobile','impresa','insieme','calendario','richiesta','service','center','spese','clienti','ricevuta','fattura'].includes(page)
 if(test&&page!=='impresa'){
 let b=document.createElement('div')
 b.className='demo-banner';b.innerHTML='<div class="wrap between"><span>Demo · usa dati fittizi. Nessun invio.</span><a href="#contatti">Contatti reali</a></div>'
 $('#contenuto').prepend(b)
 }
 document.querySelectorAll('a[href^="#"]').forEach(a=>{
  let route=a.getAttribute('href').slice(1)
  if(visionHost&&['home','home/servizi'].includes(route))a.href=linksWeb.home+(route==='home'?'':'#home/servizi')
  if(!visionHost&&route==='vision')a.href=linksWeb.vision
 })
}
document.addEventListener('change',ev=>{
 const k=ev.target;if(k.name==='kind'&&k.form?.id==='contactForm'){
 const v=k.value==='vision';$('#visPack').hidden=!v;$('#sendTo').textContent='Email: '+(v?mailboxes.vision:mailboxes.home)
 }
})

