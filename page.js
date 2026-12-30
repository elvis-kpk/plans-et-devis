const TEL='2250777444434',$=(s,r=document)=>r.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
$$('[data-wa]').forEach(a=>{a.href='https://wa.me/'+TEL+'?text='+encodeURIComponent(a.dataset.wa);a.target='_blank';a.rel='noopener'});
const c=$('.compare');$('input',c).addEventListener('input',e=>c.style.setProperty('--x',e.target.value+'%'));
const F=[['Matières et photo',['Promoteur','Matières','Aérien','Nordique']],['Dessin à la main',['Jardin','Aquarelle','Croquis','Encre']],['Aplats doux',['Concours','Sauge','Terre','Lagune','Atelier']],['Affirmé',['Affiche','Nuit']]];
const noms=$('.noms'),vue=$('#vue');
for(const[f,l]of F){const p=document.createElement('p');p.textContent=f;noms.append(p);for(const n of l){const b=document.createElement('button');b.type='button';b.textContent=n;b.setAttribute('aria-pressed',n==='Promoteur');b.onclick=()=>{vue.src='img/s_'+n.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()+'.webp';vue.alt='Plan et façade de la villa dans le style '+n;$$('.noms button').forEach(x=>x.setAttribute('aria-pressed',x===b))};noms.append(b)}}
// Revit ne tourne que sous Windows : ailleurs, on propose d'envoyer le lien vers le bon ordinateur
if(!/Windows NT/.test(navigator.userAgent)){$('.telephone').hidden=false;$('#partager').onclick=async e=>{e.preventDefault();const url=location.href.split('#')[0];if(navigator.share){try{await navigator.share({title:'Plans et Devis',url})}catch{}}else open('https://wa.me/?text='+encodeURIComponent(url),'_blank','noopener')}}
