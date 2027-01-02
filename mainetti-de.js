'use strict';
const MainettiLanguage = (() => {
 const locale=document.documentElement.lang.slice(0,2), names={it:'Italiano',de:'Deutsch',fr:'Français',en:'English'};
 const messages={it:'Cambia lingua',de:'Sprache wechseln',fr:'Changer de langue',en:'Change language'};
 const allowed=code=>Object.hasOwn(names,code);
 const entry=code=>code==='it'?'index.html':code+'.html';
 const current=new URL(location.href);
 const langParam=current.searchParams.get('lang');
 const makeLink=code=>{
   const url=new URL(entry(code),current);
   url.search=current.search;url.searchParams.delete('lang');
   url.hash=current.hash;
   return url.href;
 };
 const memory='mainetti.web.lang.v1';
 let preferred='';
 try {preferred=localStorage.getItem(memory)||''}catch{}
 const auto=allowed(langParam)?langParam:(locale==='it' && !/index\.html$/i.test(current.pathname)&&allowed(preferred)?preferred:locale);
 if(auto!==locale){
   location.replace(makeLink(auto));
 } else {
   try {localStorage.setItem(memory,locale)} catch{}
   if(langParam!==null && current.protocol!=='file:'){
    current.searchParams.delete('lang');history.replaceState(history.state,'',current.href);
   }
 }
 const pick=()=>'<label class="site-language"><span aria-hidden="true">'+locale.toUpperCase()+'</span><svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16"><path d="m4 6 4 4 4-4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" fill="none"/></svg><select data-locale aria-label="'+messages[locale]+'">'+Object.entries(names).map(([code,name])=>'<option lang="'+code+'" value="'+code+'"'+(code===locale?' selected':'')+'>'+name+'</option>').join('')+'</select></label>';
 document.addEventListener('change',ev=>{
  const selector=ev.target;
  if(!selector.matches('select[data-locale]')||!allowed(selector.value)||selector.value===locale)return;
  const code=selector.value;
  selector.value=locale;
  const url=new URL(makeLink(code));url.hash=location.hash;
  location.assign(url.href)
 });
 function cross(text){
   const brand=document.documentElement.dataset.brand;
   const other=brand==='vision'?'solution':'vision';
   const host='https://www.mainetti'+other+'.ch/';
   if(!text.startsWith(host))return text;
   const dest=location.protocol==='file:'||['localhost','127.0.0.1'].includes(location.hostname)?new URL('../'+other+'/',location.href).href:host;
   return dest+entry(locale)+text.slice(host.length)
 }
 return {pick,cross,locale};
})();

;
'use strict';
// Stampa M Center, prova isolata senza anagrafiche o funzioni di pagamento.
function getHtmlPagina(tipoDoc, datiDoc, cliente, vociChunk, numeroPagina, totalePagine, logoImg, scadenza, totaliFinali = null) {
    
    const isPrimaPagina = numeroPagina === 1;
    const isUltimaPagina = totaliFinali !== null;
    const titoloDoc = tipoDoc === 'fattura' ? 'RECHNUNG' : 'OFFERTE';
    const coloreAccento = '#cc0000';

    // --- 1. HEADER (Diverso tra pag 1 e successive) ---
    let headerHtml = '';
    
    if (isPrimaPagina) {
        const logoHtml = (logoImg && logoImg.naturalHeight !== 0) 
            ? `<img src="${mcEscape(logoImg.src)}" style="height: 80px; width: auto; max-width: 250px; display: block;" alt="Logo">`
            : `<h2 style="color:#000; margin:0;">${mcEscape(AZIENDA_INFO.nome)}</h2>`;

        headerHtml = `
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 30px; border-bottom: 2px solid ${coloreAccento};">
            <tr>
                <td style="vertical-align: top; padding-bottom: 15px; width: 50%;">
                    ${logoHtml}
                </td>
                <td style="vertical-align: top; padding-bottom: 15px; text-align: right; width: 50%;">
                    <h1 style="font-size: 28px; font-weight: bold; margin: 0; color: #000; letter-spacing: 1px;">${titoloDoc}</h1>
                    <div style="font-size: 14px; margin-top: 5px; color: #555;">Seite ${numeroPagina} von ${totalePagine}</div>
                    <div style="font-size: 14px; color: #555;">Nr. ${mcEscape(datiDoc.numero)}</div>
                    <div style="font-size: 14px; color: #555;">Datum: ${formatDateDMY(datiDoc.data)}</div>
                </td>
            </tr>
        </table>`;
    } else {
        headerHtml = `
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px; border-bottom: 1px solid #ccc;">
            <tr>
                <td style="vertical-align: bottom; padding-bottom: 8px; width: 50%;">
                    <span style="font-weight: bold; color: #666; font-size: 12px;">${mcEscape(AZIENDA_INFO.nome)}</span>
                </td>
                <td style="vertical-align: bottom; padding-bottom: 8px; text-align: right; width: 50%;">
                    <span style="font-size: 12px; color: #666;">${titoloDoc} Nr. ${mcEscape(datiDoc.numero)} - Seite ${numeroPagina} von ${totalePagine}</span>
                </td>
            </tr>
        </table>`;
    }

    // --- 2. INFO CLIENTI (Solo Pagina 1) ---
    let infoClientiHtml = '';
    if (isPrimaPagina) {
        infoClientiHtml = `
        <table style="width: 100%; margin-bottom: 40px; border-collapse: collapse;">
            <tr>
                <td style="vertical-align: top; width: 50%; padding-right: 20px;">
                    <div style="font-size: 11px; text-transform: uppercase; color: #888; font-weight: bold; margin-bottom: 5px;">Empfänger</div>
                    <div style="font-size: 15px; line-height: 1.4; color: #000;">
                        <strong>${mcEscape(cliente.nome)}</strong><br>
                        ${mcEscape(cliente.indirizzo || "")}<br>
                        ${mcEscape(cliente.cap || "")} ${mcEscape(cliente.citta || "")}
                    </div>
                </td>
                <td style="vertical-align: top; width: 50%; text-align: right;">
                    <div style="font-size: 11px; text-transform: uppercase; color: #888; font-weight: bold; margin-bottom: 5px;">Details</div>
                    <div style="font-size: 15px; line-height: 1.4; color: #000;">
                        Referenz: ${mcEscape(datiDoc.riferimento || "-")}<br>
                        Fällig am: ${formatDateDMY(scadenza.toISOString().split('T')[0])}
                    </div>
                </td>
            </tr>
        </table>`;
    } else {
        infoClientiHtml = '<div style="margin-bottom: 10px;"></div>';
    }

    // --- 3. RIGHE TABELLA ---
    const righeTabella = vociChunk.map(voce => `
        <tr>
            <td style="padding: 8px; border-bottom: 1px solid #eee;">${mcEscape(voce.descrizione || "")}</td>
            <td style="padding: 8px; border-bottom: 1px solid #eee; text-align: center;">${mcEscape(voce.qta ?? "")}</td>
            <td style="padding: 8px; border-bottom: 1px solid #eee; text-align: right; white-space: nowrap;">${voce.prezzo?.toFixed(2) || "0.00"}</td>
            <td style="padding: 8px; border-bottom: 1px solid #eee; text-align: center;">${mcEscape(voce.sconto ? voce.sconto + '%' : '-')}</td>
            <td style="padding: 8px; border-bottom: 1px solid #eee; text-align: right; white-space: nowrap;">${voce.totaleRiga?.toFixed(2) || "0.00"}</td>
        </tr>
    `).join('');

    // --- 4. TOTALI E CONCERNE (Solo Ultima Pagina) ---
let footerContentHtml = '';
if (totaliFinali) {
    const extraPerc = Number(datiDoc.extraScontoPercentuale || 0);
    const subt = Number(totaliFinali.subtotale || 0);
    const extraImp = subt * extraPerc / 100;
    const imponibileNetto = Math.max(0, subt - extraImp);

    footerContentHtml = `
    <div style="margin-top: 20px; page-break-inside: avoid;">
        <table style="width: 100%; border-collapse: collapse;">
            <tr>
                <td style="width: 52%;"></td>
                <td style="width: 48%;">
                    <table style="width: 100%; font-size: 14px;">
                        <tr>
                            <td style="padding: 4px; text-align: right;">Zwischentotal:</td>
                            <td style="padding: 4px; text-align: right;">CHF ${subt.toFixed(2)}</td>
                        </tr>
                        <tr>
                            <td style="padding: 4px; text-align: right;">ZUSATZRABATT (${extraPerc}%):</td>
                            <td style="padding: 4px; text-align: right;">CHF ${extraImp.toFixed(2)}</td>
                        </tr>
                        <tr>
                            <td style="padding: 4px; text-align: right;">Steuerbarer Betrag:</td>
                            <td style="padding: 4px; text-align: right;">CHF ${imponibileNetto.toFixed(2)}</td>
                        </tr>
                        <tr>
                            <td style="padding: 4px; text-align: right;">MWST (${mcEscape(datiDoc.ivaPercentuale || 0)}%):</td>
                            <td style="padding: 4px; text-align: right;">${totaliFinali.totaleIVA?.toFixed(2) || "0.00"}</td>
                        </tr>
                        <tr>
                            <td style="padding: 10px 4px 4px; text-align: right; font-weight: bold; font-size: 16px; color: ${coloreAccento}; border-top: 1px solid #ccc;">TOTAL</td>
                            <td style="padding: 10px 4px 4px; text-align: right; font-weight: bold; font-size: 16px; color: ${coloreAccento}; border-top: 1px solid #ccc;">CHF ${totaliFinali.totale?.toFixed(2) || "0.00"}</td>
                        </tr>
                    </table>
                </td>
            </tr>
        </table>

        <div style="margin-top: 8mm; margin-bottom: 12mm; font-size: 12px; color: #333; border: 1px solid #eee; padding: 10px; background-color: #fcfcfc;">
            <strong>Betreff:</strong> ${mcEscape(datiDoc.concerne || "-")}
        </div>
    </div>`;
} else {
    footerContentHtml = '<div style="height: 20px;"></div>';
}

    return `
    <div class="page-container" style="position: relative; width: 210mm; height: 297mm; background: white; padding: 15mm 15mm 35mm 15mm; box-sizing: border-box; font-family: 'Arial', sans-serif; color: #333; overflow: hidden;">
        
        ${headerHtml}
        ${infoClientiHtml}

        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
            <thead>
                <tr style="background-color: #f8f8f8; border-bottom: 2px solid #ddd;">
                    <th style="text-align: left; padding: 10px 8px; color: #444; width: 45%;">BESCHREIBUNG</th>
                    <th style="text-align: center; padding: 10px 8px; color: #444; width: 10%;">MENGE</th>
                    <th style="text-align: right; padding: 10px 8px; color: #444; width: 15%;">PREIS</th>
                    <th style="text-align: center; padding: 10px 8px; color: #444; width: 10%;">RABATT</th>
                    <th style="text-align: right; padding: 10px 8px; color: #444; width: 20%;">TOTAL</th>
                </tr>
            </thead>
            <tbody>
                ${righeTabella}
            </tbody>
        </table>

        ${footerContentHtml}

        <div style="position: absolute; bottom: 15mm; left: 15mm; right: 15mm; border-top: 1px solid #eee; padding-top: 15px; font-size: 11px; color: #666;">
            <table style="width: 100%; border-collapse: collapse; font-size: 11px;">
                <tr>
                    <td style="vertical-align: top; width: 33%;">
                        <h4 style="margin: 0 0 5px 0; color: #000; font-size: 11px; text-transform: uppercase;">${mcEscape(AZIENDA_INFO.nome)}</h4>
                        <p style="margin: 0;">${mcEscape(AZIENDA_INFO.indirizzo)}</p>
                        <p style="margin: 0;">${mcEscape(AZIENDA_INFO.cap_citta)}</p>
                        <p style="margin: 0;">${mcEscape(AZIENDA_INFO.idi_iva)}</p>
                    </td>
                    <td style="vertical-align: top; width: 33%;">
                        <h4 style="margin: 0 0 5px 0; color: #000; font-size: 11px; text-transform: uppercase;">Kontakt</h4>
                        <p style="margin: 0;">Tel.: ${mcEscape(AZIENDA_INFO.telefono)}</p>
                        <p style="margin: 0;">E-Mail: ${mcEscape(AZIENDA_INFO.email)}</p>
                    </td>
                    <td style="vertical-align: top; width: 33%;">
                        <h4 style="margin: 0 0 5px 0; color: #000; font-size: 11px; text-transform: uppercase;">Testdokument</h4>
                        <p style="margin: 0;">${mcEscape(AZIENDA_INFO.banca)}</p>
                        <p style="margin: 0;"><strong>Nicht zahlbar</strong></p>
                    </td>
                </tr>
            </table>
        </div>
    </div>
    `;
}
function getHtmlLetteraAccompagnamento(tipo, datiDoc, cliente, scadenza, logoImg) {
    const titoloCliente = (cliente && cliente.titolo && String(cliente.titolo).trim())
        ? String(cliente.titolo).trim()
        : "An";

    const titoloNorm = String(titoloCliente).trim();
    const titoloLower = titoloNorm.toLowerCase();

    // Modalità linguistica (TU / LEI / VOI) in base al titolo scelto nel cliente
    let modo = "lei";
    if (titoloLower.startsWith("spett")) modo = "voi";
    if (titoloLower === "gentile") modo = "tu";

    const nomeDoc = (tipo === 'fattura') ? "Rechnung" : "Offerte";
    const oggetto = `Zustellung: ${nomeDoc} Nr. ${datiDoc.numero} vom ${formatDateDMY(datiDoc.data)}`;

    const nomeCompleto = (cliente && cliente.nome) ? String(cliente.nome).trim() : "";
    const nomeBreve = nomeCompleto ? nomeCompleto.split(/\s+/)[0] : "";

    const salutoRiga = (modo === "tu")
        ? `Guten Tag ${nomeBreve || nomeCompleto}`.trim()
        : `${titoloNorm} ${nomeCompleto}`.trim();

    const invio = (modo === "tu") ? "sende ich Ihnen" : (modo === "voi") ? "sende ich Ihnen" : "sende ich Ihnen";
    const ringrazio = (modo === "tu") ? "Vielen Dank" : (modo === "voi") ? "Vielen Dank" : "Vielen Dank";
    const tuaSuaVostra = "Ihnen";

    const dettaglioConcerne = (datiDoc && datiDoc.concerne && String(datiDoc.concerne).trim())
        ? `, insbesondere für <strong>${mcEscape(String(datiDoc.concerne).trim())}</strong>`
        : "";

    const testo = (tipo === 'fattura')
        ? `
            <div style="margin-bottom: 12px;">${mcEscape(salutoRiga)}</div>
            <div>
                Anbei ${invio} die <strong>Rechnung</strong> für den Einsatz vom ${formatDateDMY(datiDoc.visita)}.<br>
                Voraussichtlich fällig am: <strong>${formatDateDMY(scadenza.toISOString().split('T')[0])}</strong>.<br>
                <br><strong>Muster: Es ist keine Zahlung erforderlich.</strong>
            </div>
            <div style="margin-top: 14px;">
                ${ringrazio} für Ihr Vertrauen in <strong>${mcEscape(AZIENDA_INFO.nome)}</strong>. 
                Ich stehe ${tuaSuaVostra} bei Fragen zum Dokument oder bei künftigem technischem Bedarf gerne zur Verfügung.
            </div>
          `
        : `
            <div style="margin-bottom: 12px;">${mcEscape(salutoRiga)}</div>
            <div>
                Hiermit ${invio} im Anhang <strong>unsere Offerte</strong>${dettaglioConcerne}.<br>
                Ich stehe ${tuaSuaVostra} bei Fragen zum Dokument oder für allfällige Anpassungen gerne zur Verfügung.
            </div>
            <div style="margin-top: 14px;">
                ${ringrazio} für Ihr Vertrauen in <strong>${mcEscape(AZIENDA_INFO.nome)}</strong>.
            </div>
          `;

    const firma = `
        Freundliche Grüsse<br><br>
        <strong>${mcEscape(AZIENDA_INFO.firma||AZIENDA_INFO.nome)}</strong><br>
        ${mcEscape(AZIENDA_INFO.nome)}
    `;

    const logoHtml = logoImg
        ? `<img src="${mcEscape(logoImg.src)}" style="height: 90px; width: auto; max-width: 260px; display:block;" alt="Logo">`
        : `<h2 style="margin:0; color:#000;">${mcEscape(AZIENDA_INFO.nome)}</h2>`;

    const oggi = formatDateDMY(datiDoc.data);

    return `
    <div class="page-container" style="
        position: relative;
        width: 210mm;
        height: 297mm;
        background: white;
        padding: 40px;
        box-sizing: border-box;
        font-family: Arial, sans-serif;
        color: #111;
        overflow: hidden;
    ">
        <table style="width:100%; border-collapse: collapse; margin-bottom: 35px; border-bottom: 2px solid #111;">
            <tr>
                <td style="width:60%; padding-bottom: 12px;">
                    ${logoHtml}
                </td>
                <td style="width:40%; text-align:right; vertical-align: top; padding-bottom: 12px; font-size: 12px; color:#444; line-height: 1.4;">
                    <div><strong>${mcEscape(AZIENDA_INFO.nome)}</strong></div>
                    <div>${mcEscape(AZIENDA_INFO.indirizzo)}</div>
                    <div>${mcEscape(AZIENDA_INFO.cap_citta)}</div>
                    <div>Tel.: ${mcEscape(AZIENDA_INFO.telefono)}</div>
                    <div>${mcEscape(AZIENDA_INFO.email)}</div>
                </td>
            </tr>
        </table>

        <table style="width:100%; border-collapse: collapse; margin-bottom: 22px;">
            <tr>
                <td style="width:55%; vertical-align: top;">
                    <div style="font-size: 11px; text-transform: uppercase; color: #666; font-weight: bold; margin-bottom: 6px;">Empfänger</div>
                    <div style="font-size: 15px; line-height: 1.45;">
                        <strong>${mcEscape(nomeCompleto || "")}</strong><br>
                        ${mcEscape(cliente.indirizzo || "")}<br>
                        ${mcEscape((cliente.cap || ""))} ${mcEscape((cliente.citta || ""))}
                    </div>
                </td>
                <td style="width:45%; vertical-align: top; text-align: right; font-size: 12px; color:#444; line-height: 1.4;">
                    <div>${mcEscape(AZIENDA_INFO.cap_citta)}, ${oggi}</div>
                </td>
            </tr>
        </table>

        <div style="font-size: 13px; margin-bottom: 18px;">
            <div style="font-weight: bold; text-transform: uppercase; color:#111;">Betreff:</div>
            <div style="margin-top: 4px;">${mcEscape(oggetto)}</div>
        </div>

        <div style="font-size: 13px; line-height: 1.6; margin-top: 10px;">
            ${testo}
        </div>

        <div style="font-size: 13px; line-height: 1.6; margin-top: 40px;">
            ${firma}
        </div>

        <div style="position:absolute; left:40px; right:40px; bottom:35px; font-size:10px; color:#666; border-top:1px solid #eee; padding-top:10px;">
            ${mcEscape(AZIENDA_INFO.nome)} · ${mcEscape(AZIENDA_INFO.indirizzo)} · ${mcEscape(AZIENDA_INFO.cap_citta)} · Tel. ${mcEscape(AZIENDA_INFO.telefono)} · ${mcEscape(AZIENDA_INFO.email)}
        </div>
    </div>
    `;
}

const AZIENDA_INFO={nome:"Mainetti Solution",indirizzo:"Via Cantonale 90",cap_citta:"6705 Cresciano",telefono:"+41 78 662 25 88",email:"info@mainettisolution.ch",firma:"Kundendienst",idi_iva:"Muster",banca:"Keine Zahlung"};
const mcEscape=v=>e(v),formatDateDMY=v=>day(v)
function exampleBill(){
 const date=today()
 return {...sample,id:'MS-001',invoiceDate:date,date,work:"Kontrolle des Dachs und Reinigung der gartenseitigen Dachrinne.",invoice:baseLines({hours:1.5,trips:1})}
}
function sheetsMC(j) {
 const total=calc(j.invoice)
 const info={numero:'DEMO-'+j.id.split('-').pop(),data:j.invoiceDate||today(),riferimento:'Rapport '+j.id,visita:j.date||today(),concerne:j.work,ivaPercentuale:0}
 const due=new Date(info.data+'T12:00:00Z');due.setUTCDate(due.getUTCDate()+10)
 const who={titolo:'Guten Tag',nome:j.customer,indirizzo:'Via Esempio 12',citta:j.town,cap:j.town==='Cresciano'?'6705':''}
 const logo={src:'solution.webp',naturalHeight:195}
 const rows=j.invoice.map((l,i)=>({descrizione:l.label,qta:l.qty+(i?'':' h'),prezzo:l.price,sconto:0,totaleRiga:calc([l])}))
 const a=getHtmlLetteraAccompagnamento('fattura',info,who,due,logo)
 const b=getHtmlPagina('fattura',info,who,rows,1,1,logo,due,{subtotale:total,totaleIVA:0,totale:total})
 return [a,b].map((html,i)=>`<div class="paperBox" id="foglio${i}">${html.trim().replace(/<\/div>$/,`<div class="fac">MUSTER · NICHT ZAHLBAR</div></div>`)}</div>`).join('')
}
function invoiceView(j) {
 let demo=arg==='esempio'||!j.invoice;
 if(demo)j=exampleBill()
 return `<div class="docs"><div class="wrap narrow"><div class="between"><a class="back" href="#${demo?'app':'center/'+j.id}">${demo?'Apps für Unternehmen':'M Center'}</a><span class="tag warn">Muster · ${money(calc(j.invoice))}</span></div><h1>Brief und Rechnung</h1><p class="small">Zwei A4-Musterseiten. Keine Rechnungsstellung, keine Zahlung.</p>
 <div class="docTools"><div class="actions"><button data-act="pdf" id="pdfBtn" class="btn compact">PDF herunterladen</button>${act('print','Drucken','btn compact line','printer')}</div><div class="actions">${act('part:0','Brief','textbtn')}${act('part:1','Rechnung','textbtn')}${act('zoom','Vergrössern','textbtn')}</div><div id="pdfNote" role="status" class="small" hidden></div></div>
 <div class="proof">${sheetsMC(j)}</div></div></div>`
}
function scaleDocs(){
 const frame=$('.proof');if(!frame)return
 const ratio=frame.classList.contains('large')?1:Math.min(1, (frame.clientWidth-2)/794)
 for(let box of $$('.paperBox')){
  let el=box.firstElementChild;el.style.transform='scale('+ratio+')';box.style.width=794*ratio+'px';box.style.height=1123*ratio+'px'
 }
}
window.addEventListener('resize',scaleDocs)
let docScripts
function library(src){return new Promise((ok,no)=>{let s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=no;document.head.append(s)})}
async function downloadDemo(j){
 const btn=$('#pdfBtn'),note=$('#pdfNote');if(!btn)return;
 const stage=document.createElement('section')
 btn.disabled=true;btn.textContent='PDF wird erstellt…'
 note.hidden=false;note.textContent='Die Seiten werden auf Ihrem Gerät gestaltet.'
 try{
  stage.className='mc-export';stage.setAttribute('aria-hidden','true');stage.innerHTML=sheetsMC(j);document.body.append(stage)
  docScripts??=Promise.all([library('paint.js'),library('pdf-lib.js')])
  await Promise.all([docScripts,...Array.from(stage.querySelectorAll('img'),img=>img.decode())])
  const pdf=await PDFLib.PDFDocument.create()
  pdf.setTitle('Mainetti Solution | Musterbrief und Musterrechnung '+j.id)
  for(let el of stage.querySelectorAll('.page-container')){
   const raster=await html2canvas(el,{backgroundColor:'#ffffff',logging:false,scale:2,width:794,height:1123,windowWidth:1080,windowHeight:1390,scrollX:0,scrollY:0})
   const img=await pdf.embedJpg(raster.toDataURL('image/jpeg',.97))
   const sheet=pdf.addPage([595.276,841.89])
   sheet.drawImage(img,{x:0,y:0,width:595.276,height:841.89})
   raster.width=raster.height=1
  }
  if(!btn.isConnected)return
  const url=URL.createObjectURL(new Blob([await pdf.save()],{type:'application/pdf'}))
  let a=document.createElement('a');a.href=url;a.download='Mainetti-Solution_Facsimile_'+j.id+'.pdf';a.textContent='PDF erneut herunterladen';a.className='link'
  note.replaceChildren('PDF bereit · 2 Seiten. ',a);a.click();btn.hidden=true
  setTimeout(()=>{URL.revokeObjectURL(url);btn.hidden=false;note.hidden=true},180000)
 }catch{docScripts=null;note.textContent='Wählen Sie «Drucken» und dann «Als PDF speichern», um beide Seiten zu erhalten.'}
 finally{btn.disabled=false;btn.textContent='PDF herunterladen';stage.remove()}
}


;

'use strict';
const shifts={'Vormittag':'08:00 – 12:00','Nachmittag':'13:00 – 17:00','Abend':'17:00 – 19:00'}
const slotName=s=>s?day(s.slice(0,10))+' · '+shifts[s.slice(11)]:'Nach Absprache'
const dayPlus=n=>{let t=new Date(today()+'T12:00Z');t.setUTCDate(t.getUTCDate()+n);return t.toISOString().slice(0,10)}
function firstSlots(){
 const out=[]
 for(let i=1;out.length<4;i++){
 let d=dayPlus(i);if([0,6].includes(new Date(d+'T12:00Z').getUTCDay()))continue
 out.push(d+'|'+(out.length%2?'Nachmittag':'Vormittag'))}
 return out
}
function available(s,own=''){
 return s&&s.slice(0,10)>today()&&data.slots.includes(s)&&!data.jobs.some(t=>t.id!==own&&t.stage>0&&t.date+'|'+t.slot===s)
}
function pickDate(d){
 const free=data.slots.filter(s=>available(s))
 const dayLabel=s=>new Intl.DateTimeFormat('de-CH',{weekday:'short',day:'numeric',month:'short'}).format(new Date(s.slice(0,10)+'T12:00:00'))
 return `<section class="full cluster pick"><h3>Termin vorschlagen</h3><p class="small">${free.length?'Wählen Sie ein freies Zeitfenster in der Demo. Der Termin gilt erst nach Bestätigung durch den Techniker.':'Keine Zeitfenster veröffentlicht. Der Techniker schlägt Ihnen einen Termin vor.'}</p>
 <div class="slotgrid">${free.map(s=>`<button type="button" data-act="slot" data-when="${e(s)}" aria-pressed="${d.proposal===s}"><b>${dayLabel(s)}</b><span>${shifts[s.slice(11)]}</span></button>`).join('')}<button type="button" data-act="slot" data-when="" aria-pressed="${!free.includes(d.proposal)}">Nach Absprache</button></div><input type="hidden" name="proposal" value="${e(free.includes(d.proposal)?d.proposal:'')}"></section>`
}
function scheduleEditor(){
 const list=data.slots.filter(s=>s.slice(0,10)>today())
 return pageWrap(`${head('Verfügbarkeit','Geben Sie zum Testen jeweils ein Zeitfenster frei. Keine Verbindung zum persönlichen Kalender.','service','M Service')}
 <form class="sheet stack" id="slots"><h2>Termin anbieten</h2><div class="formgrid">${field('date','Tag',dayPlus(1),`type="date" min="${dayPlus(1)}" required`)}${select('slot','Zeitfenster',shifts,'Vormittag')}</div>${err}${submit('Zeitfenster hinzufügen','plus')}</form>
 <section class="sheet stack" style="margin-top:18px"><h2>Angebotene Zeitfenster</h2><p class="small">Im Formular erscheinen nur freie Zeitfenster. Die Anfrage reserviert den Termin nicht. Sie entscheiden, ob Sie ihn bestätigen.</p>${list.map(s=>`<div class="between rule"><div><b>${slotName(s)}</b><p class="small">${available(s)?'Verfügbar':'Bestätigt · im Formular nicht sichtbar'}</p></div>${available(s)?`<button data-act="unslot" data-when="${e(s)}" class="btn compact line" aria-label="Zurückziehen: ${e(slotName(s))}">Zurückziehen</button>`:''}</div>`).join('')||'<p>Keine Zeitfenster verfügbar.</p>'}${link('richiesta','Als Kunde testen','primary')}${link('service','Zurück zu den Besuchen','line')}</section>`)
}
function addSlot(v){
 const s=v.date+'|'+v.slot
 if(v.date<=today()||!shifts[v.slot])return showErr('Wählen Sie ein Datum in der Zukunft.')
 if(data.slots.includes(s))return showErr('Dieses Zeitfenster ist bereits vorhanden.')
 data.slots.push(s);data.slots.sort();persist();render(false);toast('Zeitfenster im Testkalender hinzugefügt.')
}
function planFields(j){
 let wanted=j.date?j.date+'|'+j.slot:j.proposal
 const list=data.slots.filter(s=>available(s,j.id)||j.stage===1&&s===wanted)
 const options=Object.fromEntries(list.map(s=>[s,slotName(s)]))
 return `<div class="cluster">${j.proposal?`<div class="safe">${icon('cal')}<span>Vorschlag: <b>${slotName(j.proposal)}</b>${!list.includes(j.proposal)?' · nicht mehr verfügbar':''}</span></div>`:''}${list.length?select('choice','Termin zu bestätigen',{'':'Zeitfenster wählen',...options},list.includes(wanted)?wanted:''):'<p>Geben Sie zuerst ein Zeitfenster frei.</p>'}<a href="#calendario" class="link">Verfügbarkeit verwalten</a></div>`
}


;

'use strict'
function twoWays(){
 return `<div class="appGrid journeys">
 <article class="sheet stack"><div class="between"><span class="glyph mint">${icon('house',27)}</span><b>M Service</b></div>
 <h2>Ich verwalte Immobilien</h2><p>Behalten Sie Wartungen und Störungen zu Hause im Blick. In einem Betrieb organisieren Sie Ihr Team und die Einsätze bei Kunden.</p>
 ${splitList(['Eröffnen Sie ein Ticket mit Foto und verfolgen Sie die Reparatur.','Sehen Sie nach, wer die Arbeiten wann ausgeführt hat.','Bewahren Sie Berichte, Anleitungen und Garantien auf.'])}
 ${link('immobile','M Service ansehen','','house')}</article>
 <article class="sheet stack"><div class="between"><span class="glyph blue">${icon('doc',27)}</span><b>M Center</b></div>
 <h2>Ich führe ein Unternehmen</h2><p>Verwalten Sie Kunden, erstellen Sie Offerten und Rechnungen und behalten Sie Zahlungseingänge und Ausgaben im Blick. Sie können auch ohne M Service starten.</p>
 <div class="subapp"><h3>${icon('wallet',20)} M Spese · Auf dem Smartphone</h3><p>Fotografieren Sie den Kassenbon oder laden Sie ein PDF hoch. In M Center finden Sie den Beleg bei den zu prüfenden Ausgaben.</p></div>
 ${link('impresa','M Center ansehen','','doc')}</article>
 </div>`
}
function demoSection(){return `<section class="mist space"><div class="wrap stack"><span class="eyebrow">Apps für Immobilien und Unternehmen</span>${twoWays()}<a class="link" href="#insieme">Arbeiten Sie im Team? So verbinden Sie beide Apps</a></div></section>`}
function apps(){return `<section class="mist space"><div class="wrap stack introtext"><span class="eyebrow">Die Mainetti-Apps</span><h1>Was möchten Sie verwalten?</h1><div class="mc-doc"><div><strong>So funktionieren M Service und M Center</strong><p>Wer macht was, von der Kundenmeldung bis zur Rechnung? Ein Beispiel auf drei Seiten.</p></div><a class="btn" href="docs/de/M-Service-e-M-Center-Come-funzionano.pdf" target="_blank" rel="noopener">PDF-Anleitung öffnen <span aria-hidden="true">↗</span></a></div>${twoWays()}</div></section>
 <section class="dark pad"><div class="wrap split"><div class="stack"><span class="label">M Service + M Center</span><h2>Koordinieren Sie auch die ausführenden Fachkräfte?</h2><p class="lead">Planen Sie Einsätze, teilen Sie die Arbeiten den Technikern zu und geben Sie die Stunden zur Rechnungsstellung ans Büro weiter.</p>${link('insieme','Beide Apps im Zusammenspiel ansehen','primary')}</div><a href="#insieme" aria-label="Übersicht beider Apps öffnen"><img src="gallery/de/ms-panoramica.jpg" alt="M Service Professionale mit Beispielaufträgen" style="width:100%;border-radius:14px"></a></div></section>`}
const galleryData={
 service:{name:'M Service',intro:'Von der Meldung bis zum Besuch des Technikers.',note:'Hier sehen Sie die Ansicht «Professionale» eines Unterhaltsbetriebs. Für Ihr eigenes Zuhause bleibt der Tarif «Base» kostenlos. Sie können die gewünschten Module ergänzen.',items:[
 ['gallery/de/ms-panoramica','Übersicht','Erkennen Sie auf einen Blick, welche Einsätze dringend und welche bereits geplant sind.'],
 ['gallery/de/ms-elenco','Agenda','Prüfen Sie für jeden Termin Uhrzeit, Adresse und zugeteilten Techniker.'],
 ['gallery/de/ms-ticket','Ticket','Öffnen Sie die Meldung, um Fotos anzusehen, den Termin zu ändern oder einen Techniker zuzuteilen.']]},
 center:{name:'M Center',intro:'Vom Kundenverzeichnis bis zur Rechnung.',note:'Verwalten Sie Offerten, Rechnungen und Ausgaben auch ohne M Service. Mit M Spese laden Sie Belege vom Smartphone hoch.',items:[
 ['gallery/de/mc-riepilogo','Übersicht','Sehen Sie, welche Beträge noch offen und welche Rechnungen überfällig sind.'],
 ['gallery/de/mc-clienti','Kunden','Suchen Sie eine Firma oder Person und rufen Sie die Kontaktdaten auf.'],
 ['gallery/de/mc-fattura','Rechnung','Prüfen Sie Stunden, Tarif und Total, bevor Sie die Rechnung speichern.']]},
 both:{name:'M Service + M Center',intro:'Ein Einsatz vom Besuch bis zur Rechnung.',note:'Studio Tiglio bittet um eine Kontrolle der Klimaanlage. Verfolgen Sie die Arbeiten in beiden Apps, ohne Daten doppelt einzugeben.',items:[
 ['gallery/de/ms-elenco','1. Besuch planen','In M Service sieht der Techniker den Termin für Montag um 8:30 Uhr.'],
 ['gallery/de/ms-ticket','2. Ticket bearbeiten','Nach dem Einsatz schliesst der Techniker das Ticket mit dem Rapport für die Rechnungsstellung ab.'],
 ['gallery/de/mc-fattura','3. Rechnung prüfen','In M Center prüfen Sie den Entwurf und entscheiden, wann Sie die Rechnung ausstellen.']]}
}
galleryData.paper={name:'M Center',items:[
 ['docs/de/mc-lettera','Begleitbrief','Der Brief fasst den Einsatz, den zu zahlenden Betrag und die Zahlungsfrist zusammen.'],
 ['docs/de/mc-stampa','Gedruckte Rechnung','FAT041 · Kontrolle der Klimaanlage · CHF 205.39 inkl. MWST.']
]};
function printExample(){
 const thumbs=galleryData.paper.items.map(([file,label],i)=>'<button class="pv-sheet" type="button" aria-haspopup="dialog" aria-label="Vergrössern: '+label+'" data-gallery="paper" data-index="'+i+'"><img alt="" width="1241" height="1754" src="'+file+'.jpg"><span>'+(i===0?'Brief':'Rechnung')+' <span aria-hidden="true">↗</span></span></button>').join('');
 return '<section class="pv-paper" aria-labelledby="pv-paper-h"><div><div class="pv-tag">Muster · 2 Seiten A4</div><h2 id="pv-paper-h">Das erhält der Kunde</h2><p>Sehen Sie sich den Begleitbrief und die Rechnung für die Kontrolle der Klimaanlage bei Studio Tiglio an.</p><a class="btn" href="docs/de/mc-facsimile.pdf" target="_blank" rel="noopener" aria-label="PDF-Muster in einem neuen Tab öffnen">PDF-Muster öffnen <span aria-hidden="true">↗</span></a><p class="small">Fiktive Daten, ohne Zahlteil.</p></div><div class="pv-pages">'+thumbs+'</div></section>';
}
function showcase(kind){
 const g=galleryData[kind],ms=kind==='service',both=kind==='both';
 const url=ms?'https://mservice.mainettisolution.ch/?lang=de':'https://mservice.mainettisolution.ch/identity/mcenter/register?lang=de';
 const pricing=ms?'Base für Privatpersonen kostenlos. Professionale für Betriebe: CHF 29 pro Monat oder 290 pro Jahr.':both?'Komplettpaket: CHF 49 pro Monat oder 490 pro Jahr.':'M Center: CHF 29 pro Monat oder 290 pro Jahr. Mit M Service Professionale: CHF 49 pro Monat oder 490 pro Jahr.';
 const guide=ms?'Wählen Sie in M Service bei Bedarf «Deutsch» und registrieren Sie sich dann als Privatperson oder Firma.':both?'Wählen Sie im Formular «M Center + M Service».':'Wählen Sie den Tarif und bestätigen Sie Ihre E-Mail-Adresse.';
 return '<section class="wrap preview-page '+kind+'"><a class="back" href="#app">Apps</a><header class="pv-head"><div><h1>'+g.name+'</h1><h2>'+g.intro+'</h2></div><p>'+g.note+'</p></header><div class="pv-caption">Übersetzte Ansichten mit Beispieldaten. Wählen Sie ein Bild, um es zu vergrössern.</div><div class="pv-grid">'+g.items.map(([file,heading,desc],i)=>'<button type="button" class="pv-card" data-gallery="'+kind+'" data-index="'+i+'" aria-haspopup="dialog" aria-label="Vergrössern: '+heading+'"><span class="pv-img"><img src="'+file+'.jpg" alt="'+heading+' von '+g.name+'"><span aria-hidden="true">↗</span></span><strong>'+heading+'</strong><span class="pv-desc">'+desc+'</span></button>').join('')+'</div>'+(kind==='center'?printExample():'')+'<div class="pv-cta"><div><h2>15 Tage ohne Kreditkarte</h2><p>'+pricing+'</p><p class="small">Für Betriebe: 5 Plätze inbegriffen. Ab dem sechsten Platz CHF 5 pro Monat oder CHF 50 pro Jahr und Platz.</p></div><div><a class="btn" href="'+url+'">15 Tage kostenlos testen</a><p class="small">'+guide+'</p><a class="link" href="'+(ms?url:'https://gestionale.mainettisolution.ch/')+'">Schon ein Konto? Anmelden</a></div></div><div class="pv-switch"><a href="docs/de/M-Service-e-M-Center-Come-funzionano.pdf" target="_blank" rel="noopener">So funktionieren beide Apps (PDF)</a>'+(both?'<a href="#immobile">M Service</a><a href="#impresa">M Center</a>':'<a href="#insieme">Beide Apps zusammen entdecken</a><a href="#'+(ms?'impresa':'immobile')+'">Zur Ansicht: '+(ms?'M Center':'M Service')+'</a>')+'</div></section>'
}
function ownerApp(){return showcase('service')}
function companyApp(){return showcase('center')}
function teamApp(){return showcase('both')}
function openGallery(kind,i){
 const g=galleryData[kind];if(!g?.items||!g.items[i])return
 const [file,heading,desc]=g.items[i];
 const dlg=document.getElementById('panel');
 dlg.classList.add('pv-dialog');
 dlg.innerHTML='<div class="hd"><h2 id="panel-title">'+heading+'</h2><button type="button" class="close" aria-label="Schliessen" data-dismiss-pv>'+icon('x')+'</button></div><div class="pv-window"><img src="'+file+'.jpg" alt="'+heading+' von '+g.name+'"></div><div class="pv-controls"><button type="button" aria-label="Zurück" data-prev-pv>‹</button><button type="button" data-zoom-pv aria-pressed="false">Vergrössern</button><span>'+(i+1)+' / '+g.items.length+'</span><button type="button" aria-label="Weiter" data-next-pv>›</button></div><p class="small">'+desc+'</p>';
 if(kind!=='paper'){const a=document.createElement("a");a.textContent="Originalansicht auf Italienisch ↗";a.className="link small";a.target="_blank";a.rel="noopener";a.href=file.split('/').pop()+".jpg";dlg.append(a)}
 const move=delta=>{openGallery(kind,(i+delta+g.items.length)%g.items.length);dlg.querySelector(delta===1?'[data-next-pv]':'[data-prev-pv]').focus()};
 dlg.querySelector('[data-dismiss-pv]').onclick=()=>dlg.close();
 dlg.querySelector('[data-prev-pv]').onclick=()=>move(-1);dlg.querySelector('[data-next-pv]').onclick=()=>move(1);
 const zoom=dlg.querySelector('[data-zoom-pv]'),frame=dlg.querySelector('.pv-window');
 zoom.onclick=()=>{const big=frame.classList.toggle('expanded');zoom.textContent=big?'Verkleinern':'Vergrössern';zoom.setAttribute('aria-pressed',String(big));frame.scrollLeft=frame.scrollTop=0};
 frame.querySelector('img').onclick=()=>zoom.click();
 dlg.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();move(e.key==='ArrowRight'?1:-1)}};
 if(!dlg.open){dlg.addEventListener('close',()=>{dlg.classList.remove('pv-dialog');dlg.onkeydown=null},{once:true});dlg.showModal()}
 dlg.scrollTop=0;
}
document.addEventListener('click',ev=>{const b=ev.target.closest('button[data-gallery]');if(b)openGallery(b.dataset.gallery,Number(b.dataset.index))});
const localDocs=new Map()
function uploadLocal(mode,label){return `<div><label class="upload">${icon('plus')}${label}<input type="file" data-file="${mode}" accept="${mode==='house'?'image/jpeg,image/webp,image/png,':''}application/pdf"></label><small>Max. 12 MB. Nur in diesem Tab bis zum Neuladen.</small></div>`}
function fileBtn(k){const item=localDocs.get(k);return item?`<div class="between"><a class="link filename" rel="noopener" target="_blank" href="${item.url}">${icon('doc')}${e(item.name)}</a>${item.type==='house'?act('delDoc:'+k,'Entfernen'):''}</div>`:''}
function shelf(){return [...localDocs].filter(([,x])=>x.type==='house').map(([k])=>fileBtn(k)).join('')}
function dropDoc(k){if(localDocs.has(k)){URL.revokeObjectURL(localDocs.get(k).url);localDocs.delete(k)}}
let selectedPDF='',serial=0
document.addEventListener('change',ev=>{
 const x=ev.target
 if(x.name==='tech'&&page==='insieme'){cur().technician=x.value;persist();$('#techLabel').textContent=x.value||'Noch zuzuteilen';toast('Zuteilung in der Demo aktualisiert.');return}
 if(!x.dataset.file)return
 const f=x.files[0];if(!f)return
 if(f.size>12*1024*1024||!['application/pdf','image/jpeg','image/png','image/webp'].includes(f.type)||(x.dataset.file==='expense'&&f.type!=='application/pdf')){x.value='';toast('Prüfen Sie das Format und die Grössenlimite von 12 MB.');return}
 const k=Date.now()+'-'+(++serial)
 localDocs.set(k,{url:URL.createObjectURL(f),name:f.name,type:x.dataset.file})
 if(x.dataset.file==='house')$('#shelf').innerHTML=shelf()
 else {dropDoc(selectedPDF);selectedPDF=k;$('#pdfExpense').innerHTML=fileBtn(k)+act('delReceipt','PDF entfernen')}
 x.value=''
})


;

'use strict'
const visionHost=document.documentElement.dataset.brand==='vision'
const linksWeb={home:'https://www.mainettisolution.ch/',vision:'https://www.mainettivision.ch/'}
const agency={home:'Mainetti Solution',vision:'Mainetti Vision'}
const mailboxes={home:'info@mainettisolution.ch',vision:'info@mainettivision.ch'}
function inquiry(){
 const pack=packs.find(t=>t[0]===arg)?.[0]
 const key=pack||arg==='vision'?'vision':types[arg]?arg:arg==='rapporto'?'tetto':visionHost?'vision':'stabile'
 const v=key==='vision'
 return `<section class="page"><div class="wrap narrow"><div class="intro"><div class="between"><a class="back" href="#${v?'vision':'home'}">${v?agency.vision:agency.home}</a>${link('contatti','Alle Kontakte','compact line')}</div><h1>${v?'Inspektion anfragen':'Einsatz anfragen'}</h1></div>
 <form class="sheet stack" id="contactForm" autocomplete="on"><p>Beschreiben Sie die Arbeiten und geben Sie den Ort an. Wählen Sie dann E-Mail oder WhatsApp. Wir bestätigen Ihnen Termin und Kosten.</p>
 <div class="formgrid">${select('kind','Dienstleistung',types,key,'full')}<div class="full" id="visPack" ${v?'':'hidden'}>${select('pack','Vision-Paket',{'':'Noch zu klären',...opt(packs.map(p=>p[0]))},pack||'')}</div>${field('customer','Vor- und Nachname','','autocomplete="name" maxlength="90" required')}${field('town','Ort','','placeholder="Z. B. Bellinzona" maxlength="80" required')}${ta('description','Wie können wir Ihnen helfen?',arg==='rapporto'?'Ich habe bereits einen Bericht von Mainetti Vision. Ich hätte gerne eine Offerte für ':'')}${field('when','Verfügbarkeit (optional)','','placeholder="Z. B. Mittwochvormittag" maxlength="100"','full')}</div>
 ${callout('Das Formular bereitet nur die Nachricht vor. Wenn Sie ein Foto hinzufügen möchten, hängen Sie es vor dem Senden in WhatsApp oder Ihrer E-Mail-App an. Steigen Sie dafür nicht aufs Dach und öffnen Sie keine Schaltschränke.')}
 <p class="small" id="sendTo">E-Mail: ${v?mailboxes.vision:mailboxes.home}</p>${err}${submit('Nachricht vorbereiten')}
 <small>Diese Seite versendet keine Daten. Um die Anfrage abzuschliessen, senden Sie die Nachricht in der gewählten App. Es wird kein Termin automatisch gebucht.</small></form></div></section>`
}
function prepareReal(v){
 if(!v.customer||!v.town||v.description.length<5)return showErr('Ergänzen Sie Name, Ort und Beschreibung.')
 let target=v.kind==='vision'?'vision':'home',email=mailboxes[target],title=types[v.kind]+(target==='vision'&&v.pack?' · '+v.pack:'')
 let body=`Guten Tag ${agency[target]},\n\nich benötige einen Einsatz in ${v.town}.\nDienstleistung: ${title}\n${v.description}${v.when?'\nVerfügbarkeit: '+v.when:''}\n\nWann hätten Sie Zeit und mit welchen Kosten kann ich rechnen?\nVielen Dank,\n${v.customer}`
 modal('Nachricht prüfen',`<div class="cluster"><b>${agency[target]} · ${email}</b><p style="white-space:pre-line;overflow-wrap:anywhere">${e(body)}</p></div>${callout('Es wurde noch nichts versendet. Öffnen Sie die App, fügen Sie bei Bedarf Fotos hinzu und bestätigen Sie dort den Versand.')}<div class="actions"><a class="btn primary" href="mailto:${email}?subject=${encodeURIComponent('Anfrage: '+title)}&amp;body=${encodeURIComponent(body)}">E-Mail öffnen</a><a class="btn line" target="_blank" rel="noopener noreferrer" href="https://wa.me/41786622588?text=${encodeURIComponent(body)}">WhatsApp öffnen</a>${act('close','Bearbeiten')}</div><small>Falls sich die App nicht öffnet, kopieren Sie den Text und schreiben Sie an ${email}.</small>`)
}
function contacts(){
 return `<section class="wrap space stack introtext"><div class="eyebrow">Cresciano · Tessin</div><h1>Sprechen wir darüber.</h1><p class="lead">Wie können wir helfen? Wählen Sie Ihren Ansprechpartner oder senden Sie uns ein Foto per WhatsApp.</p><div class="pair">${[false,true].map(v=>`<div class="sheet stack">${brand(v)}<h3>${v?'Inspektionen aus der Luft und Thermografie':'Störungen und Unterhalt'}</h3><a class="link filename" href="mailto:${v?mailboxes.vision:mailboxes.home}">${v?mailboxes.vision:mailboxes.home}</a>${link(v?'scrivi/vision':'scrivi/stabile',v?'Inspektion anfragen':'Störung melden',v?'':'primary')}</div>`).join('')}</div><div class="between shade"><div><b>+41 78 662 25 88</b><p class="small">Für Ortsangaben, Fotos und Informationen zum Einsatz.</p></div><a class="btn" href="https://wa.me/41786622588" rel="noopener noreferrer" target="_blank">WhatsApp öffnen</a></div><p class="small">Mainetti Solution · Via Cantonale 90 · 6705 Cresciano TI</p></section>`
}
function accessChoice(){
 return pageWrap(`${head('Kundenbereich','',visionHost?'vision':'home',visionHost?agency.vision:agency.home).replace(/<span class="tag sky">.*?<\/span>/,'')}<section class="sheet stack"><h2>Haben Sie bereits Zugang?</h2><p>Nutzen Sie den Link in Ihrer Einladung oder öffnen Sie den für Sie freigeschalteten Dienst. Manche Zugänge erfordern eine Genehmigung.</p><div class="actions"><a class="btn" href="https://mservice.mainettisolution.ch/">M Service</a><a class="btn line" href="https://gestionale.mainettisolution.ch/">M Center</a></div><div class="rule cluster"><h3>Noch kein Konto?</h3><p>Für eine Einsatzanfrage müssen Sie sich nicht registrieren.</p>${link('scrivi/'+(visionHost?'vision':'stabile'),'Kontakt aufnehmen','primary')}</div></section><div class="pad"><p>Sie möchten erst sehen, wie es funktioniert?</p><a class="link" href="#app">App-Ansichten ansehen</a></div>`)
}
function webRouting(){
 document.querySelectorAll('a[href^="#"]').forEach(a=>{
  let route=a.getAttribute('href').slice(1)
  if(visionHost&&['home','home/servizi'].includes(route))a.href=MainettiLanguage.cross(linksWeb.home)+(route==='home'?'':'#home/servizi')
  if(!visionHost&&route==='vision')a.href=MainettiLanguage.cross(linksWeb.vision)
 })
}
document.addEventListener('change',ev=>{
 const k=ev.target;if(k.name==='kind'&&k.form?.id==='contactForm'){
 const v=k.value==='vision';$('#visPack').hidden=!v;$('#sendTo').textContent='E-Mail: '+(v?mailboxes.vision:mailboxes.home)
 }
})


;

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
const money=n=>'CHF '+(+n).toFixed(2), day=s=>s?s.split('-').reverse().join('.'): 'Nach Absprache';
const today=()=>{const now=new Date();return new Date(now-now.getTimezoneOffset()*60000).toISOString().slice(0,10)}
const link=(url,text,style='',ic='')=>`<a href="#${url}" class="btn ${style}">${ic?icon(ic):''}${text}</a>`;
const act=(action,text,style='textbtn',ic='')=>`<button type="button" data-act="${action}" class="${style}">${ic?icon(ic):''}${text}</button>`;
const splitList=arr=>`<ul class="feat">${arr.map(t=>`<li>${icon('tick',18)}<span>${t}</span></li>`).join('')}</ul>`;
const callout=t=>`<div class="safe">${icon('info')}<div>${t}</div></div>`;
const brand=(v=false)=>`<a href="#${v?'vision':'home'}" class="brand ${v?'mv':''}"><img src="${v?'vision':'solution'}.webp" alt=""><div>MAINETTI<span>${v?'VISION':'SOLUTION'}</span></div></a>`;
let page='',arg='',sub='',tabApp='service',timer;
const panel=$('#panel');
function modal(title,html){panel.innerHTML=`<div class="hd"><h2 id="panel-title">${title}</h2><button class="close" data-act="close" aria-label="Schliessen">${icon('x')}</button></div><article class="stack">${html}</article>`;panel.showModal();panel.scrollTop=0}
function toast(text){const t=$('#toast');t.textContent=text;t.hidden=false;clearTimeout(timer);timer=setTimeout(()=>t.hidden=true,4000)}
function header(v){
 const links=[['home','Einsätze'],['vision','Mainetti Vision'],['app','Apps'],['contatti','Kontakt']]
 return `${brand(v)}<nav class="menu" id="nav" aria-label="Hauptmenü">${links.map(([u,t])=>`<a href="#${u}" aria-current="${page===u}">${t}</a>`).join('')}</nav><div class="util">${MainettiLanguage.pick()}<a href="#accesso" class="btn">${icon('person',18)}Kundenbereich</a><button type="button" class="hamb" aria-label="Menu" aria-expanded="false" aria-controls="nav" data-act="menu">${icon('menu',25)}</button></div>`
}
function footer(v){return `<div class="wrap"><div class="grid"><div class="logos">${brand(v)}<p class="small">Cresciano · Kanton Tessin</p></div><div class="cluster"><b>Dienstleistungen</b><a href="#home/servizi">Unterhalt und Störungen</a><a href="#vision">Drohneninspektionen</a><a href="#app">Apps</a><a href="#contatti">Kontakt</a></div><div class="cluster"><b>Kundenbereich und Apps</b><a href="#accesso">Kundenbereich</a><a href="#immobile">M Service · Immobilien und Betriebe</a><a href="#impresa">M Center · Unternehmen</a><a href="#insieme">Beide Apps zusammen</a></div></div><div class="between rule"><p class="small">Mainetti Solution · Mainetti Vision · Cresciano TI</p><div class="actions">${act('about','Informationen')}</div></div></div>`}
const questions=rows=>`<div class="faq">${rows.map(([q,t,u,l])=>`<details><summary>${q}</summary><div><p>${t}</p>${u?`<a href="#${u}" class="textbtn">${l}</a>`:''}</div></details>`).join('')}</div>`;
const path=(k,col,t,s,l,url)=>`<a class="path" href="#${url}"><span class="glyph ${col}">${icon(k,27)}</span><h3>${t}</h3><p>${s}</p><span class="under">${l}</span></a>`;
function compare(){return `<figure><div class="camera"><img src="tetto.webp" class="normal" alt="Farbaufnahme der Solarmodule auf dem Dach"><img src="termica.webp" class="heat" alt="Wärmebild desselben Dachs"><div class="bar"><span class="handle">${icon('compare',23)}</span></div><span class="tag lt">RGB-Foto</span><span class="tag rt">Wärmebild</span><input type="range" min="0" max="100" value="53" aria-label="Foto und Wärmebild vergleichen" aria-valuetext="53 per cento foto a colori"></div><figcaption class="caption">Verschieben Sie die Linie, um die beiden Aufnahmen von Mainetti Vision zu vergleichen.</figcaption></figure>`}
const demoApps={
 service:['M Service','fix','Einsätze und Wartung','Von der ersten Meldung bis zum Arbeitsrapport. Planen Sie Termine und behalten Sie die Übersicht über jede Liegenschaft.','Wassereintritt am Dach','Cresciano · Einfamilienhaus','Zu planen','Einsatz planen'],
 center:['M Center','doc','Rechnungen und Buchhaltung','Übernehmen Sie Stunden und Fahrten aus dem Arbeitsrapport. Passen Sie den Entwurf an, prüfen Sie die Kosten und verwalten Sie Ihre Ausgaben.','Technische Arbeiten','1,5 Stunden + Anfahrt','Entwurf','Rechnung testen'],
 spese:['M Spese','wallet','Belege per Smartphone','Fotografieren Sie den Beleg unterwegs. In M Center finden Sie ihn bei den zu prüfenden Ausgaben.','Verbrauchsmaterial','Einkauf für die Reparatur','Zu prüfen','Beleg testen']
}
function example(t){
 let [name,ic,, ,a,b,c,d]=demoApps[t]
 return `<div class="sheet stack"><div class="between"><span class="mark">${icon(ic)}${name}</span><span class="tag sky">Beispiel</span></div><div class="cluster rule"><span class="tag ${t==='service'?'warn':''}">${c}</span><div><h3>${a}</h3><p class="small">${b}</p></div><div class="between shade"><b>${t==='center'?'Total':t==='spese'?'Betrag':'Besichtigung vor Ort'}</b><strong>${t==='center'?'CHF 205.00':t==='spese'?'CHF 38.50':'Vormittag'}</strong></div></div>${link(t,d,'compact')}</div>`
}
function home(){return `<section class="hero"><img class="backdrop" src="casa.webp" alt="" fetchpriority="high"><div class="wrap"><div class="heroText"><div class="label">${icon('pin',17)} Cresciano · Kanton Tessin</div><h1>Unterhalt<br>und Reparaturen<span>.</span></h1><p>Schicken Sie uns ein Foto des Problems. Wir sagen Ihnen, was wir tun können und wann wir vorbeikommen.</p><div class="actions">${link('scrivi/stabile','Störung melden','primary','camera')}<a href="#home/servizi" class="textbtn">Unsere Leistungen</a></div></div></div></section>
<section class="wrap pathways"><h2>Was brauchen Sie?</h2><div class="grid hubGrid">
 ${path('fix','','Ich habe eine Störung','Kleine Reparaturen, Wassereintritt und Gebäudeunterhalt.','Einsatz anfragen','scrivi')}
 ${path('drone','mint','Ich möchte mein Dach prüfen lassen','Drohneninspektionen und Thermografie für Dächer und Photovoltaikanlagen.','Mainetti Vision entdecken','vision')}
 ${path('house','mint','Ich besitze eine Immobilie','Tickets, Verlauf und Dokumente für Ihr Haus oder Ihre Wohnanlage.','M Service entdecken','immobile')}
 ${path('doc','blue','Ich habe ein Unternehmen','Offerten, Rechnungen und Ausgaben. Mit M Spese auch auf dem Smartphone.','M Center entdecken','impresa')}
</div></section>
<section class="space dark visionBlock"><div class="wrap split">${compare()}<div class="stack"><div class="label">${icon('drone')}Mainetti Vision</div><h2>Bevor wir aufs Dach steigen, schauen wir es uns von oben an.</h2><p class="lead">Wasser dringt nicht immer dort ein, wo der Fleck sichtbar wird. Drohnenbilder zeigen, wo sich ein genauer Blick vor Ort lohnt.</p><div class="actions">${link('vision','So läuft die Inspektion ab','primary')}${act('report','Bericht ansehen')}</div></div></div></section>
<section id="servizi" class="wrap space split faq-set"><div class="stack"><div class="eyebrow">Mainetti Solution</div><h2>Für kleine und grosse Einsätze.</h2><p>Für Privatpersonen, Unternehmen und Liegenschaftsverwaltungen im Tessin. Bevor wir einen Termin vereinbaren, klären wir mit Ihnen die Arbeiten und Kosten.</p>${link('scrivi','Problem beschreiben','primary','camera')}</div>
${questions([['Gebäudeunterhalt','Montagen, kleine Reparaturen und geplante Kontrollen. Geben Sie den Raum an und fügen Sie nach Möglichkeit ein Foto des betroffenen Bauteils bei.','scrivi/stabile','Unterhalt anfragen'],['Dächer, Dachrinnen und Wassereintritt','Wir prüfen Ziegel, Dachrinnen und Spenglerarbeiten. Falls Sie bereits einen Bericht von Mainetti Vision haben, erwähnen Sie ihn in Ihrer Anfrage. Wir prüfen, ob ein Rabatt auf die Arbeiten möglich ist.','scrivi/tetto','Wassereintritt melden'],['Elektrische Störungen','Beschreiben Sie, welches Gerät nicht funktioniert. Wir klären, wie wir die Störung eingrenzen können und ob es einen zugelassenen Elektroinstallateur braucht. Öffnen Sie für ein Foto keine Schaltschränke oder Bauteile.','scrivi/elettrico','Störung beschreiben'],['Photovoltaik','Für die Reinigung oder die regelmässige Wartung können Sie einen Einsatz anfragen. Bei einem Ertragsrückgang klärt Vision ab, ob eine thermografische Inspektion sinnvoll ist.','vision','Inspektionen ansehen'],['Was kostet ein Einsatz?','Das hängt vom Ort und den Arbeiten ab. Für geplante Einsätze erstellen wir eine Offerte. Bei Arbeiten im Stundenlohn vereinbaren wir vorab den Stundensatz und die Anfahrtskosten.','contatti','Kontaktdaten ansehen']])}</section>${demoSection()}`}
const packs=[['Base',149,'Für eine erste Kontrolle',['Dach oder Photovoltaikanlage','Originalfotos und mündliche Rückmeldung','Ohne schriftlichen Bericht']],['Pro',279,'Für die Arbeitsplanung',['Dach, Dachrinnen und Photovoltaikanlage','Bilder der zu prüfenden Stellen','Kurzbericht als PDF']],['Premium',449,'Für eine detaillierte Dokumentation',['Farb- und Wärmebilder','Karte der festgestellten Auffälligkeiten','Ausführlicher Bericht und Fotoarchiv']]]
function vision(){return `<section class="vtop visionBlock dark space"><div class="wrap split"><div class="stack"><div class="label">${icon('drone',22)} Mainetti Vision · Tessin</div><h1>Ihr Dach aus der Drohnenperspektive.</h1><p class="lead">Vergleichen Sie ein Farbfoto mit dem Wärmebild desselben Dachs. Die Unterschiede zeigen, welche Stellen vor Ort genauer zu prüfen sind.</p><div class="actions">${link('scrivi/vision','Inspektion anfragen','primary')}${act('report','Musterbericht')}</div></div>${compare()}</div></section>
<section class="wrap space stack" id="pacchetti"><div class="between"><h2>Welche Kontrolle brauchen Sie?</h2>${act('prices','Richtpreise anzeigen','btn line compact')}</div><div class="grid packs">${packs.map(([t,m,s,l],i)=>`<article class="path ${i===1?'mainpack':''}"><div class="between"><h3>${t}</h3><span class="money" hidden>ab CHF ${m}</span></div><p>${s}</p>${splitList(l)}${link('scrivi/'+t,'Anfrage: '+t,i===1?'':'line')}</article>`).join('')}</div><p class="small">Die Offerte hängt vom Standort, der Dachfläche und den Flugbedingungen ab.</p></section>
<section class="mist space"><div class="wrap split faq-set"><div class="stack"><h2>Nach dem Flug</h2><p class="lead">Ist eine Reparatur nötig, kann Mainetti Solution direkt mit dem Bericht weiterarbeiten. Sie müssen nicht alles nochmals erklären.</p>${link('scrivi/rapporto','Ich habe bereits einen Bericht','line','doc')}</div>${questions([['Was prüfen Sie an den Solarmodulen?','Wir vergleichen die Temperaturverteilung und suchen nach örtlichen Unterschieden zwischen den Modulen. Eine Farbe allein belegt noch keinen elektrischen Defekt.'],['Und bei einem Dach ohne Solarmodule?','Wir unterziehen Ziegel, Dachfirste, Kamine und Dachrinnen einer Sichtprüfung. Verdeckte Mängel erfordern weitere Abklärungen.'],['Muss ich vor Ort sein?','Wenn der Bereich zugänglich ist und die Bedingungen es erlauben, können wir eine Inspektion in Ihrer Abwesenheit vereinbaren. Lässt das Wetter keinen Flug zu, vereinbaren wir einen neuen Termin.'],['Wo finde ich die Fotos?','Wir vereinbaren mit Ihnen, wie Sie die Fotos erhalten. Auf dieser Seite können Sie einen Musterbericht öffnen.','contatti','Kontakt aufnehmen']])}</div></section>`}
const types={stabile:'Gebäudeunterhalt',tetto:'Wassereintritt, Dach oder Dachrinne',elettrico:'Elektrische Störung',fv:'Wartung der Photovoltaikanlage',vision:'Drohneninspektion',altro:'Andere Anfrage'};
const times=['Zeitlich flexibel','Vormittag','Nachmittag','Abend'];
const stages=['Anfrage eingegangen','Termin geplant','Rapport bereit','Entwurf bereit'];
const sample={kind:'tetto',description:'Durch mein Dach dringt Wasser ein. Nach dem Regen habe ich an der Decke im Dachgeschoss einen Fleck entdeckt.',town:'Cresciano',when:'Vormittag',customer:'Anna Esempio',contact:'anna@example.com',picture:'tetto.webp',pack:'',vision:true};
const KEY='mainetti-demo-202701-de';
function initial(){return {slots:firstSlots(),n:2,current:'MS-001',jobs:[{...sample,id:'MS-001',stage:0,expenses:[],sample:true}],draft:null}}
let data=initial(),saved=true;
try{let cache=JSON.parse(sessionStorage.getItem(KEY));if(cache?.jobs?.length && cache.current)data=cache}catch{}
data.slots??=firstSlots();
function persist(){try{sessionStorage.setItem(KEY,JSON.stringify(data));saved=true}catch{try{sessionStorage.removeItem(KEY)}catch{}saved=false;toast('Daten bleiben bis zum Neuladen im Arbeitsspeicher.')}}
const cur=()=>data.jobs.find(t=>t.id===data.current)||data.jobs[0];
function goto(path){if(location.hash==='#'+path)render();else location.hash=path}
const head=(title,description,back='home',label='Startseite')=>`<div class="intro"><div class="between"><a href="#${back}" class="back">${label}</a><span class="tag sky">${icon('lock',14)}Simulation</span></div><div class="cluster"><h1>${title}</h1>${description?`<p>${description}</p>`:''}</div></div>`;
function field(k,label,v='',attr='',cl=''){return `<label class="field ${cl}">${label}<input name="${k}" value="${e(v)}" ${attr}></label>`}
function select(k,label,opts,v,cl=''){return `<label class="field ${cl}">${label}<select name="${k}" ${k==='pack'?'':'required'}>${Object.entries(opts).map(([i,x])=>`<option value="${e(i)}"${v===i?' selected':''}>${e(x)}</option>`).join('')}</select></label>`}
const opt=x=>Object.fromEntries(x.map(a=>[a,a]))
const ta=(k,t,v,n=5)=>`<label class="field full">${t}<textarea name="${k}" maxlength="650" minlength="${n}" required rows="3">${e(v)}</textarea></label>`
const details=rows=>`<dl>${rows.filter(([,t])=>!!t).map(([k,t,full])=>`<div class="${full?'full':''}"><dt>${k}</dt><dd>${e(t)}</dd></div>`).join('')}</dl>`;
const submit=(t,ic='')=>`<button type="submit" class="btn primary">${ic?icon(ic):''}${t}</button>`;
const err=`<div role="alert" class="alert" id="error" hidden></div>`;
function showErr(msg){let f=$('#error');if(!f){toast(msg);return}f.textContent=msg;f.hidden=false;f.scrollIntoView({block:'center'})}
const newReq=arg=>{let pack=packs.find(([p])=>p===arg)?.[0]||'';return arg==='esempio'?{...sample}:{kind:pack?'vision':arg==='rapporto'?'tetto':types[arg]?arg:'',description:arg==='rapporto'?'Ich habe bereits einen Bericht von Mainetti Vision. Ich hätte gerne eine Offerte für ':'' ,pack,when:times[0],town:'',customer:'',contact:'',picture:''}}
let receiptPic='',filePending=false,reading=0;
function imageBox(pic){return pic?`<img alt="Anhang der Demo" class="previewimg" src="${e(pic)}">${pic==='tetto.webp'?'<small>Beispielfoto · Mainetti Vision</small>':''}`:''}
function imageField(label,pic){return `<div class="full"><label class="upload">${icon('camera',24)}${label}<input type="file" id="pic" accept="image/jpeg,image/png,image/webp" aria-label="${label}"></label><div class="fileview" id="image">${imageBox(pic)}${pic?act('remove','Foto entfernen'):''}</div><small>JPG, PNG oder WebP bis 12 MB. Das Foto bleibt auf diesem Gerät.</small></div>`}
function setPic(src){
 if(page==='richiesta'){data.draft.picture=src;data.draft.ready=false;persist()}else receiptPic=src;
 if($('#image'))$('#image').innerHTML=imageBox(src)+(src?act('remove','Foto entfernen'):'')
}
async function readFile(f){
 if(!f)return;
 if(f.size>12582912||!['image/jpeg','image/png','image/webp'].includes(f.type))return showErr('Wählen Sie ein Foto im Format JPG, PNG oder WebP bis 12 MB.');
 $('#error').hidden=true;
 let url=URL.createObjectURL(f),i=++reading;filePending=true
 try{
 const im=new Image();im.src=url;await im.decode();if(i!==reading)return;
 let canvas=document.createElement('canvas'),scale=Math.min(1,960/Math.max(im.width,im.height));
 canvas.width=Math.max(1,Math.round(im.width*scale));canvas.height=Math.max(1,Math.round(im.height*scale));
 const ctx=canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(im,0,0,canvas.width,canvas.height);
 setPic(canvas.toDataURL('image/jpeg',.77))
 }catch{if(i===reading)showErr('Dieses Foto lässt sich nicht öffnen. Versuchen Sie es mit einem anderen Bild.')}finally{URL.revokeObjectURL(url);if(i===reading)filePending=false}
}
const pageWrap=(body,w='narrow')=>`<section class="page"><div class="wrap ${w}">${body}</div></section>`;
function request(){
 if(!data.draft||data.draft.origin!==arg)data.draft={...newReq(arg),origin:arg}
 let d=data.draft, review=sub==='riepilogo'&&d.ready;
 let body=head(review?'Anfrage prüfen':d.kind==='vision'?'Inspektion anfragen':'Störung melden','',review?'richiesta/'+arg:d.kind==='vision'?'vision':'home',review?'Bearbeiten':d.kind==='vision'?'Mainetti Vision':'Mainetti Solution')
 let note=callout('Probieren Sie es mit fiktiven Daten aus. Es wird keine Nachricht versendet und kein Termin gebucht.')
 body+=`<div class="sheet stack"><div class="between"><b>${review?'Übersicht':'Ihr Einsatz'}</b><small>Schritt ${review?2:1} von 2</small></div><div class="stepper"><i class="done"></i><i class="${review?'done':''}"></i></div>`
 if(review)body+=`${infoJob(d)}${note}<div class="actions">${act('create','Testanfrage bestätigen','btn primary','tick')}${link('richiesta/'+arg,'Bearbeiten','line')}</div>`
 else body+=`<form class="stack" id="job" autocomplete="off">${note}<div class="between"><b>Womit beginnen wir?</b>${act('example','Beispiel verwenden')}</div><div class="formgrid">
 ${select('kind','Art der Anfrage',{'':'Leistung wählen',...types},d.kind,'full')}<div id="pack" class="full" ${d.kind==='vision'?'':'hidden'}>${select('pack','Vision-Paket',{'':'Noch zu klären',...opt(packs.map(p=>p[0]))},d.pack)}</div>
 ${ta('description','Was ist Ihnen aufgefallen?',d.description)}
 ${imageField('Foto hinzufügen (optional)',d.picture)}
 ${field('town','Ort',d.town,'placeholder="Z. B. Cresciano" required maxlength="70"')}
 <div class='field'>Kontakt und Uhrzeit<small>Wir bestätigen den Termin, sobald wir Ihre Anfrage geprüft haben.</small></div>
 ${field('customer','Name',d.customer,'placeholder="Beispielname" required maxlength="80"')}
 ${field('contact','E-Mail oder Telefon',d.contact,'placeholder="nome@example.com" maxlength="120" required')}
 ${pickDate(d)}
 </div>${err}<div class="actions">${submit('Anfrage prüfen')}${act('blank','Felder leeren')}</div></form>`
 return pageWrap(body+'</div>')
}
function infoJob(j,contact=true,pic=true){return `<div class="cluster">${details([['Dienstleistung',types[j.kind]+(j.pack?' · '+j.pack:'')],['Ort',j.town],['Gemeldetes Problem',j.description,1],['Verfügbarkeit',j.when],['Anfragende Person',j.customer],['Kontaktdaten',contact?j.contact:'']])}${pic?imageBox(j.picture):''}</div>`}
function created(j){return pageWrap(`${head('Testanfrage erfasst','', 'home','Startseite')}<div class="sheet stack"><div class="safe good">${icon('tick')}<b>${j.id} · ${e(j.town)} · ${stages[j.stage]}</b></div><p>Die Anfrage ist in der Demo sichtbar. Sie wurde keinem Techniker übermittelt.</p><div class="actions">${link('clienti/'+j.id,'Vorgang verfolgen','primary','person')}${link('service/'+j.id,'In M Service öffnen','line','fix')}</div>${infoJob(j)}</div>`)}
const stageClient=j=>['Bestätigung ausstehend','Termin geplant','Einsatz abgeschlossen'][Math.min(2,j.stage)];
const visit=j=>j.date?day(j.date)+' · '+(shifts[j.slot]||j.slot):'';
function client(j){
 const steps=['Anfrage eingegangen','Termin geplant','Einsatz abgeschlossen'],s=Math.min(j.stage,2)
 return pageWrap(`${head('Kundenbereich','Hier sehen Sie nur den ausgewählten Vorgang und die freigegebenen Dokumente.')}
 <div class="stack"><div class="sheet stack"><div class="between"><span class="caps">${j.id}${j.sample?' · Beispiel':''}</span><span class="tag ${s===2?'ok':'warn'}">${stageClient(j)}</span></div><h2>${types[j.kind]} · ${e(j.town)}</h2>
 <ol class="progress">${steps.map((t,i)=>`<li class="${s>i?'past':s===i?'now':''}">${t}${i===1&&visit(j)?'<p class="small">'+e(visit(j))+'</p>':''}</li>`).join('')}</ol>
 ${s===0&&j.proposal?'<div class="safe">Vorschlag: '+slotName(j.proposal)+'</div>':''}${s===0?'<p>Der Termin ist noch nicht bestätigt.</p>':s===1?`<div class="safe">${icon('cal')} ${j.vision?'Besichtigung mit Mainetti Vision':'Besuch von Mainetti Solution'} · ${e(visit(j))}</div>`:''}
 <div class="cluster rule"><h3>Freigegebene Dokumente</h3>${j.sharedReport||j.sharedWork?`<div class="actions">${j.sharedReport?act('reportJob','Vision-Bericht','btn line compact','doc'):''}${j.sharedWork?act('work','Rapport','btn line compact','doc'):''}</div>`:'<p>Noch keine Dokumente freigegeben.</p>'}</div>
 <details><summary>Meldung ansehen</summary><br>${infoJob(j)}</details></div>
 <aside class="shade stack" style="border:1px dashed #94a9b8"><span class="caps">Demo-Steuerung</span><p class="small">Spielen Sie dieselbe Anfrage aus der anderen Perspektive durch. Diese Funktionen gehören nicht zum Kundenbereich.</p><div class="actions">${link('service/'+j.id,'Zu M Service','compact','fix')}${link('richiesta','Neue Anfrage','line compact','plus')}</div>${data.jobs.length>1?chooser(j):''}</aside></div>`)
}
function chooser(j){return select('switch','Testvorgang',Object.fromEntries(data.jobs.map(t=>[t.id,t.id+' · '+t.town+' · '+t.customer])),j.id)}
function office(j){
 return pageWrap(`${head(demoApps[page][0],demoApps[page][2],'app','Apps').replace(/<\/div>$/,`<nav class="officeNav" aria-label="App wechseln">${Object.entries(demoApps).filter(([k])=>k!=='spese').map(([t,[name,ic]])=>`<a href="#${t}/${j.id}" class="${page===t||page==='spese'&&t==='center'?'on':''}">${icon(ic,18)}${name}</a>`).join('')}<a href="#insieme">Team</a></nav></div>`)}
 <div class="columns"><div class="stack"><div class="sheet cluster"><div class="between"><span class="caps">${j.id} · ${j.sample?'Beispielfall':'Demo'}</span><span class="tag ${j.stage>=2?'ok':'sky'}">${stages[j.stage]}</span></div><h2>${types[j.kind]}${j.pack?' · '+e(j.pack):''}</h2><p>${e(j.customer)} · ${e(j.town)}</p>${j.technician&&page==='service'?'<b>Techniker: '+e(j.technician)+'</b>':''}
 ${data.jobs.length>1?chooser(j):''}</div>${page==='service'?service(j):page==='center'?center(j):spese(j)}</div>
 <aside class="side stack">${page==='service'?link('calendario','Verfügbarkeit verwalten','line','cal'):''}<div class="sheet stack"><h3>Derselbe Vorgang</h3><ol class="progress">${stages.map((t,i)=>`<li class="${j.stage===i?'now':j.stage>i?'past':''}">${t}</li>`).join('')}</ol><a class="btn line" href="#clienti/${j.id}">${icon('person')}Kundenansicht</a><small>Entwürfe und Ausgaben sind für Kunden nicht sichtbar.</small></div>
 <div class="sheet"><div class="between"><h3>Vorgänge</h3>${link('richiesta','Neu','line compact','plus')}</div>${data.jobs.map(t=>`<a class="ticket ${j===t?'on':''}" href="#${page}/${t.id}"><small>${t.id} · ${stages[t.stage]}</small><strong>${e(t.town)} · ${e(t.customer)}</strong></a>`).join('')}</div>
 ${callout('Testdaten in diesem Browser-Tab. Kein Zugriff auf die produktiven Systeme.')}</aside></div>`,'')
}
function service(j){
 const isV=j.kind==='vision'
 const form=`<form id="visit" class="sheet stack"><h3>${j.stage?'Termin ändern':'Besuch planen'}</h3><p>${e(j.description)}</p><p class="small">Wunsch: ${e(j.when)} · ${e(j.contact)}</p>${imageBox(j.picture)}
 ${planFields(j)}
 <label class="check"><input type="checkbox" name="vision" ${j.vision||isV?'checked':''} ${isV?'disabled':''}>Inspektion mit Mainetti Vision einplanen</label>${err}
 <div class="actions">${data.slots.some(s=>available(s,j.id))?submit(j.stage?'Termin speichern':'Testtermin bestätigen','cal'):''}${j.stage?act('cancelEdit','Abbrechen'):''}</div></form>`
 if(!j.stage||sub==='modifica'&&j.stage===1)return form
 return `<div class="sheet cluster"><div class="between"><span class="mark">${icon('cal')} ${e(visit(j))}</span>${j.stage===1?link('service/'+j.id+'/modifica','Bearbeiten','compact line'):''}</div>
 <p>${e(j.description)}</p><details><summary>Meldung und Foto öffnen</summary><br>${infoJob(j)}</details>
 ${j.vision?`<div class="rule cluster"><h3>Vision-Inspektion</h3><p class="small">Testen Sie die Freigabe mit dem Musterbericht. Das Foto wird nicht automatisch ausgewertet.</p><div class="actions">${act('reportJob','Beispiel öffnen','btn line compact','doc')}${act('shareReport',j.sharedReport?'Bericht zurückziehen':'Für Kunden freigeben','btn compact')}</div><span class="tag ${j.sharedReport?'ok':''}">${j.sharedReport?'In der Demo freigegeben':'Nur intern'}</span></div>`:''}</div>
 ${j.stage===1?`<form id="finish" class="sheet stack"><h2>Arbeitsrapport</h2>${ta('work','Ausgeführte Arbeiten','')}<div>${act('workSample','Beispiel einfügen')}</div><div class="formgrid">${field('hours','Arbeitsstunden','1.5','type="number" step=".25" min=".25" max="240" required')}${field('trips','Fahrten','1','type="number" min="0" max="20" step="1" required')}</div><label class="check"><input type="checkbox" name="share">Rapport in der Demo für Kunden sichtbar machen</label><p class="small">Der Rapport geht ans Büro. Es wird keine Rechnung ausgestellt.</p>${err}${submit('Abschliessen und Rapport erstellen')}</form>`:`<div class="sheet stack"><h3>Einsatz abgeschlossen</h3>${details([['Leistung',j.work,1],['Stunden',j.hours],['Fahrten',String(j.trips)]])}<div class="actions">${act('work','Rapport öffnen','btn line compact','doc')}${act('shareWork',j.sharedWork?'Rapport zurückziehen':'Für Kunden freigeben','textbtn')}</div>${link('center/'+j.id,j.invoice?'Entwurf in M Center prüfen':'Rechnung in M Center vorbereiten','primary','doc')}</div>`}
 ${link('spese/'+j.id,'Ausgabe hinzufügen','line','wallet')}`
}
const baseLines=j=>[{label:'Technische Arbeiten',qty:j.hours,price:120},{label:'Anfahrt',qty:j.trips,price:25}]
const calc=lines=>lines.reduce((tot,l)=>tot+Math.round(l.qty*l.price*100),0)/100;
const lineEditor=(l,i)=>`<div class="pos rule">${field('label'+i,'Leistung',l.label,'maxlength="60" required')}${field('qty'+i,i?'Menge':'Stunden',l.qty,`type="number" required min="0" step="${i?1:.25}" max="999"`)}${field('price'+i,'CHF / Einheit',l.price,'type="number" min="0" required step=".01" max="99999"')}<strong id="line${i}">${money(l.qty*l.price)}</strong></div>`
function center(j){
 const lines=j.invoice||baseLines(j)
 let receiptList=`<section class="sheet stack" id="receipts"><h3>Interne Ausgaben (${j.expenses.length})</h3><p class="small">Belege aus M Spese werden dem Kunden nicht verrechnet.</p>${j.expenses.map((x,i)=>`<div class="cluster rule"><div class="between"><b>${e(x.what)}</b><b>${money(x.cost)}</b></div><small>${day(x.date)} · ${x.ok?'Geprüft':'Zu prüfen'}</small>${imageBox(x.picture)}${x.pdf?fileBtn(x.pdf)||'<small>Das PDF bleibt nach dem Neuladen nicht erhalten.</small>':''}${act('verify:'+i,x.ok?'Erneut zur Prüfung vorlegen':'Als geprüft markieren','btn line compact')}</div>`).join('')}${j.expenses.length?`<div class="between sum"><b>Ausgaben total</b><b>${money(j.expenses.reduce((acc,l)=>acc+l.cost,0))}</b></div>`:''}${link('spese/'+j.id,'M Spese öffnen','line compact','wallet')}</section>`
 return (j.stage<2?`<section class="sheet stack"><h3>Der Rapport ist noch nicht bereit.</h3><p>Für den Vorgang ${j.id} schliessen Sie zuerst den Besuch in M Service ab. Möchten Sie mit einem abgeschlossenen Auftrag beginnen, wählen Sie ein anderes Beispiel.</p>${link('service/'+j.id,'In M Service fortfahren','','fix')}${act('closedJob','Abgeschlossenen Einsatz laden')}${link('fattura/esempio','Brief und Rechnung ansehen','line','doc')}</section>`:`<form id="invoice" class="sheet stack"><div class="between"><h2>Rechnungsentwurf</h2><span class="tag warn">Steuerlich nicht gültig</span></div><p>${e(j.work)}</p><p class="small">Stunden und Fahrten aus dem Rapport ${j.id}. Richtbeträge ohne Berechnung der MWST.</p>
 ${lines.map(lineEditor).join('')}<div class="between sum"><b>Total im Entwurf</b><b id="total">${money(calc(lines))}</b></div>${err}<div class="actions">${submit('Entwurf speichern')}${act('rates','Aus Rapport übernehmen')}</div>
 ${j.invoice?`<div class="cluster" id="savedInvoice"><div class="safe good">${icon('tick')}Entwurf in der Demo gespeichert · ${money(calc(j.invoice))}</div>${link('fattura/'+j.id,'Brief und Rechnung öffnen','line','doc')}</div>`:''}</form>`)+receiptList
}
function spese(j){
 return `<form class="sheet stack" id="expense"><span class="eyebrow">M Center · Auf dem Smartphone</span><h2>Ausgabe hinzufügen</h2><p>Kosten erfassen für Vorgang ${j.id}. Das Büro kann die Kosten in M Center prüfen.</p>${act('expenseSample','Beispiel verwenden')}${imageField('Foto des Belegs (optional)',receiptPic)}${uploadLocal('expense','Beleg als PDF hochladen')}<div id="pdfExpense"></div>
 ${field('what','Beschreibung','','placeholder="Z. B. Verbrauchsmaterial" maxlength="100" required')}<div class="formgrid">${field('date','Datum',today(),`type="date" required max="${today()}"`)}${field('cost','Total in CHF','','type="number" min=".01" max="99999" step=".01" inputmode="decimal" required')}</div>${err}${submit('Zur Prüfung an M Center übergeben','wallet')}${link('center/'+j.id+'/spese','Ausgaben ansehen ('+j.expenses.length+')','line')}</form>`
}


function report(j){
 modal('Inspektionsbericht',`<div class="between">${brand(true)}<span class="tag warn">Muster · ${j?j.id:'Vision'}</span></div>
 <p>Dieses Beispiel zeigt, wie Sie den Bericht lesen. Die Aufnahmen stammen von Mainetti Vision und beziehen sich nicht auf Ihre Anfrage.</p>
 ${compare()}<h3>Dach und Photovoltaikanlage</h3><p><b>Farbfoto.</b> Aus der Vogelperspektive ist die Lage der Module auf den Dachflächen und zum First erkennbar.</p><p><b>Thermografie.</b> Die Farbabstufungen zeigen, wie sich die Oberflächen verhalten. Rote Bereiche allein sind kein Beleg für einen Defekt oder eine undichte Stelle.</p>
 <div class="shade cluster"><h3>Nächster Schritt</h3><p>Module unter gleichen Bedingungen vergleichen. Bei Wassereintritt ist auch eine gezielte Kontrolle des Dachs nötig.</p></div>
 <div class="actions">${act('print','Beispiel drucken','btn line','printer')}${j?act('close','Schliessen','btn'):link('scrivi/rapporto','Reparatur prüfen','primary')}</div>`)
}
const forms={contactForm:prepareReal,slots:addSlot,job,visit:plan,finish,expense,invoice};
function values(f){return Object.fromEntries([...new FormData(f)].filter(([k,v])=>typeof v==='string').map(([k,v])=>[k,v.trim()]))}
function job(vals){
 if(!vals.town||!vals.customer||vals.description.length<5)return showErr('Geben Sie Name, Ort und eine Beschreibung mit mindestens fünf Zeichen ein.')
 if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(vals.contact)&&!(/^\+?[\d\s().-]+$/.test(vals.contact)&&vals.contact.replace(/\D/g,'').length>=7))return showErr('Verwenden Sie eine Testadresse wie anna@example.com oder eine gültige Telefonnummer.')
 if(vals.kind!=='vision')vals.pack=''
 if(vals.proposal&&!available(vals.proposal))return showErr('Dieses Zeitfenster ist nicht mehr verfügbar. Wählen Sie ein anderes Datum.');vals.when=slotName(vals.proposal)
 Object.assign(data.draft,vals,{ready:true,vision:vals.kind==='vision'||vals.kind==='tetto',sample:false})
 persist();goto('richiesta/'+arg+'/riepilogo')
}
function addJob(fields){
 let j={...fields,expenses:[],id:'MS-'+String(data.n++).padStart(3,'0'),stage:fields.stage||0};data.jobs.unshift(j);data.current=j.id;persist();return j
}
function plan(vals){
 let j=cur();if(j.stage>1||!available(vals.choice,j.id))return showErr('Wählen Sie ein freies Zeitfenster.');[vals.date,vals.slot]=vals.choice.split('|')
 Object.assign(j,{date:vals.date,slot:vals.slot,vision:!!vals.vision||j.kind==='vision',stage:1});persist();goto('service/'+j.id);toast('Termin in der Demo aktualisiert.')
}
function finish(vals){
 let j=cur();if(j.stage!==1)return;if(vals.work.length<5)return showErr('Beschreiben Sie kurz die ausgeführten Arbeiten.')
 Object.assign(j,{work:vals.work,hours:Number(vals.hours),trips:Number(vals.trips),sharedWork:!!vals.share,stage:2});persist();render();toast('Rapport in M Center verfügbar.')
}
function expense(vals){
 if(!vals.what)return showErr('Geben Sie eine Beschreibung ein.')
 const j=cur();j.expenses.push({what:vals.what,cost:Number(vals.cost),date:vals.date,ok:false,picture:receiptPic,pdf:selectedPDF});receiptPic='';selectedPDF='';persist();goto('center/'+j.id+'/spese');toast('Testausgabe hinzugefügt.')
}
const readLines=f=>[0,1].map(i=>({label:f.elements['label'+i].value.trim(),qty:+f.elements['qty'+i].value,price:+f.elements['price'+i].value}))
function invoice(vals,form){
 let j=cur();if(j.stage<2)return;let lines=readLines(form)
 if(!lines.every(l=>l.label&&Number.isFinite(l.qty*l.price))||calc(lines)<=0)return showErr('Prüfen Sie die Positionen und geben Sie ein Total über null ein.')
 j.invoice=lines;j.invoiceDate=today();j.stage=3;persist();render(false);$('#savedInvoice').scrollIntoView({block:'center'});toast('Entwurf gespeichert. Keine Rechnung ausgestellt.')
}
function updateCalc(f){const ls=readLines(f);ls.forEach((l,i)=>$('#line'+i).textContent=money(l.qty*l.price));$('#total').textContent=money(calc(ls));if($('#savedInvoice'))$('#savedInvoice').hidden=true}
const jobPages=['service','center','spese','clienti','ricevuta']
function render(top=true){
 reading++;filePending=false;receiptPic='';dropDoc(selectedPDF);selectedPDF=''
 if(panel.open)panel.close();[page,arg,sub]=location.hash.slice(1).split('/');page=page||(visionHost?'vision':'home');arg=arg||'';
 if(!visionHost){
  const prev={service:'immobile',clienti:'immobile',ricevuta:'immobile',calendario:'immobile',center:'impresa',spese:'impresa',fattura:'impresa',richiesta:'scrivi'}
  if(Object.prototype.hasOwnProperty.call(prev,page)){page=prev[page];arg='';sub=''}
 }
 if(['contatto','contact'].includes(page))page='contatti';if(['servizi','tariffe','pacchetti','esempi','processo','sicurezza','faq','ecosystem'].includes(page)){arg=visionHost?'pacchetti':'servizi';page=visionHost?'vision':'home'}
 if(![...jobPages,'scrivi','accesso','immobile','impresa','insieme','calendario','fattura','home','vision','app','contatti','richiesta'].includes(page))page=visionHost?'vision':'home'
 if(page==='fattura'&&arg!=='esempio'){let target=data.jobs.find(j=>j.id===arg&&j.invoice);if(target)data.current=target.id;else arg='esempio'}
 if(jobPages.includes(page)){
  const hit=data.jobs.find(t=>t.id===arg);if(hit){data.current=hit.id;persist()}else if(arg){goto('clienti');toast('Diese Demo ist nicht mehr verfügbar.');return}
 }
 const j=cur(),v=page==='vision'||(visionHost&&['accesso','contatti'].includes(page))||['richiesta','scrivi'].includes(page)&&['vision',...packs.map(p=>p[0])].includes(arg)
 document.body.className=v?'vision':['service','center','spese','app','impresa','insieme'].includes(page)?'business':''
 document.title=({scrivi:'Anfrage · '+(v?'Mainetti Vision':'Mainetti Solution'),accesso:'Kundenbereich',vision:'Mainetti Vision | Drohneninspektionen',home:'Mainetti Solution | Unterhalt und Reparaturen im Tessin',clienti:'Kundenbereich',richiesta:'Einsatz anfragen',calendario:'Verfügbarkeit',fattura:'Brief und Rechnung',immobile:'M Service | Meine Immobilie',impresa:'M Center | Mein Unternehmen',insieme:'M Service + M Center',contatti:'Kontakt Mainetti',app:'Apps',ricevuta:'Testanfrage'}[page]||demoApps[page]?.[0])+(['home','vision','contatti','scrivi','accesso','app','immobile','impresa','insieme'].includes(page)?'':' · Demo')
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
 let show=$('.money').hidden;$$('.money').forEach(n=>n.hidden=!show);btn.textContent=show?'Richtpreise ausblenden':'Richtpreise anzeigen';btn.setAttribute('aria-pressed',String(show));break}
 case 'about':modal('Die Mainetti-Apps','<p>Die Ansichten zeigen die echten Apps mit Beispieldaten. Die kostenlose Testphase beginnt erst, wenn Sie die Registrierung abschliessen und Ihre E-Mail-Adresse bestätigen.</p><p class="small">Logos und Aufnahmen: Mainetti Solution und Mainetti Vision. Das Titelbild des Hauses wurde mit KI erstellt. Es dient der Veranschaulichung und zeigt keine tatsächlich ausgeführte Arbeit.</p><a class="link" href="#app">Apps</a>');break
 case 'reset':modal('Demo zurücksetzen?',`<p>Nur die hier erstellten Daten, Fotos und Entwürfe werden gelöscht. Der Beispielfall wird auf den Ausgangszustand zurückgesetzt.</p><div class="actions">${act('close','Abbrechen','btn line')}${act('clear','Demo zurücksetzen','btn')}</div>`);break
 case 'clear':for(let k of localDocs.keys())dropDoc(k);data=initial();tabApp='service';receiptPic='';persist();goto('home');toast('Demo zurückgesetzt.');break
 case 'tab':tabApp=value;$$('.demoTabs button').forEach(x=>x.setAttribute('aria-pressed',String(x===btn)));$('#tabdesc').textContent=demoApps[value][3];$('#tabContent').innerHTML=example(value);break
 case 'report':report();break
 case 'reportJob':if(page==='service'||j.sharedReport)report(j);break
 case 'shareReport':j.sharedReport=!j.sharedReport;persist();btn.textContent=j.sharedReport?'Bericht zurückziehen':'Für Kunden freigeben';{let badge=btn.parentElement.nextElementSibling;badge.textContent=j.sharedReport?'In der Demo freigegeben':'Nur intern';badge.classList.toggle('ok',j.sharedReport)}toast(j.sharedReport?'Bericht in der Kundenansicht sichtbar.':'Bericht zurückgezogen.');break
 case 'shareWork':j.sharedWork=!j.sharedWork;persist();render(false);toast(j.sharedWork?'Rapport in der Kundenansicht sichtbar.':'Rapport zurückgezogen.');break
 case 'wa':modal('Text für WhatsApp',`<p>Ergänzen und kopieren Sie den Text. Er wird nicht automatisch versendet.</p><label class="field">Nachricht<textarea id="msg" rows="5">Guten Tag, ich benötige einen Einsatz in [Ort]. Mir ist Folgendes aufgefallen: [Beschreibung]. Ich bin [Tag und Zeitfenster] verfügbar. Wann könnten wir telefonieren?</textarea></label>${act('copy','Text kopieren','btn')}`);break
 case 'copy':{let msg=$('#msg');msg.select();Promise.resolve().then(()=>navigator.clipboard.writeText(msg.value)).then(()=>btn.textContent='Text kopiert').catch(()=>{msg.focus();msg.select();btn.textContent='Wählen Sie für den markierten Text «Kopieren»'});break}
 case 'remove':reading++;filePending=false;$('#pic').value='';setPic('');break
 case 'blank':data.draft={...newReq(''),origin:arg};persist();render(false);break
 case 'example':{let v=$('#job').elements.kind.value==='vision';data.draft={...sample,origin:arg,...(v?{kind:'vision',description:'Ich möchte nach dem Gewitter das Dach und die Solarmodule kontrollieren lassen.',pack:$('#job').elements.pack.value}:{})};persist();render(false);toast('Sie können die Beispieldaten ändern.');break}
 case 'create':if(data.draft?.ready){if(data.draft.proposal&&!available(data.draft.proposal)){toast('Wählen Sie eine neue Uhrzeit.');goto('richiesta/'+arg);break}let fields=data.draft;data.draft=null;btn.disabled=true;let t=addJob(fields);goto('ricevuta/'+t.id)}break
 case 'cancelEdit':goto('service/'+j.id);break
 case 'workSample':$('#finish').elements.work.value=j.vision?'Besichtigung und Sichtkontrolle des Dachs. Die zu prüfenden Stellen wurden dokumentiert.':'Besichtigung und Prüfung des gemeldeten Problems. Vereinbarte Wartung durchgeführt.';break
 case 'closedJob':{let prev=data.jobs.find(t=>t.sample&&t.stage===2);let t=prev||addJob({...sample,stage:2,date:today(),slot:'Vormittag',work:'Dachkontrolle und Reinigung der Dachrinne.',hours:1.5,trips:1,sample:true});goto('center/'+t.id);break}
 case 'rates':baseLines(j).forEach(({label,qty,price},i)=>{let fields=$('#invoice').elements;fields['label'+i].value=label;fields['qty'+i].value=qty;fields['price'+i].value=price});updateCalc($('#invoice'));break
 case 'expenseSample':{const f=$('#expense').elements;f.what.value='Verbrauchsmaterial';f.cost.value='38.50';f.date.value=today();break}
 case 'verify':j.expenses[value].ok=!j.expenses[value].ok;persist();let el=j.expenses[value];btn.textContent=el.ok?'Erneut zur Prüfung vorlegen':'Als geprüft markieren';btn.parentElement.querySelector('small').textContent=day(el.date)+' · '+(el.ok?'Geprüft':'Zu prüfen');break
 case 'work':if(j.stage>1&&(page==='service'||j.sharedWork))modal('Arbeitsrapport',`<span class="tag sky">Demo · ${j.id}</span>${details([['Kunde',j.customer],['Ort',j.town],['Besuchsdatum',day(j.date)],['Dienstleistung',types[j.kind]],['Ausgeführte Tätigkeit',j.work,1],['Stunden',j.hours],['Fahrten',String(j.trips)]])}${act('print','Rapport drucken','btn line','printer')}`);break
 case 'pdf':downloadDemo(arg==='esempio'||!j.invoice?exampleBill():j);break
 case 'part':$('#foglio'+value).scrollIntoView({block:'start'});break
 case 'zoom':{let big=$('.proof').classList.toggle('large');btn.textContent=big?'Einpassen':'Vergrössern';scaleDocs();break}
 case 'slot':{let q=btn.dataset.when;for(let b of $$('.slotgrid button'))b.setAttribute('aria-pressed',String(b===btn));$('#job').elements.proposal.value=q;data.draft.proposal=q;data.draft.ready=false;persist();break}
 case 'unslot':{const q=btn.dataset.when;if(available(q)){data.slots=data.slots.filter(s=>s!==q);persist();render(false);toast('Zeitfenster aus der Demo entfernt.')}break}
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
 if(ev.target.type==='range'){let el=ev.target;el.closest('.camera').style.setProperty('--at',el.value+'%');el.setAttribute('aria-valuetext',el.value+' Prozent Farbfoto');el.parentElement.querySelector('.lt').style.opacity=el.value<30?'0':'1';el.parentElement.querySelector('.rt').style.opacity=el.value>70?'0':'1';return}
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
 if(filePending)return showErr('Warten Sie, bis das Foto im Formular erscheint.')
 if($('#error'))$('#error').hidden=true
 forms[f.id]?.(values(f),f)
})
window.addEventListener('hashchange',()=>render())
render()

