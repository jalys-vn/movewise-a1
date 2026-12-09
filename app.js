(()=>{'use strict';
const paths=['index.html','billet-bus.html','recapitulatif.html'];
const labels=['Billet train','Billet bus','Récapitulatif'];
const titles=['Personnalisez votre billet de train','Personnalisez votre billet de bus','Récapitulatif de votre voyage'];
const tickets=[{mode:'Train',from:'Bordeaux Saint-Jean',to:'Nantes',start:'09 h 10',end:'12 h 35',price:42,options:[['garantie','Garantie remboursement SNCF',8],['siege','Choix du siège',4],['bagage_train','Bagage supplémentaire',9]]},{mode:'Bus',from:'Nantes',to:'Pornic',start:'13 h 10',end:'14 h 25',price:15,options:[['bagage','Bagage en soute supplémentaire',6],['garantie_bus','Garantie remboursement FlixBus',3.5],['siege_bus','Choix du siège',2.5]]}];
const logo='assets/image-removebg.png';
const style=document.createElement('link');style.rel='stylesheet';style.href='shell.css';document.head.append(style);
const step=Number(document.body.dataset.step),key='movewise-a1-v1',fee=3;
const money=n=>new Intl.NumberFormat('fr-FR',{style:'currency',currency:'EUR'}).format(n);
const main=document.querySelector('main');let state={};
function load(){try{state=JSON.parse(sessionStorage.getItem(key))||{}}catch{state={}}}
function save(){try{sessionStorage.setItem(key,JSON.stringify(state))}catch{}}
const brand=`<img class="mw-logo" src="${logo}" alt="MoveWise">`;
document.body.insertAdjacentHTML('afterbegin',`<header class="mw-header"><div class="mw-wrap mw-header-inner">${brand}<ul class="mw-header-items"><li>Rechercher un trajet</li><li>Mes billets</li><li>Aide</li><li><span class="mw-account">Se connecter</span></li></ul></div></header>`);
main.insertAdjacentHTML('afterend',`<footer class="mw-footer"><div class="mw-wrap"><div class="mw-footer-grid"><div>${brand}</div><div><h2>Voyager avec MoveWise</h2><ul><li>Billets de train</li><li>Billets de bus</li><li>Trajets avec correspondance</li></ul></div><div><h2>Vos réservations</h2><ul><li>Mes billets</li><li>Options de voyage</li><li>Informations voyageurs</li></ul></div><div><h2>À propos</h2><ul><li>Découvrir MoveWise</li><li>Aide et questions fréquentes</li></ul></div></div><div class="mw-footer-bottom">MoveWise · Prototype</div></div></footer>`);
document.querySelectorAll('.mw-logo').forEach(img=>img.addEventListener('error',()=>{img.replaceWith(Object.assign(document.createElement('strong'),{textContent:'MoveWise'}))}));
const row=(label,n,cls='')=>`<div class="row ${cls}"><span>${label}</span><span>${money(n)}</span></div>`;
function render(){state.max=Math.max(Number(state.max)||0,step);save();
const nav=labels.map((label,i)=>{const text=`${i+1}. ${label}`;return i===step?`<li aria-current="step">${text} · Étape en cours</li>`:i<=state.max?`<li><a href="${paths[i]}">${text}</a></li>`:`<li><span>${text}</span></li>`}).join('');
main.innerHTML=`<nav aria-label="Étapes de réservation"><ol>${nav}</ol></nav><aside class="trip" aria-label="Trajet sélectionné"><strong>Bordeaux Saint-Jean → Pornic</strong><div class="muted">Jeudi 17 décembre 2026 · 09 h 10–14 h 25 · Aller simple · 1 voyageur</div></aside><h1 tabindex="-1">${titles[step]}</h1>`;
if(step<2){const t=tickets[step];main.insertAdjacentHTML('beforeend',`<div class="grid"><section class="card"><p class="eyebrow">Billet ${step+1} sur 2 · ${t.mode}</p><h2>${t.from} → ${t.to}</h2><p class="muted">Jeudi 17 décembre 2026</p><div class="rail"><strong>${t.start}</strong><span>${t.from}</span><strong>${t.end}</strong><span>${t.to}</span></div>${row('Prix du billet',t.price)}</section><section class="card"><h2>Options facultatives</h2>${t.options.map(([id,label,n])=>`<label class="row option"><input type="checkbox" data-option="${id}" ${state[id]===true?'checked':''}><span>${label}</span><span>+${money(n)}</span></label>`).join('')}</section></div><div class="actions"><span>${step===1?'<a href="index.html">Retour au billet train</a>':'<button class="mw-back" type="button" disabled style="font:inherit;font-weight:700">← Revenir à la recherche</button>'}</span><a class="cta" href="${paths[step+1]}">${step===0?'Continuer vers le billet bus':'Voir le récapitulatif'}</a></div>`)}else{
let total=fee;const lines=tickets.map(t=>{total+=t.price;return row(`Billet ${t.mode.toLowerCase()} · ${t.from} → ${t.to}`,t.price)+t.options.filter(([id])=>state[id]===true).map(([,label,n])=>{total+=n;return row(label,n,'indent')}).join('')}).join('');
main.insertAdjacentHTML('beforeend',`<div class="recap"><section class="card" aria-label="Détail du prix"><div class="total"><span>Total à payer</span><strong>${money(total)}</strong></div>${lines}${row('Frais de réservation',fee)}</section><section class="card"><h2>Informations du voyageur</h2><dl><div><dt>Nom</dt><dd>Exemple</dd></div><div><dt>Prénom</dt><dd>Camille</dd></div><div><dt>Date de naissance</dt><dd>15 mai 1992</dd></div><div><dt>Adresse e-mail</dt><dd>camille@example.invalid</dd></div></dl></section><div class="actions"><a class="mw-back" href="billet-bus.html">← Retour au billet bus</a><button class="cta" type="button">Payer</button></div></div>`)}
main.querySelector('h1').focus({preventScroll:true});}
main.addEventListener('change',e=>{const id=e.target.dataset.option;if(id){state[id]=e.target.checked;save()}});
load();render();addEventListener('pageshow',e=>{if(e.persisted){load();render()}});
})();
