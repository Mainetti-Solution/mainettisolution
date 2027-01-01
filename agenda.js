
'use strict';
const shifts={'Mattina':'08:00 – 12:00','Pomeriggio':'13:00 – 17:00','Sera':'17:00 – 19:00'}
const slotName=s=>s?day(s.slice(0,10))+' · '+shifts[s.slice(11)]:'Da concordare'
const dayPlus=n=>{let t=new Date(today()+'T12:00Z');t.setUTCDate(t.getUTCDate()+n);return t.toISOString().slice(0,10)}
function firstSlots(){
 const out=[]
 for(let i=1;out.length<4;i++){
 let d=dayPlus(i);if([0,6].includes(new Date(d+'T12:00Z').getUTCDay()))continue
 out.push(d+'|'+(out.length%2?'Pomeriggio':'Mattina'))}
 return out
}
function available(s,own=''){
 return s&&s.slice(0,10)>today()&&data.slots.includes(s)&&!data.jobs.some(t=>t.id!==own&&t.stage>0&&t.date+'|'+t.slot===s)
}
function pickDate(d){
 const free=data.slots.filter(s=>available(s))
 const dayLabel=s=>new Intl.DateTimeFormat('it-CH',{weekday:'short',day:'numeric',month:'short'}).format(new Date(s.slice(0,10)+'T12:00:00'))
 return `<section class="full cluster pick"><h3>Proponi un appuntamento</h3><p class="small">${free.length?'Scegli una delle disponibilità di prova. La data sarà valida solo dopo la conferma del tecnico.':'Nessuna fascia pubblicata. Il tecnico ti proporrà una data.'}</p>
 <div class="slotgrid">${free.map(s=>`<button type="button" data-act="slot" data-when="${e(s)}" aria-pressed="${d.proposal===s}"><b>${dayLabel(s)}</b><span>${shifts[s.slice(11)]}</span></button>`).join('')}<button type="button" data-act="slot" data-when="" aria-pressed="${!free.includes(d.proposal)}">Da concordare</button></div><input type="hidden" name="proposal" value="${e(free.includes(d.proposal)?d.proposal:'')}"></section>`
}
function scheduleEditor(){
 const list=data.slots.filter(s=>s.slice(0,10)>today())
 return pageWrap(`${head('Disponibilità','Apri una fascia alla volta per la prova. Nessun collegamento al calendario personale.','service','M Service')}
 <form class="sheet stack" id="slots"><h2>Offri un appuntamento</h2><div class="formgrid">${field('date','Giorno',dayPlus(1),`type="date" min="${dayPlus(1)}" required`)}${select('slot','Fascia',shifts,'Mattina')}</div>${err}${submit('Aggiungi fascia','plus')}</form>
 <section class="sheet stack" style="margin-top:18px"><h2>Fasce offerte</h2><p class="small">Solo le fasce libere compaiono nel modulo. La richiesta non blocca il posto: sei tu a confermare.</p>${list.map(s=>`<div class="between rule"><div><b>${slotName(s)}</b><p class="small">${available(s)?'Disponibile':'Confermata · non visibile nel modulo'}</p></div>${available(s)?`<button data-act="unslot" data-when="${e(s)}" class="btn compact line" aria-label="Ritira ${e(slotName(s))}">Ritira</button>`:''}</div>`).join('')||'<p>Nessuna fascia disponibile.</p>'}${link('richiesta','Prova come cliente','primary')}${link('service','Torna alle visite','line')}</section>`)
}
function addSlot(v){
 const s=v.date+'|'+v.slot
 if(v.date<=today()||!shifts[v.slot])return showErr('Scegli una data futura.')
 if(data.slots.includes(s))return showErr('La fascia è già presente.')
 data.slots.push(s);data.slots.sort();persist();render(false);toast('Fascia aggiunta al calendario di prova.')
}
function planFields(j){
 let wanted=j.date?j.date+'|'+j.slot:j.proposal
 const list=data.slots.filter(s=>available(s,j.id)||j.stage===1&&s===wanted)
 const options=Object.fromEntries(list.map(s=>[s,slotName(s)]))
 return `<div class="cluster">${j.proposal?`<div class="safe">${icon('cal')}<span>Proposta: <b>${slotName(j.proposal)}</b>${!list.includes(j.proposal)?' · non più disponibile':''}</span></div>`:''}${list.length?select('choice','Appuntamento da confermare',{'':'Scegli una fascia',...options},list.includes(wanted)?wanted:''):'<p>Aggiungi prima una disponibilità.</p>'}<a href="#calendario" class="link">Gestisci disponibilità</a></div>`
}

