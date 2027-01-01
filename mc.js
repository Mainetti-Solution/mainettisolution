'use strict';
// Stampa M Center, prova isolata senza anagrafiche o funzioni di pagamento.
function getHtmlPagina(tipoDoc, datiDoc, cliente, vociChunk, numeroPagina, totalePagine, logoImg, scadenza, totaliFinali = null) {
    
    const isPrimaPagina = numeroPagina === 1;
    const isUltimaPagina = totaliFinali !== null;
    const titoloDoc = tipoDoc === 'fattura' ? 'FATTURA' : 'OFFERTA';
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
                    <div style="font-size: 14px; margin-top: 5px; color: #555;">Pagina ${numeroPagina} di ${totalePagine}</div>
                    <div style="font-size: 14px; color: #555;">N° ${mcEscape(datiDoc.numero)}</div>
                    <div style="font-size: 14px; color: #555;">Data: ${formatDateDMY(datiDoc.data)}</div>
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
                    <span style="font-size: 12px; color: #666;">${titoloDoc} N° ${mcEscape(datiDoc.numero)} - Pagina ${numeroPagina} di ${totalePagine}</span>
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
                    <div style="font-size: 11px; text-transform: uppercase; color: #888; font-weight: bold; margin-bottom: 5px;">${mcEscape((cliente.titolo && String(cliente.titolo).trim()) ? String(cliente.titolo).trim() : "Spettabile")}</div>
                    <div style="font-size: 15px; line-height: 1.4; color: #000;">
                        <strong>${mcEscape(cliente.nome)}</strong><br>
                        ${mcEscape(cliente.indirizzo || "")}<br>
                        ${mcEscape(cliente.cap || "")} ${mcEscape(cliente.citta || "")}
                    </div>
                </td>
                <td style="vertical-align: top; width: 50%; text-align: right;">
                    <div style="font-size: 11px; text-transform: uppercase; color: #888; font-weight: bold; margin-bottom: 5px;">Dettagli</div>
                    <div style="font-size: 15px; line-height: 1.4; color: #000;">
                        Riferimento: ${mcEscape(datiDoc.riferimento || "-")}<br>
                        Scadenza: ${formatDateDMY(scadenza.toISOString().split('T')[0])}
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
                            <td style="padding: 4px; text-align: right;">Subtotale:</td>
                            <td style="padding: 4px; text-align: right;">CHF ${subt.toFixed(2)}</td>
                        </tr>
                        <tr>
                            <td style="padding: 4px; text-align: right;">EXTRA SCONTO (${extraPerc}%):</td>
                            <td style="padding: 4px; text-align: right;">CHF ${extraImp.toFixed(2)}</td>
                        </tr>
                        <tr>
                            <td style="padding: 4px; text-align: right;">Imponibile:</td>
                            <td style="padding: 4px; text-align: right;">CHF ${imponibileNetto.toFixed(2)}</td>
                        </tr>
                        <tr>
                            <td style="padding: 4px; text-align: right;">IVA (${mcEscape(datiDoc.ivaPercentuale || 0)}%):</td>
                            <td style="padding: 4px; text-align: right;">${totaliFinali.totaleIVA?.toFixed(2) || "0.00"}</td>
                        </tr>
                        <tr>
                            <td style="padding: 10px 4px 4px; text-align: right; font-weight: bold; font-size: 16px; color: ${coloreAccento}; border-top: 1px solid #ccc;">TOTALE</td>
                            <td style="padding: 10px 4px 4px; text-align: right; font-weight: bold; font-size: 16px; color: ${coloreAccento}; border-top: 1px solid #ccc;">CHF ${totaliFinali.totale?.toFixed(2) || "0.00"}</td>
                        </tr>
                    </table>
                </td>
            </tr>
        </table>

        <div style="margin-top: 8mm; margin-bottom: 12mm; font-size: 12px; color: #333; border: 1px solid #eee; padding: 10px; background-color: #fcfcfc;">
            <strong>Concerne:</strong> ${mcEscape(datiDoc.concerne || "-")}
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
                    <th style="text-align: left; padding: 10px 8px; color: #444; width: 45%;">DESCRIZIONE</th>
                    <th style="text-align: center; padding: 10px 8px; color: #444; width: 10%;">QTÀ</th>
                    <th style="text-align: right; padding: 10px 8px; color: #444; width: 15%;">PREZZO</th>
                    <th style="text-align: center; padding: 10px 8px; color: #444; width: 10%;">SCONTO</th>
                    <th style="text-align: right; padding: 10px 8px; color: #444; width: 20%;">TOTALE</th>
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
                        <h4 style="margin: 0 0 5px 0; color: #000; font-size: 11px; text-transform: uppercase;">Contatti</h4>
                        <p style="margin: 0;">Tel: ${mcEscape(AZIENDA_INFO.telefono)}</p>
                        <p style="margin: 0;">Email: ${mcEscape(AZIENDA_INFO.email)}</p>
                    </td>
                    <td style="vertical-align: top; width: 33%;">
                        <h4 style="margin: 0 0 5px 0; color: #000; font-size: 11px; text-transform: uppercase;">Documento di prova</h4>
                        <p style="margin: 0;">${mcEscape(AZIENDA_INFO.banca)}</p>
                        <p style="margin: 0;"><strong>Non pagabile</strong></p>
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
        : "Spett.le";

    const titoloNorm = String(titoloCliente).trim();
    const titoloLower = titoloNorm.toLowerCase();

    // Modalità linguistica (TU / LEI / VOI) in base al titolo scelto nel cliente
    let modo = "lei";
    if (titoloLower.startsWith("spett")) modo = "voi";
    if (titoloLower === "gentile") modo = "tu";

    const nomeDoc = (tipo === 'fattura') ? "Fattura" : "Offerta";
    const oggetto = `Trasmissione ${nomeDoc.toLowerCase()} n° ${datiDoc.numero} del ${formatDateDMY(datiDoc.data)}`;

    const nomeCompleto = (cliente && cliente.nome) ? String(cliente.nome).trim() : "";
    const nomeBreve = nomeCompleto ? nomeCompleto.split(/\s+/)[0] : "";

    const salutoRiga = (modo === "tu")
        ? `Gentile ${nomeBreve || nomeCompleto}`.trim()
        : `${titoloNorm} ${nomeCompleto}`.trim();

    const invio = (modo === "tu") ? "ti invio" : (modo === "voi") ? "Vi invio" : "Le invio";
    const ringrazio = (modo === "tu") ? "Ti ringrazio" : (modo === "voi") ? "Vi ringrazio" : "La ringrazio";
    const tuaSuaVostra = (modo === "tu") ? "tua" : (modo === "voi") ? "vostra" : "Sua";

    const dettaglioConcerne = (datiDoc && datiDoc.concerne && String(datiDoc.concerne).trim())
        ? `, in particolare per <strong>${mcEscape(String(datiDoc.concerne).trim())}</strong>`
        : "";

    const testo = (tipo === 'fattura')
        ? `
            <div style="margin-bottom: 12px;">${mcEscape(salutoRiga)},</div>
            <div>
                in allegato ${invio} la <strong>fattura</strong> relativa all’intervento del ${formatDateDMY(datiDoc.visita)}.<br>
                Scadenza indicativa: <strong>${formatDateDMY(scadenza.toISOString().split('T')[0])}</strong>.<br>
                <br><strong>Facsimile: non è richiesto alcun pagamento.</strong>
            </div>
            <div style="margin-top: 14px;">
                ${ringrazio} per la fiducia accordata a <strong>${mcEscape(AZIENDA_INFO.nome)}</strong>. 
                Resto a ${tuaSuaVostra} completa disposizione per qualsiasi chiarimento in merito ai dettagli del documento o per future necessità tecniche.
            </div>
          `
        : `
            <div style="margin-bottom: 12px;">${mcEscape(salutoRiga)},</div>
            <div>
                Con la presente ${invio} in allegato la <strong>nostra offerta</strong>${dettaglioConcerne}.<br>
                Resto a ${tuaSuaVostra} completa disposizione per qualsiasi chiarimento in merito ai dettagli del documento o per eventuali adeguamenti.
            </div>
            <div style="margin-top: 14px;">
                ${ringrazio} per la fiducia accordata a <strong>${mcEscape(AZIENDA_INFO.nome)}</strong>.
            </div>
          `;

    const firma = `
        Cordiali saluti,<br><br>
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
                    <div>Tel: ${mcEscape(AZIENDA_INFO.telefono)}</div>
                    <div>${mcEscape(AZIENDA_INFO.email)}</div>
                </td>
            </tr>
        </table>

        <table style="width:100%; border-collapse: collapse; margin-bottom: 22px;">
            <tr>
                <td style="width:55%; vertical-align: top;">
                    <div style="font-size: 11px; text-transform: uppercase; color: #666; font-weight: bold; margin-bottom: 6px;">${mcEscape(titoloNorm)}</div>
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
            <div style="font-weight: bold; text-transform: uppercase; color:#111;">Oggetto:</div>
            <div style="margin-top: 4px;">${mcEscape(oggetto)}</div>
        </div>

        <div style="font-size: 13px; line-height: 1.6; margin-top: 10px;">
            ${testo}
        </div>

        <div style="font-size: 13px; line-height: 1.6; margin-top: 40px;">
            ${firma}
        </div>

        <div style="position:absolute; left:40px; right:40px; bottom:35px; font-size:10px; color:#666; border-top:1px solid #eee; padding-top:10px;">
            ${mcEscape(AZIENDA_INFO.nome)} · ${mcEscape(AZIENDA_INFO.indirizzo)} · ${mcEscape(AZIENDA_INFO.cap_citta)} · Tel ${mcEscape(AZIENDA_INFO.telefono)} · ${mcEscape(AZIENDA_INFO.email)}
        </div>
    </div>
    `;
}

const AZIENDA_INFO={nome:"Mainetti Solution",indirizzo:"Via Cantonale 90",cap_citta:"6705 Cresciano",telefono:"+41 78 662 25 88",email:"info@mainettisolution.ch",firma:"Ufficio clienti",idi_iva:"Facsimile",banca:"Nessun versamento"};
const mcEscape=v=>e(v),formatDateDMY=v=>day(v)
function exampleBill(){
 const date=today()
 return {...sample,id:'MS-001',invoiceDate:date,date,work:"Controllo della copertura e pulizia della grondaia lato giardino.",invoice:baseLines({hours:1.5,trips:1})}
}
function sheetsMC(j) {
 const total=calc(j.invoice)
 const info={numero:'DEMO-'+j.id.split('-').pop(),data:j.invoiceDate||today(),riferimento:'Bollettino '+j.id,visita:j.date||today(),concerne:j.work,ivaPercentuale:0}
 const due=new Date(info.data+'T12:00:00Z');due.setUTCDate(due.getUTCDate()+10)
 const who={titolo:'Gentile',nome:j.customer,indirizzo:'Via Esempio 12',citta:j.town,cap:j.town==='Cresciano'?'6705':''}
 const logo={src:'solution.webp',naturalHeight:195}
 const rows=j.invoice.map((l,i)=>({descrizione:l.label,qta:l.qty+(i?'':' h'),prezzo:l.price,sconto:0,totaleRiga:calc([l])}))
 const a=getHtmlLetteraAccompagnamento('fattura',info,who,due,logo)
 const b=getHtmlPagina('fattura',info,who,rows,1,1,logo,due,{subtotale:total,totaleIVA:0,totale:total})
 return [a,b].map((html,i)=>`<div class="paperBox" id="foglio${i}">${html.trim().replace(/<\/div>$/,`<div class="fac">FACSIMILE · NON PAGABILE</div></div>`)}</div>`).join('')
}
function invoiceView(j) {
 let demo=arg==='esempio'||!j.invoice;
 if(demo)j=exampleBill()
 return `<div class="docs"><div class="wrap narrow"><div class="between"><a class="back" href="#${demo?'app':'center/'+j.id}">${demo?'App per aziende':'M Center'}</a><span class="tag warn">Facsimile · ${money(calc(j.invoice))}</span></div><h1>Lettera e fattura</h1><p class="small">Due pagine A4 di prova. Nessuna emissione, nessun pagamento.</p>
 <div class="docTools"><div class="actions"><button data-act="pdf" id="pdfBtn" class="btn compact">Scarica PDF</button>${act('print','Stampa','btn compact line','printer')}</div><div class="actions">${act('part:0','Lettera','textbtn')}${act('part:1','Fattura','textbtn')}${act('zoom','Ingrandisci','textbtn')}</div><div id="pdfNote" role="status" class="small" hidden></div></div>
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
 btn.disabled=true;btn.textContent='Preparo il PDF…'
 note.hidden=false;note.textContent='Impaginazione in corso sul dispositivo.'
 try{
  stage.className='mc-export';stage.setAttribute('aria-hidden','true');stage.innerHTML=sheetsMC(j);document.body.append(stage)
  docScripts??=Promise.all([library('paint.js'),library('pdf-lib.js')])
  await Promise.all([docScripts,...Array.from(stage.querySelectorAll('img'),img=>img.decode())])
  const pdf=await PDFLib.PDFDocument.create()
  pdf.setTitle('Mainetti Solution | Lettera e fattura dimostrativa '+j.id)
  for(let el of stage.querySelectorAll('.page-container')){
   const raster=await html2canvas(el,{backgroundColor:'#ffffff',logging:false,scale:2,width:794,height:1123,windowWidth:1080,windowHeight:1390,scrollX:0,scrollY:0})
   const img=await pdf.embedJpg(raster.toDataURL('image/jpeg',.97))
   const sheet=pdf.addPage([595.276,841.89])
   sheet.drawImage(img,{x:0,y:0,width:595.276,height:841.89})
   raster.width=raster.height=1
  }
  if(!btn.isConnected)return
  const url=URL.createObjectURL(new Blob([await pdf.save()],{type:'application/pdf'}))
  let a=document.createElement('a');a.href=url;a.download='Mainetti-Solution_Facsimile_'+j.id+'.pdf';a.textContent='Scarica di nuovo il PDF';a.className='link'
  note.replaceChildren('PDF pronto · 2 pagine. ',a);a.click();btn.hidden=true
  setTimeout(()=>{URL.revokeObjectURL(url);btn.hidden=false;note.hidden=true},180000)
 }catch{docScripts=null;note.textContent='Scegli Stampa e poi Salva come PDF per ottenere entrambe le pagine.'}
 finally{btn.disabled=false;btn.textContent='Scarica PDF';stage.remove()}
}

