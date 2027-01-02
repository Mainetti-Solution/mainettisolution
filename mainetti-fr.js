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
    const titoloDoc = tipoDoc === 'fattura' ? 'FACTURE' : 'OFFRE';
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
                    <div style="font-size: 14px; margin-top: 5px; color: #555;">Page ${numeroPagina} sur ${totalePagine}</div>
                    <div style="font-size: 14px; color: #555;">N° ${mcEscape(datiDoc.numero)}</div>
                    <div style="font-size: 14px; color: #555;">Date : ${formatDateDMY(datiDoc.data)}</div>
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
                    <span style="font-size: 12px; color: #666;">${titoloDoc} N° ${mcEscape(datiDoc.numero)} - Page ${numeroPagina} sur ${totalePagine}</span>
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
                    <div style="font-size: 11px; text-transform: uppercase; color: #888; font-weight: bold; margin-bottom: 5px;">Destinataire</div>
                    <div style="font-size: 15px; line-height: 1.4; color: #000;">
                        <strong>${mcEscape(cliente.nome)}</strong><br>
                        ${mcEscape(cliente.indirizzo || "")}<br>
                        ${mcEscape(cliente.cap || "")} ${mcEscape(cliente.citta || "")}
                    </div>
                </td>
                <td style="vertical-align: top; width: 50%; text-align: right;">
                    <div style="font-size: 11px; text-transform: uppercase; color: #888; font-weight: bold; margin-bottom: 5px;">Détails</div>
                    <div style="font-size: 15px; line-height: 1.4; color: #000;">
                        Référence : ${mcEscape(datiDoc.riferimento || "-")}<br>
                        Échéance : ${formatDateDMY(scadenza.toISOString().split('T')[0])}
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
                            <td style="padding: 4px; text-align: right;">Sous-total :</td>
                            <td style="padding: 4px; text-align: right;">CHF ${subt.toFixed(2)}</td>
                        </tr>
                        <tr>
                            <td style="padding: 4px; text-align: right;">RABAIS SUPPLÉMENTAIRE (${extraPerc}%):</td>
                            <td style="padding: 4px; text-align: right;">CHF ${extraImp.toFixed(2)}</td>
                        </tr>
                        <tr>
                            <td style="padding: 4px; text-align: right;">Base imposable :</td>
                            <td style="padding: 4px; text-align: right;">CHF ${imponibileNetto.toFixed(2)}</td>
                        </tr>
                        <tr>
                            <td style="padding: 4px; text-align: right;">TVA (${mcEscape(datiDoc.ivaPercentuale || 0)}%):</td>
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
            <strong>Concerne :</strong> ${mcEscape(datiDoc.concerne || "-")}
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
                    <th style="text-align: left; padding: 10px 8px; color: #444; width: 45%;">DESCRIPTION</th>
                    <th style="text-align: center; padding: 10px 8px; color: #444; width: 10%;">QTÉ</th>
                    <th style="text-align: right; padding: 10px 8px; color: #444; width: 15%;">PRIX</th>
                    <th style="text-align: center; padding: 10px 8px; color: #444; width: 10%;">RABAIS</th>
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
                        <h4 style="margin: 0 0 5px 0; color: #000; font-size: 11px; text-transform: uppercase;">Contact</h4>
                        <p style="margin: 0;">Tél. : ${mcEscape(AZIENDA_INFO.telefono)}</p>
                        <p style="margin: 0;">E-mail : ${mcEscape(AZIENDA_INFO.email)}</p>
                    </td>
                    <td style="vertical-align: top; width: 33%;">
                        <h4 style="margin: 0 0 5px 0; color: #000; font-size: 11px; text-transform: uppercase;">Document de démonstration</h4>
                        <p style="margin: 0;">${mcEscape(AZIENDA_INFO.banca)}</p>
                        <p style="margin: 0;"><strong>Non payable</strong></p>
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
        : "À l’attention de";

    const titoloNorm = String(titoloCliente).trim();
    const titoloLower = titoloNorm.toLowerCase();

    // Modalità linguistica (TU / LEI / VOI) in base al titolo scelto nel cliente
    let modo = "lei";
    if (titoloLower.startsWith("spett")) modo = "voi";
    if (titoloLower === "gentile") modo = "tu";

    const nomeDoc = (tipo === 'fattura') ? "Facture" : "Offre";
    const oggetto = `Envoi de la ${nomeDoc.toLowerCase()} n° ${datiDoc.numero} du ${formatDateDMY(datiDoc.data)}`;

    const nomeCompleto = (cliente && cliente.nome) ? String(cliente.nome).trim() : "";
    const nomeBreve = nomeCompleto ? nomeCompleto.split(/\s+/)[0] : "";

    const salutoRiga = (modo === "tu")
        ? `Bonjour ${nomeBreve || nomeCompleto}`.trim()
        : `${titoloNorm} ${nomeCompleto}`.trim();

    const invio = (modo === "tu") ? "je vous adresse" : (modo === "voi") ? "je vous adresse" : "je vous adresse";
    const ringrazio = (modo === "tu") ? "Je vous remercie" : (modo === "voi") ? "Je vous remercie" : "Je vous remercie";
    const tuaSuaVostra = "votre";

    const dettaglioConcerne = (datiDoc && datiDoc.concerne && String(datiDoc.concerne).trim())
        ? `, notamment pour <strong>${mcEscape(String(datiDoc.concerne).trim())}</strong>`
        : "";

    const testo = (tipo === 'fattura')
        ? `
            <div style="margin-bottom: 12px;">${mcEscape(salutoRiga)},</div>
            <div>
                En pièce jointe, ${invio} la <strong>facture</strong> relative à l’intervention du ${formatDateDMY(datiDoc.visita)}.<br>
                Échéance indicative : <strong>${formatDateDMY(scadenza.toISOString().split('T')[0])}</strong>.<br>
                <br><strong>Spécimen : aucun paiement n’est demandé.</strong>
            </div>
            <div style="margin-top: 14px;">
                ${ringrazio} pour la confiance que vous accordez à <strong>${mcEscape(AZIENDA_INFO.nome)}</strong>. 
                Je reste à ${tuaSuaVostra} disposition pour toute question sur ce document ou pour tout besoin technique à venir.
            </div>
          `
        : `
            <div style="margin-bottom: 12px;">${mcEscape(salutoRiga)},</div>
            <div>
                Par la présente, ${invio} en pièce jointe <strong>notre offre</strong>${dettaglioConcerne}.<br>
                Je reste à ${tuaSuaVostra} disposition pour toute question sur ce document ou pour d’éventuelles adaptations.
            </div>
            <div style="margin-top: 14px;">
                ${ringrazio} pour la confiance que vous accordez à <strong>${mcEscape(AZIENDA_INFO.nome)}</strong>.
            </div>
          `;

    const firma = `
        Meilleures salutations,<br><br>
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
                    <div>Tél. : ${mcEscape(AZIENDA_INFO.telefono)}</div>
                    <div>${mcEscape(AZIENDA_INFO.email)}</div>
                </td>
            </tr>
        </table>

        <table style="width:100%; border-collapse: collapse; margin-bottom: 22px;">
            <tr>
                <td style="width:55%; vertical-align: top;">
                    <div style="font-size: 11px; text-transform: uppercase; color: #666; font-weight: bold; margin-bottom: 6px;">Destinataire</div>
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
            <div style="font-weight: bold; text-transform: uppercase; color:#111;">Objet :</div>
            <div style="margin-top: 4px;">${mcEscape(oggetto)}</div>
        </div>

        <div style="font-size: 13px; line-height: 1.6; margin-top: 10px;">
            ${testo}
        </div>

        <div style="font-size: 13px; line-height: 1.6; margin-top: 40px;">
            ${firma}
        </div>

        <div style="position:absolute; left:40px; right:40px; bottom:35px; font-size:10px; color:#666; border-top:1px solid #eee; padding-top:10px;">
            ${mcEscape(AZIENDA_INFO.nome)} · ${mcEscape(AZIENDA_INFO.indirizzo)} · ${mcEscape(AZIENDA_INFO.cap_citta)} · Tél. ${mcEscape(AZIENDA_INFO.telefono)} · ${mcEscape(AZIENDA_INFO.email)}
        </div>
    </div>
    `;
}

const AZIENDA_INFO={nome:"Mainetti Solution",indirizzo:"Via Cantonale 90",cap_citta:"6705 Cresciano",telefono:"+41 78 662 25 88",email:"info@mainettisolution.ch",firma:"Service clientèle",idi_iva:"Spécimen",banca:"Aucun versement"};
const mcEscape=v=>e(v),formatDateDMY=v=>day(v)
function exampleBill(){
 const date=today()
 return {...sample,id:'MS-001',invoiceDate:date,date,work:"Contrôle de la toiture et nettoyage du chéneau côté jardin.",invoice:baseLines({hours:1.5,trips:1})}
}
function sheetsMC(j) {
 const total=calc(j.invoice)
 const info={numero:'DEMO-'+j.id.split('-').pop(),data:j.invoiceDate||today(),riferimento:'Rapport d’intervention '+j.id,visita:j.date||today(),concerne:j.work,ivaPercentuale:0}
 const due=new Date(info.data+'T12:00:00Z');due.setUTCDate(due.getUTCDate()+10)
 const who={titolo:'Bonjour',nome:j.customer,indirizzo:'Via Esempio 12',citta:j.town,cap:j.town==='Cresciano'?'6705':''}
 const logo={src:'solution.webp',naturalHeight:195}
 const rows=j.invoice.map((l,i)=>({descrizione:l.label,qta:l.qty+(i?'':' h'),prezzo:l.price,sconto:0,totaleRiga:calc([l])}))
 const a=getHtmlLetteraAccompagnamento('fattura',info,who,due,logo)
 const b=getHtmlPagina('fattura',info,who,rows,1,1,logo,due,{subtotale:total,totaleIVA:0,totale:total})
 return [a,b].map((html,i)=>`<div class="paperBox" id="foglio${i}">${html.trim().replace(/<\/div>$/,`<div class="fac">SPÉCIMEN · NON PAYABLE</div></div>`)}</div>`).join('')
}
function invoiceView(j) {
 let demo=arg==='esempio'||!j.invoice;
 if(demo)j=exampleBill()
 return `<div class="docs"><div class="wrap narrow"><div class="between"><a class="back" href="#${demo?'app':'center/'+j.id}">${demo?'Applications pour entreprises':'M Center'}</a><span class="tag warn">Spécimen · ${money(calc(j.invoice))}</span></div><h1>Lettre et facture</h1><p class="small">Deux pages A4 de démonstration. Aucune émission, aucun paiement.</p>
 <div class="docTools"><div class="actions"><button data-act="pdf" id="pdfBtn" class="btn compact">Télécharger le PDF</button>${act('print','Imprimer','btn compact line','printer')}</div><div class="actions">${act('part:0','Lettre','textbtn')}${act('part:1','Facture','textbtn')}${act('zoom','Agrandir','textbtn')}</div><div id="pdfNote" role="status" class="small" hidden></div></div>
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
 btn.disabled=true;btn.textContent='Préparation du PDF…'
 note.hidden=false;note.textContent='Mise en page en cours sur cet appareil.'
 try{
  stage.className='mc-export';stage.setAttribute('aria-hidden','true');stage.innerHTML=sheetsMC(j);document.body.append(stage)
  docScripts??=Promise.all([library('paint.js'),library('pdf-lib.js')])
  await Promise.all([docScripts,...Array.from(stage.querySelectorAll('img'),img=>img.decode())])
  const pdf=await PDFLib.PDFDocument.create()
  pdf.setTitle('Mainetti Solution | Lettre et facture de démonstration '+j.id)
  for(let el of stage.querySelectorAll('.page-container')){
   const raster=await html2canvas(el,{backgroundColor:'#ffffff',logging:false,scale:2,width:794,height:1123,windowWidth:1080,windowHeight:1390,scrollX:0,scrollY:0})
   const img=await pdf.embedJpg(raster.toDataURL('image/jpeg',.97))
   const sheet=pdf.addPage([595.276,841.89])
   sheet.drawImage(img,{x:0,y:0,width:595.276,height:841.89})
   raster.width=raster.height=1
  }
  if(!btn.isConnected)return
  const url=URL.createObjectURL(new Blob([await pdf.save()],{type:'application/pdf'}))
  let a=document.createElement('a');a.href=url;a.download='Mainetti-Solution_Facsimile_'+j.id+'.pdf';a.textContent='Télécharger à nouveau le PDF';a.className='link'
  note.replaceChildren('PDF prêt · 2 pages. ',a);a.click();btn.hidden=true
  setTimeout(()=>{URL.revokeObjectURL(url);btn.hidden=false;note.hidden=true},180000)
 }catch{docScripts=null;note.textContent='Choisissez « Imprimer », puis « Enregistrer au format PDF » pour obtenir les deux pages.'}
 finally{btn.disabled=false;btn.textContent='Télécharger le PDF';stage.remove()}
}


;

'use strict';
const shifts={'Matin':'08:00 – 12:00','Après-midi':'13:00 – 17:00','Soir':'17:00 – 19:00'}
const slotName=s=>s?day(s.slice(0,10))+' · '+shifts[s.slice(11)]:'À convenir'
const dayPlus=n=>{let t=new Date(today()+'T12:00Z');t.setUTCDate(t.getUTCDate()+n);return t.toISOString().slice(0,10)}
function firstSlots(){
 const out=[]
 for(let i=1;out.length<4;i++){
 let d=dayPlus(i);if([0,6].includes(new Date(d+'T12:00Z').getUTCDay()))continue
 out.push(d+'|'+(out.length%2?'Après-midi':'Matin'))}
 return out
}
function available(s,own=''){
 return s&&s.slice(0,10)>today()&&data.slots.includes(s)&&!data.jobs.some(t=>t.id!==own&&t.stage>0&&t.date+'|'+t.slot===s)
}
function pickDate(d){
 const free=data.slots.filter(s=>available(s))
 const dayLabel=s=>new Intl.DateTimeFormat('fr-CH',{weekday:'short',day:'numeric',month:'short'}).format(new Date(s.slice(0,10)+'T12:00:00'))
 return `<section class="full cluster pick"><h3>Proposer un rendez-vous</h3><p class="small">${free.length?'Choisissez un créneau de la démo. La date ne sera valable qu’après confirmation du technicien.':'Aucun créneau publié. Le technicien vous proposera une date.'}</p>
 <div class="slotgrid">${free.map(s=>`<button type="button" data-act="slot" data-when="${e(s)}" aria-pressed="${d.proposal===s}"><b>${dayLabel(s)}</b><span>${shifts[s.slice(11)]}</span></button>`).join('')}<button type="button" data-act="slot" data-when="" aria-pressed="${!free.includes(d.proposal)}">À convenir</button></div><input type="hidden" name="proposal" value="${e(free.includes(d.proposal)?d.proposal:'')}"></section>`
}
function scheduleEditor(){
 const list=data.slots.filter(s=>s.slice(0,10)>today())
 return pageWrap(`${head('Disponibilité','Ouvrez un créneau à la fois pour la démo. Aucun lien avec votre calendrier personnel.','service','M Service')}
 <form class="sheet stack" id="slots"><h2>Proposer un créneau</h2><div class="formgrid">${field('date','Jour',dayPlus(1),`type="date" min="${dayPlus(1)}" required`)}${select('slot','Créneau',shifts,'Matin')}</div>${err}${submit('Ajouter un créneau','plus')}</form>
 <section class="sheet stack" style="margin-top:18px"><h2>Créneaux proposés</h2><p class="small">Seuls les créneaux libres figurent dans le formulaire. La demande ne bloque pas la place : c’est vous qui confirmez.</p>${list.map(s=>`<div class="between rule"><div><b>${slotName(s)}</b><p class="small">${available(s)?'Disponible':'Confirmé · masqué dans le formulaire'}</p></div>${available(s)?`<button data-act="unslot" data-when="${e(s)}" class="btn compact line" aria-label="Retirer ${e(slotName(s))}">Retirer</button>`:''}</div>`).join('')||'<p>Aucun créneau disponible.</p>'}${link('richiesta','Essayer côté client','primary')}${link('service','Retour aux visites','line')}</section>`)
}
function addSlot(v){
 const s=v.date+'|'+v.slot
 if(v.date<=today()||!shifts[v.slot])return showErr('Choisissez une date à venir.')
 if(data.slots.includes(s))return showErr('Ce créneau existe déjà.')
 data.slots.push(s);data.slots.sort();persist();render(false);toast('Créneau ajouté au calendrier de la démo.')
}
function planFields(j){
 let wanted=j.date?j.date+'|'+j.slot:j.proposal
 const list=data.slots.filter(s=>available(s,j.id)||j.stage===1&&s===wanted)
 const options=Object.fromEntries(list.map(s=>[s,slotName(s)]))
 return `<div class="cluster">${j.proposal?`<div class="safe">${icon('cal')}<span>Proposition : <b>${slotName(j.proposal)}</b>${!list.includes(j.proposal)?' · plus disponible':''}</span></div>`:''}${list.length?select('choice','Rendez-vous à confirmer',{'':'Choisir un créneau',...options},list.includes(wanted)?wanted:''):'<p>Ajoutez d’abord une disponibilité.</p>'}<a href="#calendario" class="link">Gérer les disponibilités</a></div>`
}


;

'use strict'
function twoWays(){
 return `<div class="appGrid journeys">
 <article class="sheet stack"><div class="between"><span class="glyph mint">${icon('house',27)}</span><b>M Service</b></div>
 <h2>Je gère des biens immobiliers</h2><p>Suivez l’entretien et les pannes chez vous. En entreprise, organisez votre équipe et les interventions chez vos clients.</p>
 ${splitList(['Ouvrez un ticket avec une photo et suivez la réparation.','Retrouvez les dates des travaux et le nom des intervenants.','Conservez les rapports, les manuels et les garanties.'])}
 ${link('immobile','Voir M Service','','house')}</article>
 <article class="sheet stack"><div class="between"><span class="glyph blue">${icon('doc',27)}</span><b>M Center</b></div>
 <h2>Je gère une entreprise</h2><p>Gérez vos clients, préparez devis et factures et suivez vos encaissements et dépenses. Vous pouvez commencer sans M Service.</p>
 <div class="subapp"><h3>${icon('wallet',20)} M Spese · sur mobile</h3><p>Photographiez le ticket de caisse ou importez un PDF. Retrouvez-le dans M Center parmi les dépenses à vérifier.</p></div>
 ${link('impresa','Voir M Center','','doc')}</article>
 </div>`
}
function demoSection(){return `<section class="mist space"><div class="wrap stack"><span class="eyebrow">Applications pour l’immobilier et les entreprises</span>${twoWays()}<a class="link" href="#insieme">Vous travaillez en équipe ? Découvrez comment combiner les deux applications</a></div></section>`}
function apps(){return `<section class="mist space"><div class="wrap stack introtext"><span class="eyebrow">Les applications Mainetti</span><h1>Que souhaitez-vous gérer ?</h1><div class="mc-doc"><div><strong>Comment fonctionnent M Service et M Center</strong><p>Qui fait quoi, du signalement du client à la facture. Un exemple en trois pages.</p></div><a class="btn" href="docs/fr/M-Service-e-M-Center-Come-funzionano.pdf" target="_blank" rel="noopener">Ouvrir le guide PDF <span aria-hidden="true">↗</span></a></div>${twoWays()}</div></section>
 <section class="dark pad"><div class="wrap split"><div class="stack"><span class="label">M Service + M Center</span><h2>Vous coordonnez aussi les intervenants ?</h2><p class="lead">Planifiez les visites, attribuez les interventions aux techniciens et transmettez les heures au secrétariat pour la facturation.</p>${link('insieme','Voir les deux applications ensemble','primary')}</div><a href="#insieme" aria-label="Ouvrir la présentation des deux applications"><img src="gallery/fr/ms-panoramica.jpg" alt="M Service Professionale avec des missions fictives" style="width:100%;border-radius:14px"></a></div></section>`}
const galleryData={
 service:{name:'M Service',intro:'Du signalement à la visite du technicien.',note:'Voici la vue Professionale d’une entreprise de maintenance. Si vous gérez votre logement, la formule Base reste gratuite et vous pouvez ajouter les modules dont vous avez besoin.',items:[
 ['gallery/fr/ms-panoramica','Vue d’ensemble','Repérez d’un coup d’œil les interventions urgentes et celles déjà planifiées.'],
 ['gallery/fr/ms-elenco','Agenda','Vérifiez l’heure, l’adresse et le technicien affecté à chaque visite.'],
 ['gallery/fr/ms-ticket','Ticket','Ouvrez le signalement pour consulter les photos, déplacer le rendez-vous ou affecter un technicien.']]},
 center:{name:'M Center',intro:'Du répertoire clients à la facture.',note:'Gérez devis, factures et dépenses même sans M Service. Avec M Spese, importez un justificatif depuis votre téléphone.',items:[
 ['gallery/fr/mc-riepilogo','Récapitulatif','Voyez combien il vous reste à encaisser et quelles factures sont échues.'],
 ['gallery/fr/mc-clienti','Clients','Recherchez une entreprise ou une personne et retrouvez ses coordonnées.'],
 ['gallery/fr/mc-fattura','Facture','Vérifiez les heures, le tarif et le total avant d’enregistrer la facture.']]},
 both:{name:'M Service + M Center',intro:'Une intervention, de la visite à la facture.',note:'Studio Tiglio demande un contrôle de la climatisation. Suivez l’intervention dans les deux applications sans saisir deux fois les mêmes données.',items:[
 ['gallery/fr/ms-elenco','1. Planifier la visite','Dans M Service, le technicien voit le rendez-vous du lundi à 8:30.'],
 ['gallery/fr/ms-ticket','2. Gérer le ticket','À la fin des travaux, le technicien clôt le ticket avec le rapport d’intervention à facturer.'],
 ['gallery/fr/mc-fattura','3. Vérifier la facture','Dans M Center, vous vérifiez le brouillon et décidez quand émettre la facture.']]}
}
galleryData.paper={name:'M Center',items:[
 ['docs/fr/mc-lettera','Lettre d’accompagnement','La lettre récapitule l’intervention, le montant à payer et l’échéance.'],
 ['docs/fr/mc-stampa','Facture imprimée','FAT041 · Contrôle de la climatisation · CHF 205.39, TVA comprise.']
]};
function printExample(){
 const thumbs=galleryData.paper.items.map(([file,label],i)=>'<button class="pv-sheet" type="button" aria-haspopup="dialog" aria-label="Agrandir : '+label+'" data-gallery="paper" data-index="'+i+'"><img alt="" width="1241" height="1754" src="'+file+'.jpg"><span>'+(i===0?'Lettre':'Facture')+' <span aria-hidden="true">↗</span></span></button>').join('');
 return '<section class="pv-paper" aria-labelledby="pv-paper-h"><div><div class="pv-tag">Spécimen · 2 pages A4</div><h2 id="pv-paper-h">Ce que reçoit le client</h2><p>Consultez la lettre d’accompagnement et la facture du contrôle de la climatisation de Studio Tiglio.</p><a class="btn" href="docs/fr/mc-facsimile.pdf" target="_blank" rel="noopener" aria-label="Ouvrir le spécimen PDF dans un nouvel onglet">Ouvrir le spécimen PDF <span aria-hidden="true">↗</span></a><p class="small">Données fictives, sans bulletin de versement.</p></div><div class="pv-pages">'+thumbs+'</div></section>';
}
function showcase(kind){
 const g=galleryData[kind],ms=kind==='service',both=kind==='both';
 const url=ms?'https://mservice.mainettisolution.ch/?lang=fr':'https://mservice.mainettisolution.ch/identity/mcenter/register?lang=fr';
 const pricing=ms?'Base gratuite pour les particuliers. Professionale pour les entreprises : CHF 29 par mois ou 290 par an.':both?'Formule complète : CHF 49 par mois ou 490 par an.':'M Center : CHF 29 par mois ou 290 par an. Avec M Service Professionale : CHF 49 par mois ou 490 par an.';
 const guide=ms?'Dans M Service, choisissez « Français » si nécessaire, puis inscrivez-vous comme particulier ou entreprise.':both?'Sélectionnez « M Center + M Service » dans le formulaire.':'Choisissez votre formule et confirmez votre adresse e-mail.';
 return '<section class="wrap preview-page '+kind+'"><a class="back" href="#app">Applications</a><header class="pv-head"><div><h1>'+g.name+'</h1><h2>'+g.intro+'</h2></div><p>'+g.note+'</p></header><div class="pv-caption">Aperçus traduits avec des données fictives. Sélectionnez une image pour l’agrandir.</div><div class="pv-grid">'+g.items.map(([file,heading,desc],i)=>'<button type="button" class="pv-card" data-gallery="'+kind+'" data-index="'+i+'" aria-haspopup="dialog" aria-label="Agrandir : '+heading+'"><span class="pv-img"><img src="'+file+'.jpg" alt="'+heading+' sur '+g.name+'"><span aria-hidden="true">↗</span></span><strong>'+heading+'</strong><span class="pv-desc">'+desc+'</span></button>').join('')+'</div>'+(kind==='center'?printExample():'')+'<div class="pv-cta"><div><h2>15 jours sans carte</h2><p>'+pricing+'</p><p class="small">Entreprises : 5 places incluses. Dès la sixième, CHF 5 par mois ou CHF 50 par an et par place.</p></div><div><a class="btn" href="'+url+'">Essai gratuit de 15 jours</a><p class="small">'+guide+'</p><a class="link" href="'+(ms?url:'https://gestionale.mainettisolution.ch/')+'">Déjà un compte ? Se connecter</a></div></div><div class="pv-switch"><a href="docs/fr/M-Service-e-M-Center-Come-funzionano.pdf" target="_blank" rel="noopener">Les deux applications en pratique (PDF)</a>'+(both?'<a href="#immobile">M Service</a><a href="#impresa">M Center</a>':'<a href="#insieme">Découvrir les deux applications ensemble</a><a href="#'+(ms?'impresa':'immobile')+'">Voir '+(ms?'M Center':'M Service')+'</a>')+'</div></section>'
}
function ownerApp(){return showcase('service')}
function companyApp(){return showcase('center')}
function teamApp(){return showcase('both')}
function openGallery(kind,i){
 const g=galleryData[kind];if(!g?.items||!g.items[i])return
 const [file,heading,desc]=g.items[i];
 const dlg=document.getElementById('panel');
 dlg.classList.add('pv-dialog');
 dlg.innerHTML='<div class="hd"><h2 id="panel-title">'+heading+'</h2><button type="button" class="close" aria-label="Fermer" data-dismiss-pv>'+icon('x')+'</button></div><div class="pv-window"><img src="'+file+'.jpg" alt="'+heading+' sur '+g.name+'"></div><div class="pv-controls"><button type="button" aria-label="Précédente" data-prev-pv>‹</button><button type="button" data-zoom-pv aria-pressed="false">Agrandir</button><span>'+(i+1)+' / '+g.items.length+'</span><button type="button" aria-label="Suivante" data-next-pv>›</button></div><p class="small">'+desc+'</p>';
 if(kind!=='paper'){const a=document.createElement("a");a.textContent="Voir l’original en italien ↗";a.className="link small";a.target="_blank";a.rel="noopener";a.href=file.split('/').pop()+".jpg";dlg.append(a)}
 const move=delta=>{openGallery(kind,(i+delta+g.items.length)%g.items.length);dlg.querySelector(delta===1?'[data-next-pv]':'[data-prev-pv]').focus()};
 dlg.querySelector('[data-dismiss-pv]').onclick=()=>dlg.close();
 dlg.querySelector('[data-prev-pv]').onclick=()=>move(-1);dlg.querySelector('[data-next-pv]').onclick=()=>move(1);
 const zoom=dlg.querySelector('[data-zoom-pv]'),frame=dlg.querySelector('.pv-window');
 zoom.onclick=()=>{const big=frame.classList.toggle('expanded');zoom.textContent=big?'Réduire':'Agrandir';zoom.setAttribute('aria-pressed',String(big));frame.scrollLeft=frame.scrollTop=0};
 frame.querySelector('img').onclick=()=>zoom.click();
 dlg.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();move(e.key==='ArrowRight'?1:-1)}};
 if(!dlg.open){dlg.addEventListener('close',()=>{dlg.classList.remove('pv-dialog');dlg.onkeydown=null},{once:true});dlg.showModal()}
 dlg.scrollTop=0;
}
document.addEventListener('click',ev=>{const b=ev.target.closest('button[data-gallery]');if(b)openGallery(b.dataset.gallery,Number(b.dataset.index))});
const localDocs=new Map()
function uploadLocal(mode,label){return `<div><label class="upload">${icon('plus')}${label}<input type="file" data-file="${mode}" accept="${mode==='house'?'image/jpeg,image/webp,image/png,':''}application/pdf"></label><small>12 Mo max. Uniquement dans cet onglet jusqu’au rechargement.</small></div>`}
function fileBtn(k){const item=localDocs.get(k);return item?`<div class="between"><a class="link filename" rel="noopener" target="_blank" href="${item.url}">${icon('doc')}${e(item.name)}</a>${item.type==='house'?act('delDoc:'+k,'Supprimer'):''}</div>`:''}
function shelf(){return [...localDocs].filter(([,x])=>x.type==='house').map(([k])=>fileBtn(k)).join('')}
function dropDoc(k){if(localDocs.has(k)){URL.revokeObjectURL(localDocs.get(k).url);localDocs.delete(k)}}
let selectedPDF='',serial=0
document.addEventListener('change',ev=>{
 const x=ev.target
 if(x.name==='tech'&&page==='insieme'){cur().technician=x.value;persist();$('#techLabel').textContent=x.value||'À attribuer';toast('Affectation mise à jour dans la démo.');return}
 if(!x.dataset.file)return
 const f=x.files[0];if(!f)return
 if(f.size>12*1024*1024||!['application/pdf','image/jpeg','image/png','image/webp'].includes(f.type)||(x.dataset.file==='expense'&&f.type!=='application/pdf')){x.value='';toast('Vérifiez le format et la limite de 12 Mo.');return}
 const k=Date.now()+'-'+(++serial)
 localDocs.set(k,{url:URL.createObjectURL(f),name:f.name,type:x.dataset.file})
 if(x.dataset.file==='house')$('#shelf').innerHTML=shelf()
 else {dropDoc(selectedPDF);selectedPDF=k;$('#pdfExpense').innerHTML=fileBtn(k)+act('delReceipt','Retirer le PDF')}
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
 return `<section class="page"><div class="wrap narrow"><div class="intro"><div class="between"><a class="back" href="#${v?'vision':'home'}">${v?agency.vision:agency.home}</a>${link('contatti','Tous les contacts','compact line')}</div><h1>${v?'Demander une inspection':'Demander une intervention'}</h1></div>
 <form class="sheet stack" id="contactForm" autocomplete="on"><p>Décrivez les travaux et indiquez la localité. Écrivez-nous ensuite par e-mail ou sur WhatsApp. Nous vous confirmerons la date et les coûts.</p>
 <div class="formgrid">${select('kind','Service',types,key,'full')}<div class="full" id="visPack" ${v?'':'hidden'}>${select('pack','Formule Vision',{'':'À évaluer',...opt(packs.map(p=>p[0]))},pack||'')}</div>${field('customer','Prénom et nom','','autocomplete="name" maxlength="90" required')}${field('town','Localité','','placeholder="Ex. Bellinzona" maxlength="80" required')}${ta('description','Comment pouvons-nous vous aider ?',arg==='rapporto'?'J’ai déjà un rapport Mainetti Vision. Je souhaite un devis pour ':'')}${field('when','Disponibilités (facultatif)','','placeholder="Ex. mercredi matin" maxlength="100"','full')}</div>
 ${callout('Le formulaire prépare uniquement le message. Pour ajouter une photo, joignez-la dans WhatsApp ou dans votre messagerie avant d’appuyer sur « Envoyer ». Ne montez pas sur le toit et n’ouvrez pas de tableau électrique pour prendre la photo.')}
 <p class="small" id="sendTo">E-mail : ${v?mailboxes.vision:mailboxes.home}</p>${err}${submit('Préparer le message')}
 <small>Cette page ne transmet aucune information. Pour finaliser votre demande, envoyez le message dans l’application de votre choix. Aucune réservation automatique.</small></form></div></section>`
}
function prepareReal(v){
 if(!v.customer||!v.town||v.description.length<5)return showErr('Indiquez votre nom, la localité et une description.')
 let target=v.kind==='vision'?'vision':'home',email=mailboxes[target],title=types[v.kind]+(target==='vision'&&v.pack?' · '+v.pack:'')
 let body=`Bonjour ${agency[target]},\n\nje souhaite demander une intervention à ${v.town}.\nService : ${title}\n${v.description}${v.when?'\nDisponibilités : '+v.when:''}\n\nPourriez-vous m’indiquer vos disponibilités et vos tarifs ?\nMerci,\n${v.customer}`
 modal('Vérifier le message',`<div class="cluster"><b>${agency[target]} · ${email}</b><p style="white-space:pre-line;overflow-wrap:anywhere">${e(body)}</p></div>${callout('Rien n’a encore été envoyé. Ouvrez l’application, joignez vos éventuelles photos et confirmez l’envoi dans l’application.')}<div class="actions"><a class="btn primary" href="mailto:${email}?subject=${encodeURIComponent('Demande : '+title)}&amp;body=${encodeURIComponent(body)}">Ouvrir la messagerie</a><a class="btn line" target="_blank" rel="noopener noreferrer" href="https://wa.me/41786622588?text=${encodeURIComponent(body)}">Ouvrir WhatsApp</a>${act('close','Modifier')}</div><small>Si l’application ne s’ouvre pas, copiez le texte et écrivez à ${email}.</small>`)
}
function contacts(){
 return `<section class="wrap space stack introtext"><div class="eyebrow">Cresciano · Tessin</div><h1>Parlons-en.</h1><p class="lead">Par où commencer ? Choisissez à qui écrire ou envoyez-nous une photo sur WhatsApp.</p><div class="pair">${[false,true].map(v=>`<div class="sheet stack">${brand(v)}<h3>${v?'Inspections aériennes et thermographie':'Dépannage et entretien'}</h3><a class="link filename" href="mailto:${v?mailboxes.vision:mailboxes.home}">${v?mailboxes.vision:mailboxes.home}</a>${link(v?'scrivi/vision':'scrivi/stabile',v?'Demander une inspection':'Signaler une panne',v?'':'primary')}</div>`).join('')}</div><div class="between shade"><div><b>+41 78 662 25 88</b><p class="small">Pour préciser le lieu, joindre des photos et décrire l’intervention.</p></div><a class="btn" href="https://wa.me/41786622588" rel="noopener noreferrer" target="_blank">Ouvrir WhatsApp</a></div><p class="small">Mainetti Solution · Via Cantonale 90 · 6705 Cresciano TI</p></section>`
}
function accessChoice(){
 return pageWrap(`${head('Espace client','',visionHost?'vision':'home',visionHost?agency.vision:agency.home).replace(/<span class="tag sky">.*?<\/span>/,'')}<section class="sheet stack"><h2>Vous avez déjà accès ?</h2><p>Utilisez le lien de votre invitation ou ouvrez le service activé. Certains accès nécessitent une autorisation.</p><div class="actions"><a class="btn" href="https://mservice.mainettisolution.ch/">M Service</a><a class="btn line" href="https://gestionale.mainettisolution.ch/">M Center</a></div><div class="rule cluster"><h3>Vous n’avez pas de compte ?</h3><p>Pas besoin de vous inscrire pour demander une intervention.</p>${link('scrivi/'+(visionHost?'vision':'stabile'),'Nous contacter','primary')}</div></section><div class="pad"><p>Vous voulez simplement voir comment ça marche ?</p><a class="link" href="#app">Voir les captures d’écran des applications</a></div>`)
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
 const v=k.value==='vision';$('#visPack').hidden=!v;$('#sendTo').textContent='E-mail : '+(v?mailboxes.vision:mailboxes.home)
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
const money=n=>'CHF '+(+n).toFixed(2), day=s=>s?s.split('-').reverse().join('.'): 'À convenir';
const today=()=>{const now=new Date();return new Date(now-now.getTimezoneOffset()*60000).toISOString().slice(0,10)}
const link=(url,text,style='',ic='')=>`<a href="#${url}" class="btn ${style}">${ic?icon(ic):''}${text}</a>`;
const act=(action,text,style='textbtn',ic='')=>`<button type="button" data-act="${action}" class="${style}">${ic?icon(ic):''}${text}</button>`;
const splitList=arr=>`<ul class="feat">${arr.map(t=>`<li>${icon('tick',18)}<span>${t}</span></li>`).join('')}</ul>`;
const callout=t=>`<div class="safe">${icon('info')}<div>${t}</div></div>`;
const brand=(v=false)=>`<a href="#${v?'vision':'home'}" class="brand ${v?'mv':''}"><img src="${v?'vision':'solution'}.webp" alt=""><div>MAINETTI<span>${v?'VISION':'SOLUTION'}</span></div></a>`;
let page='',arg='',sub='',tabApp='service',timer;
const panel=$('#panel');
function modal(title,html){panel.innerHTML=`<div class="hd"><h2 id="panel-title">${title}</h2><button class="close" data-act="close" aria-label="Fermer">${icon('x')}</button></div><article class="stack">${html}</article>`;panel.showModal();panel.scrollTop=0}
function toast(text){const t=$('#toast');t.textContent=text;t.hidden=false;clearTimeout(timer);timer=setTimeout(()=>t.hidden=true,4000)}
function header(v){
 const links=[['home','Interventions'],['vision','Mainetti Vision'],['app','Applications'],['contatti','Contact']]
 return `${brand(v)}<nav class="menu" id="nav" aria-label="Menu principal">${links.map(([u,t])=>`<a href="#${u}" aria-current="${page===u}">${t}</a>`).join('')}</nav><div class="util">${MainettiLanguage.pick()}<a href="#accesso" class="btn">${icon('person',18)}Espace client</a><button type="button" class="hamb" aria-label="Menu" aria-expanded="false" aria-controls="nav" data-act="menu">${icon('menu',25)}</button></div>`
}
function footer(v){return `<div class="wrap"><div class="grid"><div class="logos">${brand(v)}<p class="small">Cresciano · Canton du Tessin</p></div><div class="cluster"><b>Services</b><a href="#home/servizi">Entretien et dépannage</a><a href="#vision">Inspections par drone</a><a href="#app">Applications</a><a href="#contatti">Contact</a></div><div class="cluster"><b>Espace client et applications</b><a href="#accesso">Espace client</a><a href="#immobile">M Service · Immeubles et entreprises</a><a href="#impresa">M Center · Entreprises</a><a href="#insieme">Les deux applications ensemble</a></div></div><div class="between rule"><p class="small">Mainetti Solution · Mainetti Vision · Cresciano TI</p><div class="actions">${act('about','Informations')}</div></div></div>`}
const questions=rows=>`<div class="faq">${rows.map(([q,t,u,l])=>`<details><summary>${q}</summary><div><p>${t}</p>${u?`<a href="#${u}" class="textbtn">${l}</a>`:''}</div></details>`).join('')}</div>`;
const path=(k,col,t,s,l,url)=>`<a class="path" href="#${url}"><span class="glyph ${col}">${icon(k,27)}</span><h3>${t}</h3><p>${s}</p><span class="under">${l}</span></a>`;
function compare(){return `<figure><div class="camera"><img src="tetto.webp" class="normal" alt="Photo en couleur des panneaux sur le toit"><img src="termica.webp" class="heat" alt="Image thermique de la même toiture"><div class="bar"><span class="handle">${icon('compare',23)}</span></div><span class="tag lt">Photo RVB</span><span class="tag rt">Thermographie</span><input type="range" min="0" max="100" value="53" aria-label="Comparer la photo et l’image thermique" aria-valuetext="53 per cento foto a colori"></div><figcaption class="caption">Faites glisser la ligne pour comparer les deux prises de vue de Mainetti Vision.</figcaption></figure>`}
const demoApps={
 service:['M Service','fix','Interventions et entretien','Du premier signalement au rapport d’intervention. Planifiez les visites et conservez l’historique de chaque immeuble.','Infiltration par le toit','Cresciano · Maison individuelle','À planifier','Planifier une intervention'],
 center:['M Center','doc','Factures et comptabilité','Reprenez les heures et les déplacements du rapport d’intervention. Corrigez le brouillon, contrôlez les coûts et gérez les dépenses.','Prestation technique','1,5 heure + déplacement','Brouillon','Essayer la facturation'],
 spese:['M Spese','wallet','Reçus sur mobile','Photographiez le justificatif en déplacement. Retrouvez-le dans M Center, parmi les dépenses à vérifier.','Consommables','Achat pour la réparation','À vérifier','Tester un reçu']
}
function example(t){
 let [name,ic,, ,a,b,c,d]=demoApps[t]
 return `<div class="sheet stack"><div class="between"><span class="mark">${icon(ic)}${name}</span><span class="tag sky">Exemple</span></div><div class="cluster rule"><span class="tag ${t==='service'?'warn':''}">${c}</span><div><h3>${a}</h3><p class="small">${b}</p></div><div class="between shade"><b>${t==='center'?'Total':t==='spese'?'Montant':'Visite sur place'}</b><strong>${t==='center'?'CHF 205.00':t==='spese'?'CHF 38.50':'Matin'}</strong></div></div>${link(t,d,'compact')}</div>`
}
function home(){return `<section class="hero"><img class="backdrop" src="casa.webp" alt="" fetchpriority="high"><div class="wrap"><div class="heroText"><div class="label">${icon('pin',17)} Cresciano · Canton du Tessin</div><h1>Entretien<br>et réparations<span>.</span></h1><p>Envoyez-nous une photo du problème. Nous vous dirons comment intervenir et quand nous pourrons passer.</p><div class="actions">${link('scrivi/stabile','Signaler une panne','primary','camera')}<a href="#home/servizi" class="textbtn">Nos services</a></div></div></div></section>
<section class="wrap pathways"><h2>De quoi avez-vous besoin ?</h2><div class="grid hubGrid">
 ${path('fix','','J’ai une panne','Petites réparations, infiltrations et entretien de l’immeuble.','Demander une intervention','scrivi')}
 ${path('drone','mint','Je veux faire contrôler mon toit','Inspections par drone et thermographie des toitures et des panneaux photovoltaïques.','Découvrir Mainetti Vision','vision')}
 ${path('house','mint','J’ai un bien immobilier','Tickets, historique et documents de votre maison ou copropriété.','Découvrir M Service','immobile')}
 ${path('doc','blue','J’ai une entreprise','Devis, factures et dépenses. Aussi sur mobile avec M Spese.','Découvrir M Center','impresa')}
</div></section>
<section class="space dark visionBlock"><div class="wrap split">${compare()}<div class="stack"><div class="label">${icon('drone')}Mainetti Vision</div><h2>Avant de monter sur le toit, observons-le d’en haut.</h2><p class="lead">L’eau ne s’infiltre pas toujours là où la tache apparaît. Les images du drone aident à cibler les zones à examiner de près.</p><div class="actions">${link('vision','Déroulement de l’inspection','primary')}${act('report','Voir un rapport')}</div></div></div></section>
<section id="servizi" class="wrap space split faq-set"><div class="stack"><div class="eyebrow">Mainetti Solution</div><h2>Petits ou grands travaux.</h2><p>Pour les particuliers, entreprises et gérances immobilières du Tessin. Avant de fixer une date, nous convenons ensemble des travaux et des coûts.</p>${link('scrivi','Décrire le problème','primary','camera')}</div>
${questions([['Entretien de l’immeuble','Montage, petites réparations et contrôles périodiques. Précisez la pièce et, si possible, joignez une photo de l’élément à réparer.','scrivi/stabile','Demander un entretien'],['Toitures, chéneaux et infiltrations','Contrôle des tuiles, des chéneaux et de la ferblanterie. Si vous avez déjà un rapport Mainetti Vision, indiquez-le pour que nous puissions envisager un rabais sur les travaux.','scrivi/tetto','Signaler une infiltration'],['Pannes électriques','Indiquez quel appareil ne fonctionne plus. Nous évaluons comment localiser la panne et s’il faut faire appel à un installateur autorisé. N’ouvrez aucun tableau électrique ni composant pour prendre une photo.','scrivi/elettrico','Décrire la panne'],['Photovoltaïque','Vous pouvez demander une intervention pour le nettoyage ou l’entretien courant. Si la production baisse, Vision peut évaluer l’intérêt d’une inspection thermique.','vision','Voir les inspections'],['Combien coûte une intervention ?','Cela dépend du lieu et des travaux. Pour les interventions planifiées, nous établissons un devis. Pour les travaux à l’heure, nous convenons à l’avance du tarif et des frais de déplacement.','contatti','Voir nos coordonnées']])}</section>${demoSection()}`}
const packs=[['Base',149,'Pour un premier contrôle',['Toiture ou installation photovoltaïque','Photos originales et compte rendu oral','Sans rapport écrit']],['Pro',279,'Pour planifier les travaux',['Toiture, chéneaux et photovoltaïque','Images des points à vérifier','Rapport succinct en PDF']],['Premium',449,'Pour une documentation détaillée',['Images en couleur et thermiques','Carte des anomalies observées','Rapport détaillé et archive photo']]]
function vision(){return `<section class="vtop visionBlock dark space"><div class="wrap split"><div class="stack"><div class="label">${icon('drone',22)} Mainetti Vision · Tessin</div><h1>Votre toiture vue par drone.</h1><p class="lead">Comparez une photo en couleur et une image thermique du même toit. Les différences aident à repérer les points à examiner sur place.</p><div class="actions">${link('scrivi/vision','Demander une inspection','primary')}${act('report','Exemple de rapport')}</div></div>${compare()}</div></section>
<section class="wrap space stack" id="pacchetti"><div class="between"><h2>Quel contrôle vous faut-il ?</h2>${act('prices','Afficher les tarifs indicatifs','btn line compact')}</div><div class="grid packs">${packs.map(([t,m,s,l],i)=>`<article class="path ${i===1?'mainpack':''}"><div class="between"><h3>${t}</h3><span class="money" hidden>dès CHF ${m}</span></div><p>${s}</p>${splitList(l)}${link('scrivi/'+t,'Demander '+t,i===1?'':'line')}</article>`).join('')}</div><p class="small">Le devis dépend du lieu, de la surface du toit et des conditions de vol.</p></section>
<section class="mist space"><div class="wrap split faq-set"><div class="stack"><h2>Après le vol</h2><p class="lead">Si une réparation s’impose, Mainetti Solution peut s’appuyer sur le rapport sans que vous ayez à tout réexpliquer.</p>${link('scrivi/rapporto','J’ai déjà un rapport','line','doc')}</div>${questions([['Que contrôlez-vous sur les panneaux ?','Nous comparons la répartition des températures et recherchons des écarts localisés entre les modules. Une couleur ne suffit pas à confirmer une panne électrique.'],['Et sur un toit sans panneaux ?','Nous examinons les tuiles, les faîtages, les cheminées et les chéneaux. Les éventuels défauts cachés nécessitent des contrôles supplémentaires.'],['Ma présence est-elle nécessaire ?','Si la zone est accessible et que les conditions le permettent, nous pouvons convenir d’une inspection en votre absence. Si la météo empêche le vol, nous fixons une autre date.'],['Où trouver les photos ?','Nous convenons avec vous du mode de remise. Vous pouvez ouvrir un exemple de rapport sur cette page.','contatti','Nous contacter']])}</div></section>`}
const types={stabile:'Entretien de l’immeuble',tetto:'Infiltration, toiture ou chéneau',elettrico:'Panne électrique',fv:'Entretien photovoltaïque',vision:'Inspection par drone',altro:'Autre demande'};
const times=['Horaire flexible','Matin','Après-midi','Soir'];
const stages=['Demande reçue','Visite planifiée','Rapport prêt','Brouillon prêt'];
const sample={kind:'tetto',description:'De l’eau s’infiltre par le toit. Après la pluie, j’ai remarqué une tache au plafond des combles.',town:'Cresciano',when:'Matin',customer:'Anna Esempio',contact:'anna@example.com',picture:'tetto.webp',pack:'',vision:true};
const KEY='mainetti-demo-202701-fr';
function initial(){return {slots:firstSlots(),n:2,current:'MS-001',jobs:[{...sample,id:'MS-001',stage:0,expenses:[],sample:true}],draft:null}}
let data=initial(),saved=true;
try{let cache=JSON.parse(sessionStorage.getItem(KEY));if(cache?.jobs?.length && cache.current)data=cache}catch{}
data.slots??=firstSlots();
function persist(){try{sessionStorage.setItem(KEY,JSON.stringify(data));saved=true}catch{try{sessionStorage.removeItem(KEY)}catch{}saved=false;toast('Données en mémoire jusqu’au rechargement de la page.')}}
const cur=()=>data.jobs.find(t=>t.id===data.current)||data.jobs[0];
function goto(path){if(location.hash==='#'+path)render();else location.hash=path}
const head=(title,description,back='home',label='Accueil')=>`<div class="intro"><div class="between"><a href="#${back}" class="back">${label}</a><span class="tag sky">${icon('lock',14)}Simulation</span></div><div class="cluster"><h1>${title}</h1>${description?`<p>${description}</p>`:''}</div></div>`;
function field(k,label,v='',attr='',cl=''){return `<label class="field ${cl}">${label}<input name="${k}" value="${e(v)}" ${attr}></label>`}
function select(k,label,opts,v,cl=''){return `<label class="field ${cl}">${label}<select name="${k}" ${k==='pack'?'':'required'}>${Object.entries(opts).map(([i,x])=>`<option value="${e(i)}"${v===i?' selected':''}>${e(x)}</option>`).join('')}</select></label>`}
const opt=x=>Object.fromEntries(x.map(a=>[a,a]))
const ta=(k,t,v,n=5)=>`<label class="field full">${t}<textarea name="${k}" maxlength="650" minlength="${n}" required rows="3">${e(v)}</textarea></label>`
const details=rows=>`<dl>${rows.filter(([,t])=>!!t).map(([k,t,full])=>`<div class="${full?'full':''}"><dt>${k}</dt><dd>${e(t)}</dd></div>`).join('')}</dl>`;
const submit=(t,ic='')=>`<button type="submit" class="btn primary">${ic?icon(ic):''}${t}</button>`;
const err=`<div role="alert" class="alert" id="error" hidden></div>`;
function showErr(msg){let f=$('#error');if(!f){toast(msg);return}f.textContent=msg;f.hidden=false;f.scrollIntoView({block:'center'})}
const newReq=arg=>{let pack=packs.find(([p])=>p===arg)?.[0]||'';return arg==='esempio'?{...sample}:{kind:pack?'vision':arg==='rapporto'?'tetto':types[arg]?arg:'',description:arg==='rapporto'?'J’ai déjà un rapport Mainetti Vision. Je souhaite un devis pour ':'' ,pack,when:times[0],town:'',customer:'',contact:'',picture:''}}
let receiptPic='',filePending=false,reading=0;
function imageBox(pic){return pic?`<img alt="Pièce jointe de la démo" class="previewimg" src="${e(pic)}">${pic==='tetto.webp'?'<small>Photo d’exemple · Mainetti Vision</small>':''}`:''}
function imageField(label,pic){return `<div class="full"><label class="upload">${icon('camera',24)}${label}<input type="file" id="pic" accept="image/jpeg,image/png,image/webp" aria-label="${label}"></label><div class="fileview" id="image">${imageBox(pic)}${pic?act('remove','Retirer la photo'):''}</div><small>JPG, PNG ou WebP jusqu’à 12 Mo. La photo reste sur cet appareil.</small></div>`}
function setPic(src){
 if(page==='richiesta'){data.draft.picture=src;data.draft.ready=false;persist()}else receiptPic=src;
 if($('#image'))$('#image').innerHTML=imageBox(src)+(src?act('remove','Retirer la photo'):'')
}
async function readFile(f){
 if(!f)return;
 if(f.size>12582912||!['image/jpeg','image/png','image/webp'].includes(f.type))return showErr('Choisissez une photo JPG, PNG ou WebP de 12 Mo maximum.');
 $('#error').hidden=true;
 let url=URL.createObjectURL(f),i=++reading;filePending=true
 try{
 const im=new Image();im.src=url;await im.decode();if(i!==reading)return;
 let canvas=document.createElement('canvas'),scale=Math.min(1,960/Math.max(im.width,im.height));
 canvas.width=Math.max(1,Math.round(im.width*scale));canvas.height=Math.max(1,Math.round(im.height*scale));
 const ctx=canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(im,0,0,canvas.width,canvas.height);
 setPic(canvas.toDataURL('image/jpeg',.77))
 }catch{if(i===reading)showErr('Impossible d’ouvrir cette photo. Essayez une autre image.')}finally{URL.revokeObjectURL(url);if(i===reading)filePending=false}
}
const pageWrap=(body,w='narrow')=>`<section class="page"><div class="wrap ${w}">${body}</div></section>`;
function request(){
 if(!data.draft||data.draft.origin!==arg)data.draft={...newReq(arg),origin:arg}
 let d=data.draft, review=sub==='riepilogo'&&d.ready;
 let body=head(review?'Vérifier la demande':d.kind==='vision'?'Demander une inspection':'Signaler une panne','',review?'richiesta/'+arg:d.kind==='vision'?'vision':'home',review?'Modifier':d.kind==='vision'?'Mainetti Vision':'Mainetti Solution')
 let note=callout('Faites un essai avec des données fictives. Aucun message ne sera envoyé et aucune visite ne sera réservée.')
 body+=`<div class="sheet stack"><div class="between"><b>${review?'Récapitulatif':'Votre intervention'}</b><small>Étape ${review?2:1} sur 2</small></div><div class="stepper"><i class="done"></i><i class="${review?'done':''}"></i></div>`
 if(review)body+=`${infoJob(d)}${note}<div class="actions">${act('create','Confirmer la demande fictive','btn primary','tick')}${link('richiesta/'+arg,'Modifier','line')}</div>`
 else body+=`<form class="stack" id="job" autocomplete="off">${note}<div class="between"><b>Par où commencer ?</b>${act('example','Utiliser un exemple')}</div><div class="formgrid">
 ${select('kind','Type de demande',{'':'Choisir un service',...types},d.kind,'full')}<div id="pack" class="full" ${d.kind==='vision'?'':'hidden'}>${select('pack','Formule Vision',{'':'À évaluer',...opt(packs.map(p=>p[0]))},d.pack)}</div>
 ${ta('description','Qu’avez-vous remarqué ?',d.description)}
 ${imageField('Ajouter une photo (facultatif)',d.picture)}
 ${field('town','Localité',d.town,'placeholder="Ex. Cresciano" required maxlength="70"')}
 <div class='field'>Contact et horaire<small>Nous vous confirmerons le rendez-vous après examen de votre demande.</small></div>
 ${field('customer','Nom',d.customer,'placeholder="Nom fictif" required maxlength="80"')}
 ${field('contact','E-mail ou téléphone',d.contact,'placeholder="nome@example.com" maxlength="120" required')}
 ${pickDate(d)}
 </div>${err}<div class="actions">${submit('Vérifier la demande')}${act('blank','Effacer les champs')}</div></form>`
 return pageWrap(body+'</div>')
}
function infoJob(j,contact=true,pic=true){return `<div class="cluster">${details([['Service',types[j.kind]+(j.pack?' · '+j.pack:'')],['Localité',j.town],['Problème signalé',j.description,1],['Disponibilité',j.when],['Demandeur',j.customer],['Coordonnées',contact?j.contact:'']])}${pic?imageBox(j.picture):''}</div>`}
function created(j){return pageWrap(`${head('Demande fictive enregistrée','', 'home','Page d’accueil')}<div class="sheet stack"><div class="safe good">${icon('tick')}<b>${j.id} · ${e(j.town)} · ${stages[j.stage]}</b></div><p>La demande est visible dans la démo. Elle n’a pas été transmise à un technicien.</p><div class="actions">${link('clienti/'+j.id,'Suivre le dossier','primary','person')}${link('service/'+j.id,'Ouvrir dans M Service','line','fix')}</div>${infoJob(j)}</div>`)}
const stageClient=j=>['En attente de confirmation','Visite planifiée','Intervention terminée'][Math.min(2,j.stage)];
const visit=j=>j.date?day(j.date)+' · '+(shifts[j.slot]||j.slot):'';
function client(j){
 const steps=['Demande reçue','Visite planifiée','Intervention terminée'],s=Math.min(j.stage,2)
 return pageWrap(`${head('Espace client','Seuls le dossier sélectionné et les documents partagés sont visibles ici.')}
 <div class="stack"><div class="sheet stack"><div class="between"><span class="caps">${j.id}${j.sample?' · Exemple':''}</span><span class="tag ${s===2?'ok':'warn'}">${stageClient(j)}</span></div><h2>${types[j.kind]} · ${e(j.town)}</h2>
 <ol class="progress">${steps.map((t,i)=>`<li class="${s>i?'past':s===i?'now':''}">${t}${i===1&&visit(j)?'<p class="small">'+e(visit(j))+'</p>':''}</li>`).join('')}</ol>
 ${s===0&&j.proposal?'<div class="safe">Proposition : '+slotName(j.proposal)+'</div>':''}${s===0?'<p>La visite n’est pas encore confirmée.</p>':s===1?`<div class="safe">${icon('cal')} ${j.vision?'Visite sur place avec Mainetti Vision':'Visite de Mainetti Solution'} · ${e(visit(j))}</div>`:''}
 <div class="cluster rule"><h3>Documents partagés</h3>${j.sharedReport||j.sharedWork?`<div class="actions">${j.sharedReport?act('reportJob','Rapport Vision','btn line compact','doc'):''}${j.sharedWork?act('work','Rapport d’intervention','btn line compact','doc'):''}</div>`:'<p>Aucun document partagé pour l’instant.</p>'}</div>
 <details><summary>Revoir le signalement</summary><br>${infoJob(j)}</details></div>
 <aside class="shade stack" style="border:1px dashed #94a9b8"><span class="caps">Commandes de simulation</span><p class="small">Passez de l’autre côté de la demande. Ces commandes ne font pas partie de l’espace client.</p><div class="actions">${link('service/'+j.id,'Passer à M Service','compact','fix')}${link('richiesta','Nouvelle demande','line compact','plus')}</div>${data.jobs.length>1?chooser(j):''}</aside></div>`)
}
function chooser(j){return select('switch','Dossier fictif',Object.fromEntries(data.jobs.map(t=>[t.id,t.id+' · '+t.town+' · '+t.customer])),j.id)}
function office(j){
 return pageWrap(`${head(demoApps[page][0],demoApps[page][2],'app','Applications').replace(/<\/div>$/,`<nav class="officeNav" aria-label="Changer d’application">${Object.entries(demoApps).filter(([k])=>k!=='spese').map(([t,[name,ic]])=>`<a href="#${t}/${j.id}" class="${page===t||page==='spese'&&t==='center'?'on':''}">${icon(ic,18)}${name}</a>`).join('')}<a href="#insieme">Équipe</a></nav></div>`)}
 <div class="columns"><div class="stack"><div class="sheet cluster"><div class="between"><span class="caps">${j.id} · ${j.sample?'Cas pratique':'Essai'}</span><span class="tag ${j.stage>=2?'ok':'sky'}">${stages[j.stage]}</span></div><h2>${types[j.kind]}${j.pack?' · '+e(j.pack):''}</h2><p>${e(j.customer)} · ${e(j.town)}</p>${j.technician&&page==='service'?'<b>Technicien : '+e(j.technician)+'</b>':''}
 ${data.jobs.length>1?chooser(j):''}</div>${page==='service'?service(j):page==='center'?center(j):spese(j)}</div>
 <aside class="side stack">${page==='service'?link('calendario','Gérer les disponibilités','line','cal'):''}<div class="sheet stack"><h3>Même dossier</h3><ol class="progress">${stages.map((t,i)=>`<li class="${j.stage===i?'now':j.stage>i?'past':''}">${t}</li>`).join('')}</ol><a class="btn line" href="#clienti/${j.id}">${icon('person')}Vue client</a><small>Le client ne voit ni les brouillons ni les dépenses.</small></div>
 <div class="sheet"><div class="between"><h3>Dossiers</h3>${link('richiesta','Nouveau dossier','line compact','plus')}</div>${data.jobs.map(t=>`<a class="ticket ${j===t?'on':''}" href="#${page}/${t.id}"><small>${t.id} · ${stages[t.stage]}</small><strong>${e(t.town)} · ${e(t.customer)}</strong></a>`).join('')}</div>
 ${callout('Données fictives dans cet onglet du navigateur. Aucun accès aux logiciels de gestion réels.')}</aside></div>`,'')
}
function service(j){
 const isV=j.kind==='vision'
 const form=`<form id="visit" class="sheet stack"><h3>${j.stage?'Modifier le rendez-vous':'Planifier la visite'}</h3><p>${e(j.description)}</p><p class="small">Préférence : ${e(j.when)} · ${e(j.contact)}</p>${imageBox(j.picture)}
 ${planFields(j)}
 <label class="check"><input type="checkbox" name="vision" ${j.vision||isV?'checked':''} ${isV?'disabled':''}>Inclure l’inspection par Mainetti Vision</label>${err}
 <div class="actions">${data.slots.some(s=>available(s,j.id))?submit(j.stage?'Enregistrer le rendez-vous':'Confirmer la visite fictive','cal'):''}${j.stage?act('cancelEdit','Annuler'):''}</div></form>`
 if(!j.stage||sub==='modifica'&&j.stage===1)return form
 return `<div class="sheet cluster"><div class="between"><span class="mark">${icon('cal')} ${e(visit(j))}</span>${j.stage===1?link('service/'+j.id+'/modifica','Modifier','compact line'):''}</div>
 <p>${e(j.description)}</p><details><summary>Voir le signalement et la photo</summary><br>${infoJob(j)}</details>
 ${j.vision?`<div class="rule cluster"><h3>Inspection Vision</h3><p class="small">Utilisez le rapport d’exemple pour tester le partage. La photo ne fait l’objet d’aucune analyse automatique.</p><div class="actions">${act('reportJob','Ouvrir l’exemple','btn line compact','doc')}${act('shareReport',j.sharedReport?'Retirer le rapport':'Partager avec le client','btn compact')}</div><span class="tag ${j.sharedReport?'ok':''}">${j.sharedReport?'Partagé dans la démo':'Usage interne'}</span></div>`:''}</div>
 ${j.stage===1?`<form id="finish" class="sheet stack"><h2>Rapport d’intervention</h2>${ta('work','Travaux effectués','')}<div>${act('workSample','Remplir avec un exemple')}</div><div class="formgrid">${field('hours','Heures de travail','1.5','type="number" step=".25" min=".25" max="240" required')}${field('trips','Déplacements','1','type="number" min="0" max="20" step="1" required')}</div><label class="check"><input type="checkbox" name="share">Montrer le rapport d’intervention au client dans la démo</label><p class="small">Le rapport d’intervention est transmis au bureau. Aucune facture n’est émise.</p>${err}${submit('Terminer et préparer le rapport')}</form>`:`<div class="sheet stack"><h3>Intervention terminée</h3>${details([['Prestation',j.work,1],['Heures',j.hours],['Déplacements',String(j.trips)]])}<div class="actions">${act('work','Ouvrir le rapport d’intervention','btn line compact','doc')}${act('shareWork',j.sharedWork?'Retirer le rapport d’intervention':'Partager avec le client','textbtn')}</div>${link('center/'+j.id,j.invoice?'Revoir le brouillon dans M Center':'Préparer la facture dans M Center','primary','doc')}</div>`}
 ${link('spese/'+j.id,'Ajouter une dépense','line','wallet')}`
}
const baseLines=j=>[{label:'Prestation technique',qty:j.hours,price:120},{label:'Déplacement',qty:j.trips,price:25}]
const calc=lines=>lines.reduce((tot,l)=>tot+Math.round(l.qty*l.price*100),0)/100;
const lineEditor=(l,i)=>`<div class="pos rule">${field('label'+i,'Prestation',l.label,'maxlength="60" required')}${field('qty'+i,i?'Quantité':'Heures',l.qty,`type="number" required min="0" step="${i?1:.25}" max="999"`)}${field('price'+i,'CHF / unité',l.price,'type="number" min="0" required step=".01" max="99999"')}<strong id="line${i}">${money(l.qty*l.price)}</strong></div>`
function center(j){
 const lines=j.invoice||baseLines(j)
 let receiptList=`<section class="sheet stack" id="receipts"><h3>Dépenses internes (${j.expenses.length})</h3><p class="small">Les frais saisis dans M Spese ne sont pas facturés au client.</p>${j.expenses.map((x,i)=>`<div class="cluster rule"><div class="between"><b>${e(x.what)}</b><b>${money(x.cost)}</b></div><small>${day(x.date)} · ${x.ok?'Vérifiée':'À vérifier'}</small>${imageBox(x.picture)}${x.pdf?fileBtn(x.pdf)||'<small>PDF non conservé après rechargement.</small>':''}${act('verify:'+i,x.ok?'Remettre à vérifier':'Marquer comme vérifiée','btn line compact')}</div>`).join('')}${j.expenses.length?`<div class="between sum"><b>Total des dépenses</b><b>${money(j.expenses.reduce((acc,l)=>acc+l.cost,0))}</b></div>`:''}${link('spese/'+j.id,'Ouvrir M Spese','line compact','wallet')}</section>`
 return (j.stage<2?`<section class="sheet stack"><h3>Le rapport d’intervention n’est pas encore prêt.</h3><p>Pour le dossier ${j.id} terminez d’abord la visite dans M Service. Pour partir de travaux déjà terminés, choisissez un autre exemple.</p>${link('service/'+j.id,'Continuer dans M Service','','fix')}${act('closedJob','Charger une intervention terminée')}${link('fattura/esempio','Voir la lettre et la facture','line','doc')}</section>`:`<form id="invoice" class="sheet stack"><div class="between"><h2>Brouillon de facture</h2><span class="tag warn">Sans valeur fiscale</span></div><p>${e(j.work)}</p><p class="small">Heures et déplacements du rapport d’intervention ${j.id}. Montants indicatifs, hors calcul de la TVA.</p>
 ${lines.map(lineEditor).join('')}<div class="between sum"><b>Total du brouillon</b><b id="total">${money(calc(lines))}</b></div>${err}<div class="actions">${submit('Enregistrer le brouillon')}${act('rates','Reprendre les données du rapport')}</div>
 ${j.invoice?`<div class="cluster" id="savedInvoice"><div class="safe good">${icon('tick')}Brouillon enregistré dans la démo · ${money(calc(j.invoice))}</div>${link('fattura/'+j.id,'Ouvrir la lettre et la facture','line','doc')}</div>`:''}</form>`)+receiptList
}
function spese(j){
 return `<form class="sheet stack" id="expense"><span class="eyebrow">M Center · Sur mobile</span><h2>Ajouter une dépense</h2><p>Saisir les frais pour le dossier ${j.id}. Le bureau pourra vérifier la dépense dans M Center.</p>${act('expenseSample','Utiliser un exemple')}${imageField('Photo du reçu (facultatif)',receiptPic)}${uploadLocal('expense','Importer un reçu PDF')}<div id="pdfExpense"></div>
 ${field('what','Description','','placeholder="Ex. Consommables" maxlength="100" required')}<div class="formgrid">${field('date','Date',today(),`type="date" required max="${today()}"`)}${field('cost','Total en CHF','','type="number" min=".01" max="99999" step=".01" inputmode="decimal" required')}</div>${err}${submit('Transmettre à M Center pour vérification','wallet')}${link('center/'+j.id+'/spese','Voir les dépenses ('+j.expenses.length+')','line')}</form>`
}


function report(j){
 modal('Rapport d’inspection',`<div class="between">${brand(true)}<span class="tag warn">Spécimen · ${j?j.id:'Vision'}</span></div>
 <p>Cet exemple montre comment lire le rapport. Les clichés de Mainetti Vision ne correspondent pas à la demande saisie.</p>
 ${compare()}<h3>Toiture et installation photovoltaïque</h3><p><b>Photo en couleur.</b> La vue aérienne permet de situer les modules par rapport aux pans du toit et au faîtage.</p><p><b>Thermographie.</b> Les nuances de couleur reflètent le comportement thermique des surfaces. Les zones rouges ne suffisent pas à établir la présence d’une panne ou d’une fuite.</p>
 <div class="shade cluster"><h3>Étape suivante</h3><p>Comparer les modules exposés aux mêmes conditions. En cas d’infiltration, un contrôle ciblé de la toiture est aussi nécessaire.</p></div>
 <div class="actions">${act('print','Imprimer l’exemple','btn line','printer')}${j?act('close','Fermer','btn'):link('scrivi/rapporto','Évaluer la réparation','primary')}</div>`)
}
const forms={contactForm:prepareReal,slots:addSlot,job,visit:plan,finish,expense,invoice};
function values(f){return Object.fromEntries([...new FormData(f)].filter(([k,v])=>typeof v==='string').map(([k,v])=>[k,v.trim()]))}
function job(vals){
 if(!vals.town||!vals.customer||vals.description.length<5)return showErr('Indiquez un nom, une localité et une description d’au moins cinq caractères.')
 if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(vals.contact)&&!(/^\+?[\d\s().-]+$/.test(vals.contact)&&vals.contact.replace(/\D/g,'').length>=7))return showErr('Utilisez une adresse fictive comme anna@example.com ou un numéro de téléphone valide.')
 if(vals.kind!=='vision')vals.pack=''
 if(vals.proposal&&!available(vals.proposal))return showErr('Ce créneau n’est plus disponible. Sélectionnez une autre date.');vals.when=slotName(vals.proposal)
 Object.assign(data.draft,vals,{ready:true,vision:vals.kind==='vision'||vals.kind==='tetto',sample:false})
 persist();goto('richiesta/'+arg+'/riepilogo')
}
function addJob(fields){
 let j={...fields,expenses:[],id:'MS-'+String(data.n++).padStart(3,'0'),stage:fields.stage||0};data.jobs.unshift(j);data.current=j.id;persist();return j
}
function plan(vals){
 let j=cur();if(j.stage>1||!available(vals.choice,j.id))return showErr('Sélectionnez un créneau libre.');[vals.date,vals.slot]=vals.choice.split('|')
 Object.assign(j,{date:vals.date,slot:vals.slot,vision:!!vals.vision||j.kind==='vision',stage:1});persist();goto('service/'+j.id);toast('Rendez-vous mis à jour dans la démo.')
}
function finish(vals){
 let j=cur();if(j.stage!==1)return;if(vals.work.length<5)return showErr('Décrivez brièvement les travaux effectués.')
 Object.assign(j,{work:vals.work,hours:Number(vals.hours),trips:Number(vals.trips),sharedWork:!!vals.share,stage:2});persist();render();toast('Rapport d’intervention disponible dans M Center.')
}
function expense(vals){
 if(!vals.what)return showErr('Saisissez une description.')
 const j=cur();j.expenses.push({what:vals.what,cost:Number(vals.cost),date:vals.date,ok:false,picture:receiptPic,pdf:selectedPDF});receiptPic='';selectedPDF='';persist();goto('center/'+j.id+'/spese');toast('Dépense fictive ajoutée.')
}
const readLines=f=>[0,1].map(i=>({label:f.elements['label'+i].value.trim(),qty:+f.elements['qty'+i].value,price:+f.elements['price'+i].value}))
function invoice(vals,form){
 let j=cur();if(j.stage<2)return;let lines=readLines(form)
 if(!lines.every(l=>l.label&&Number.isFinite(l.qty*l.price))||calc(lines)<=0)return showErr('Vérifiez les postes et saisissez un total supérieur à zéro.')
 j.invoice=lines;j.invoiceDate=today();j.stage=3;persist();render(false);$('#savedInvoice').scrollIntoView({block:'center'});toast('Brouillon enregistré. Aucune facture émise.')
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
  const hit=data.jobs.find(t=>t.id===arg);if(hit){data.current=hit.id;persist()}else if(arg){goto('clienti');toast('Cette démo n’est plus disponible.');return}
 }
 const j=cur(),v=page==='vision'||(visionHost&&['accesso','contatti'].includes(page))||['richiesta','scrivi'].includes(page)&&['vision',...packs.map(p=>p[0])].includes(arg)
 document.body.className=v?'vision':['service','center','spese','app','impresa','insieme'].includes(page)?'business':''
 document.title=({scrivi:'Demande · '+(v?'Mainetti Vision':'Mainetti Solution'),accesso:'Espace client',vision:'Mainetti Vision | Inspections par drone',home:'Mainetti Solution | Entretien et réparations au Tessin',clienti:'Espace client',richiesta:'Demande d’intervention',calendario:'Disponibilité',fattura:'Lettre et facture',immobile:'M Service | Mon bien immobilier',impresa:'M Center | Mon entreprise',insieme:'M Service + M Center',contatti:'Contacter Mainetti',app:'Applications',ricevuta:'Demande fictive'}[page]||demoApps[page]?.[0])+(['home','vision','contatti','scrivi','accesso','app','immobile','impresa','insieme'].includes(page)?'':' · Démo')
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
 let show=$('.money').hidden;$$('.money').forEach(n=>n.hidden=!show);btn.textContent=(show?'Masquer':'Afficher')+' les tarifs indicatifs';btn.setAttribute('aria-pressed',String(show));break}
 case 'about':modal('Les applications Mainetti','<p>Les captures d’écran montrent les applications réelles avec des données fictives. L’essai gratuit ne commence qu’après la fin de l’inscription et la confirmation de votre adresse e-mail.</p><p class="small">Logos et prises de vue : Mainetti Solution et Mainetti Vision. L’image de la maison en couverture a été créée par IA à titre d’illustration. Elle ne représente pas une réalisation de l’entreprise.</p><a class="link" href="#app">Applications</a>');break
 case 'reset':modal('Réinitialiser la démo ?',`<p>Seuls les données, photos et brouillons créés ici seront supprimés. Le dossier d’exemple retrouvera son état initial.</p><div class="actions">${act('close','Annuler','btn line')}${act('clear','Réinitialiser la démo','btn')}</div>`);break
 case 'clear':for(let k of localDocs.keys())dropDoc(k);data=initial();tabApp='service';receiptPic='';persist();goto('home');toast('Démo réinitialisée.');break
 case 'tab':tabApp=value;$$('.demoTabs button').forEach(x=>x.setAttribute('aria-pressed',String(x===btn)));$('#tabdesc').textContent=demoApps[value][3];$('#tabContent').innerHTML=example(value);break
 case 'report':report();break
 case 'reportJob':if(page==='service'||j.sharedReport)report(j);break
 case 'shareReport':j.sharedReport=!j.sharedReport;persist();btn.textContent=j.sharedReport?'Retirer le rapport':'Partager avec le client';{let badge=btn.parentElement.nextElementSibling;badge.textContent=j.sharedReport?'Partagé dans la démo':'Usage interne';badge.classList.toggle('ok',j.sharedReport)}toast(j.sharedReport?'Rapport visible dans l’espace client.':'Rapport retiré.');break
 case 'shareWork':j.sharedWork=!j.sharedWork;persist();render(false);toast(j.sharedWork?'Rapport d’intervention visible dans l’espace client.':'Rapport d’intervention retiré.');break
 case 'wa':modal('Texte pour WhatsApp',`<p>Complétez le texte et copiez-le. Il ne sera pas envoyé automatiquement.</p><label class="field">Message<textarea id="msg" rows="5">Bonjour, j’aurais besoin d’une intervention à [localité]. J’ai constaté [description]. Je suis disponible [jour et créneau horaire]. Quand pourrions-nous en discuter ?</textarea></label>${act('copy','Copier le texte','btn')}`);break
 case 'copy':{let msg=$('#msg');msg.select();Promise.resolve().then(()=>navigator.clipboard.writeText(msg.value)).then(()=>btn.textContent='Texte copié').catch(()=>{msg.focus();msg.select();btn.textContent='Choisissez « Copier » sur le texte sélectionné'});break}
 case 'remove':reading++;filePending=false;$('#pic').value='';setPic('');break
 case 'blank':data.draft={...newReq(''),origin:arg};persist();render(false);break
 case 'example':{let v=$('#job').elements.kind.value==='vision';data.draft={...sample,origin:arg,...(v?{kind:'vision',description:'Je souhaite faire contrôler le toit et les panneaux photovoltaïques après l’orage.',pack:$('#job').elements.pack.value}:{})};persist();render(false);toast('Vous pouvez modifier les données d’exemple.');break}
 case 'create':if(data.draft?.ready){if(data.draft.proposal&&!available(data.draft.proposal)){toast('Choisissez un nouvel horaire.');goto('richiesta/'+arg);break}let fields=data.draft;data.draft=null;btn.disabled=true;let t=addJob(fields);goto('ricevuta/'+t.id)}break
 case 'cancelEdit':goto('service/'+j.id);break
 case 'workSample':$('#finish').elements.work.value=j.vision?'Visite sur place et contrôle visuel de la toiture. Les points à vérifier ont été documentés.':'Visite sur place et vérification du problème signalé. Entretien effectué comme convenu.';break
 case 'closedJob':{let prev=data.jobs.find(t=>t.sample&&t.stage===2);let t=prev||addJob({...sample,stage:2,date:today(),slot:'Matin',work:'Contrôle de la toiture et nettoyage du chéneau.',hours:1.5,trips:1,sample:true});goto('center/'+t.id);break}
 case 'rates':baseLines(j).forEach(({label,qty,price},i)=>{let fields=$('#invoice').elements;fields['label'+i].value=label;fields['qty'+i].value=qty;fields['price'+i].value=price});updateCalc($('#invoice'));break
 case 'expenseSample':{const f=$('#expense').elements;f.what.value='Consommables';f.cost.value='38.50';f.date.value=today();break}
 case 'verify':j.expenses[value].ok=!j.expenses[value].ok;persist();let el=j.expenses[value];btn.textContent=el.ok?'Remettre à vérifier':'Marquer comme vérifiée';btn.parentElement.querySelector('small').textContent=day(el.date)+' · '+(el.ok?'Vérifiée':'À vérifier');break
 case 'work':if(j.stage>1&&(page==='service'||j.sharedWork))modal('Rapport d’intervention',`<span class="tag sky">Essai · ${j.id}</span>${details([['Client',j.customer],['Localité',j.town],['Date de la visite',day(j.date)],['Service',types[j.kind]],['Travaux effectués',j.work,1],['Heures',j.hours],['Déplacements',String(j.trips)]])}${act('print','Imprimer le rapport d’intervention','btn line','printer')}`);break
 case 'pdf':downloadDemo(arg==='esempio'||!j.invoice?exampleBill():j);break
 case 'part':$('#foglio'+value).scrollIntoView({block:'start'});break
 case 'zoom':{let big=$('.proof').classList.toggle('large');btn.textContent=big?'Ajuster':'Agrandir';scaleDocs();break}
 case 'slot':{let q=btn.dataset.when;for(let b of $$('.slotgrid button'))b.setAttribute('aria-pressed',String(b===btn));$('#job').elements.proposal.value=q;data.draft.proposal=q;data.draft.ready=false;persist();break}
 case 'unslot':{const q=btn.dataset.when;if(available(q)){data.slots=data.slots.filter(s=>s!==q);persist();render(false);toast('Créneau retiré de la démo.')}break}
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
 if(ev.target.type==='range'){let el=ev.target;el.closest('.camera').style.setProperty('--at',el.value+'%');el.setAttribute('aria-valuetext',el.value+' pour cent de photo en couleur');el.parentElement.querySelector('.lt').style.opacity=el.value<30?'0':'1';el.parentElement.querySelector('.rt').style.opacity=el.value>70?'0':'1';return}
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
 if(filePending)return showErr('Attendez que la photo s’affiche dans le formulaire.')
 if($('#error'))$('#error').hidden=true
 forms[f.id]?.(values(f),f)
})
window.addEventListener('hashchange',()=>render())
render()

