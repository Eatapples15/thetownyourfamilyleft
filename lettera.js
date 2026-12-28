// Compone la lettera in italiano nel browser: non invia e non salva nulla.
(()=>{
const FORME={birth:['nascita','nato','nata'],marriage:['matrimonio','sposato','sposata'],death:['morte','morto','morta']};
const PARENTE={grand:['mio nonno','mia nonna'],great:['il mio bisnonno','la mia bisnonna'],gg:['il mio trisnonno','la mia trisnonna'],parent:['mio padre','mia madre'],other:['un mio antenato','una mia antenata']};
const componi=(d,paese,via)=>{const f=d.sex==='f'?1:0,[atto,...p]=FORME[d.kind],o=(v,s)=>v||`[${s}]`;
const figli=[d.father,d.mother].filter(Boolean).map(x=>'di '+x).join(' e ');
return `Spett.le Comune di ${paese}
Ufficio di Stato Civile
${via}

Gentili Signori,

mi chiamo ${o(d.you,'your name')} e vivo a ${o(d.place,'city, country')}. Sto ricostruendo la storia della mia famiglia, originaria di ${paese}.

Chiedo cortesemente l’estratto dell’atto di ${atto} di ${o(d.name,'full name')}${d.year?`, ${p[f]} intorno al ${d.year}`:''}${figli?`, ${f?'figlia':'figlio'} ${figli}`:''}. È ${PARENTE[d.rel][f]}.

Vi prego di indicarmi eventuali costi e come pagarli. Allego copia del mio documento.

Vi ringrazio per l’aiuto.

${o(d.you,'your name')}
${o(d.contact,'postal address, email')}`};
document.querySelectorAll('.lettera').forEach(s=>{const foglio=s.querySelector('.foglio'),esito=s.querySelector('.ok'),campi=[...s.querySelectorAll('[data-k]')];
const agg=()=>{const d={};campi.forEach(c=>d[c.dataset.k]=c.value.trim().replace(/\s+/g,' '));foglio.textContent=componi(d,s.dataset.paese,s.dataset.via);esito.textContent=''};
s.addEventListener('input',agg);agg();const b=s.querySelector('button');b.hidden=false;
b.addEventListener('click',async()=>{let ok=false;try{await navigator.clipboard.writeText(foglio.textContent);ok=true}catch(e){}
if(!ok){const r=document.createRange();r.selectNodeContents(foglio);const g=getSelection();g.removeAllRanges();g.addRange(r);try{ok=document.execCommand('copy')}catch(e){}}
esito.textContent=ok?(foglio.textContent.includes('[')?'Copied. Fill in the parts in brackets before you send it.':'Copied.'):'The letter is selected: copy it from here.'})})})();
