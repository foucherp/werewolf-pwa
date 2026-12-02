'use strict';
const forms=['Homidé','Glabro','Crinos','Hispo','Lupus'],tabs=['Personnage','Caractéristiques','Dons & Rites','Attaches','Notes'];
const state={form:0,tab:0,editing:false,gauges:[1,5,6],notes:''};
const $=s=>document.querySelector(s);
function button(label,fn){const b=document.createElement('button');b.textContent=label;b.onclick=fn;return b}
function theme(dark){document.documentElement.dataset.theme=dark?'dark':'light';$('#theme').textContent=dark?'☀':'☾';try{localStorage.setItem('ww-theme',dark?'dark':'light')}catch{}}
let dark=false;try{dark=localStorage.getItem('ww-theme')==='dark'}catch{}theme(dark);
$('#theme').onclick=()=>theme(document.documentElement.dataset.theme!=='dark');
$('#edit').onclick=()=>{state.editing=!state.editing;$('#edit').textContent=state.editing?'Terminer':'Modifier';$('#edit').setAttribute('aria-pressed',state.editing);renderPanel()};
forms.forEach((f,i)=>{const b=button(f,()=>{state.form=i;renderForms()});$('.forms').append(b)});
function renderForms(){[...$('.forms').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===state.form))}
const limits=[5,6,7];
['Rage','Volonté','Santé'].forEach((name,i)=>{const g=document.createElement('div');g.className='gauge';const minus=button('−',()=>change(i,-1)),plus=button('+',()=>change(i,1));minus.setAttribute('aria-label','Diminuer '+name);plus.setAttribute('aria-label','Augmenter '+name);const label=document.createElement('div');label.innerHTML='<span>'+name+'</span><strong id="g'+i+'"></strong>';g.append(minus,label,plus);$('.gauges').append(g)});
function change(i,n){state.gauges[i]=Math.max(0,Math.min(limits[i],state.gauges[i]+n));renderGauges()}
function renderGauges(){state.gauges.forEach((v,i)=>$('#g'+i).textContent=v+' / '+limits[i])}
tabs.forEach((t,i)=>{const b=button(t,()=>{state.tab=i;renderPanel()});b.id='tab'+i;b.setAttribute('role','tab');b.setAttribute('aria-controls','panel');$('nav').append(b)});
const section=(title,body='Contenu à développer')=>'<section><h3>'+title+'</h3><div class="placeholder">'+body+'</div></section>';
function renderPanel(){[...$('nav').children].forEach((b,i)=>b.setAttribute('aria-selected',i===state.tab));const p=$('#panel');p.setAttribute('aria-labelledby','tab'+state.tab);let content='<h2>'+tabs[state.tab]+'</h2>';if(state.editing)content+='<p class="placeholder">Mode modification actif (prototype)</p>';switch(state.tab){case 0:content+='<div class="layout"><div class="portrait">Portrait</div><section>'+['Nom','Prénom','Chronique','Concept','Auspice','Tribu'].map(x=>'<div class="field">'+x+'</div>').join('')+'</section></div>'+section('Historiques')+section('Atouts')+section('Handicaps');break;case 1:content+=section('Attributs')+section('Compétences');break;case 2:content+=section('Dons')+section('Rites');break;case 3:content+=section('Attaches');break;case 4:content+='<label for="notes">Notes de séance (temporaires)</label><textarea id="notes"></textarea>';break}p.innerHTML=content;if(state.tab===4){$('#notes').value=state.notes;$('#notes').oninput=e=>state.notes=e.target.value}}
renderForms();renderGauges();renderPanel();