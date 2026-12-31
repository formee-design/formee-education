window.SCEI_SYN={"childcare": ["early childhood"], "child care": ["early childhood"], "aged care": ["individual support", "ageing"], "enrolled nurse": ["nursing"], "en": ["nursing"], "nurse": ["nursing"], "nurses": ["nursing"], "aged": ["individual support", "ageing"]};
/* SCEI redesign prototype. No form data is sent anywhere. */
(function(){
var d=document,$=function(s,e){return (e||d).querySelector(s)},$$=function(s,e){return [].slice.call((e||d).querySelectorAll(s))};
var root=d.documentElement,qs=new URLSearchParams(location.search);
function get(k){try{return localStorage.getItem(k)}catch(e){return null}}function set(k,v){try{localStorage.setItem(k,v)}catch(e){}}
/* announcement, staff logins */
if(get('scei-notice'))$('[data-notice]').hidden=true;
$('[data-notice-close]').onclick=function(){$('[data-notice]').hidden=true;set('scei-notice','1')};
var sb=$('[data-staff]');function staff(o){sb.parentNode.classList.toggle('open',o);sb.setAttribute('aria-expanded',o)}
sb.onclick=function(e){e.stopPropagation();mega(null);staff(!sb.parentNode.classList.contains('open'))};
/* menus */
var tr=$$('[data-mega-trigger]');
function mega(b){tr.forEach(function(t){var o=t===b&&t.getAttribute('aria-expanded')!=='true';t.setAttribute('aria-expanded',o);var m=$('.mega',t.parentNode);m.classList.toggle('open',o);if(o)place(t,m)})}
/* the card opens under its menu item and stays inside the page margins */
function place(t,m){var p=m.offsetParent.getBoundingClientRect(),c=$('.header-inner').getBoundingClientRect(),s=getComputedStyle($('.header-inner')),l=c.left+parseFloat(s.paddingLeft),r=c.right-parseFloat(s.paddingRight);m.style.left=Math.max(l,Math.min(t.getBoundingClientRect().left-24,r-m.offsetWidth))-p.left+'px'}
window.addEventListener('resize',function(){mega(null)});
tr.forEach(function(t){t.onclick=function(e){e.stopPropagation();staff(false);mega(t)}});
$$('.mega').forEach(function(m){m.onclick=function(e){e.stopPropagation()}});
d.addEventListener('click',function(){mega(null);staff(false)});
/* mobile menu */
var dr=$('[data-drawer]'),op=$('[data-drawer-open]');
function drawer(o){dr.classList.toggle('open',o);d.body.style.overflow=o?'hidden':'';if(o)$('.drawer-x').focus();else op.focus()}
op.onclick=function(){drawer(true)};$$('[data-drawer-close]').forEach(function(b){b.onclick=function(){drawer(false)}});
d.addEventListener('keydown',function(e){if(e.key==='Escape'){mega(null);staff(false);if(dr.classList.contains('open'))drawer(false)}});
/* domestic / international */
function aud(v){if(v!=='international')v='domestic';root.setAttribute('data-audience',v);set('scei-aud',v);
 $$('[data-audience]').forEach(function(b){if(b===root)return;var on=b.getAttribute('data-audience')===v;b.classList.toggle('is-active',on);b.setAttribute('aria-pressed',on)});
 $$('input[name=audience]').forEach(function(i){i.checked=i.value===v})}
aud(qs.get('audience')||get('scei-aud'));
$$('a[data-audience]').forEach(function(b){b.setAttribute('role','button');b.onclick=function(e){e.preventDefault();aud(b.getAttribute('data-audience'))}});
$$('input[name=audience]').forEach(function(i){i.onchange=function(){aud(i.value)}});
/* shortlist */
function sl(){try{return JSON.parse(get('scei-shortlist'))||[]}catch(e){return []}}
function paint(){var s=sl();$$('[data-shortlist]').forEach(function(b){var on=s.indexOf(b.getAttribute('data-shortlist'))>-1;b.setAttribute('aria-pressed',on);b.classList.toggle('is-saved',on);var l=$('[data-label]',b);if(l)l.textContent=on?'Remove from shortlist':'Add to shortlist'});
 var g=$('[data-saved]');if(g){$$('.cc',g).forEach(function(c){c.hidden=s.indexOf(c.getAttribute('data-course'))<0});var n=s.length;$('[data-zero]').hidden=n>0;$('[data-saved-actions]').hidden=!n;$$('.sub-note').forEach(function(x){x.hidden=!n})}}
$$('[data-shortlist]').forEach(function(b){b.onclick=function(){var s=sl(),k=b.getAttribute('data-shortlist'),i=s.indexOf(k);i<0?s.push(k):s.splice(i,1);set('scei-shortlist',JSON.stringify(s));paint()}});paint();
/* course finder, search */
var SYN=window.SCEI_SYN||{};
function hit(c,q){q=q.toLowerCase().trim();if(!q)return true;var x=' '+c.getAttribute('data-q')+' ',L=[q],w=' '+q.replace(/[^a-z0-9]+/g,' ')+' ';
 Object.keys(SYN).forEach(function(k){if(w.indexOf(' '+k+' ')>-1)L=(L[0]===q?[]:L).concat(SYN[k])});
 return L.some(function(t){var a=t.split(/[^a-z0-9]+/).filter(function(b){return b&&!/^(and|the|for|of|in|course|courses)$/.test(b)});return a.length>0&&a.every(function(b){return x.indexOf(' '+b)>-1})})}
var grid=$('[data-cards]');
if(grid){var cards=$$('.cc',grid),zero=$('[data-zero]'),isS=grid.hasAttribute('data-search'),inp=$('main input[type=search]'),val=function(n){var e=$('main select[name='+n+']');return e?e.value:''};
 var apply=function(){var q=inp.value,n=0;cards.forEach(function(c){var f=val('funding'),ok=hit(c,q)&&(!val('area')||c.getAttribute('data-area')===val('area'))&&(!val('level')||c.getAttribute('data-level')===val('level'))&&(f!=='vsl'||c.getAttribute('data-vsl')==='1');c.hidden=!ok;if(ok)n++});
  var dur=val('sort')==='duration';cards.slice().sort(function(a,b){return dur?a.getAttribute('data-weeks')-b.getAttribute('data-weeks'):a.getAttribute('data-title').localeCompare(b.getAttribute('data-title'))}).forEach(function(c){grid.appendChild(c)});
  grid.hidden=!n;zero.hidden=n>0;var t=$('[data-term]',zero);if(t)t.textContent=q;$$('.sub-note').forEach(function(x){x.hidden=!n});
  if(isS){var l=$('[data-count-line]');l.hidden=!n;l.innerHTML='<strong>'+n+'</strong> ';l.appendChild(d.createTextNode(q?'result'+(n===1?'':'s')+' for “'+q+'”':'courses'))}else{$('[data-count]').textContent=n;$('[data-noun]').textContent='course'+(n===1?'':'s')}};
 inp.value=qs.get('q')||'';['area','level','campus','funding','sort'].forEach(function(k){var e=$('main select[name='+k+']');if(e&&qs.get(k))e.value=qs.get(k)});
 $$('main form').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();apply()})});
 var so=$('#f-sort');if(so)so.onchange=apply;$$('.finder-filters form,form.finder-filters').forEach(function(f){f.addEventListener('reset',function(){setTimeout(function(){inp.value='';apply()},0)})});
 if(innerWidth<=680){var fd=$('[data-filters-details]');if(fd)fd.open=false}apply()}
/* course tabs */
var tabs=$$('.course-tab');
if(tabs.length){var show=function(id,sc){if(!tabs.some(function(t){return t.hash==='#'+id}))id='overview';tabs.forEach(function(t){var on=t.hash==='#'+id;t.classList.toggle('is-active',on);t.setAttribute('aria-selected',on);if(on){var p=t.parentNode;p.scrollLeft=t.offsetLeft-p.offsetLeft-20}});$$('[data-panel]').forEach(function(p){p.hidden=p.getAttribute('data-panel')!==id});if(sc){var y=$('.tab-wrap').getBoundingClientRect().top+scrollY-$('.site-header').offsetHeight;scrollTo(0,y)}};
 $$('a[href^="#"]').forEach(function(a){if(tabs.some(function(t){return t.hash===a.hash}))a.addEventListener('click',function(e){e.preventDefault();var id=a.hash.slice(1);try{history.replaceState(null,'','#'+id)}catch(x){}show(id,!a.classList.contains('course-tab'))})});addEventListener('hashchange',function(){show(location.hash.slice(1)||'overview')});show(location.hash.slice(1)||'overview')}
/* fees state, intake year, read more */
function pick(attr,setter,v){$$('['+attr+']').forEach(function(p){p.hidden=p.getAttribute(attr)!==v});$$('['+setter+']').forEach(function(b){b.classList.toggle('is-active',b.getAttribute(setter)===v)})}
[['data-state','data-set-state','state'],['data-year','data-set-year','year']].forEach(function(a){var bs=$$('['+a[1]+']');bs.forEach(function(b){b.onclick=function(){pick(a[0],a[1],b.getAttribute(a[1]))}});var v=qs.get(a[2]);if(v&&bs.some(function(b){return b.getAttribute(a[1])===v}))pick(a[0],a[1],v)});
$$('[data-expand]').forEach(function(b){b.onclick=function(){$$('[data-more]',b.closest('section')).forEach(function(p){p.hidden=false});b.parentNode.hidden=true}});
/* policies */
var pf=$('[data-policy]');if(pf){var pr=function(e){if(e)e.preventDefault();var q=$('input',pf).value.toLowerCase().trim(),n=0;$$('.policies-table').forEach(function(t){var m=0;$$('tbody tr',t).forEach(function(r){var ok=r.textContent.toLowerCase().indexOf(q)>-1;r.hidden=!ok;if(ok)m++});t.parentNode.hidden=!m;t.parentNode.previousElementSibling.hidden=!m;n+=m});var z=$('[data-zero]');z.hidden=n>0;$('[data-term]',z).textContent=$('input',pf).value};pf.onsubmit=pr;$('input',pf).oninput=function(){if(!this.value)pr()}}
/* agents */
var ag=$('[data-agents]');if(ag){var lim=innerWidth>700?20:10,rows=$$('[data-agent]'),ai=$('.agent-search input'),fs=$$('[data-agent-filter]');
 var ar=function(){var q=ai.value.toLowerCase().trim(),n=0,s=0;rows.forEach(function(r){var ok=r.textContent.toLowerCase().indexOf(q)>-1&&fs.every(function(f){return !f.value||r.getAttribute('data-'+f.getAttribute('data-agent-filter'))===f.value});if(ok)n++;r.hidden=!ok||n>lim;if(!r.hidden)s++});
  $('[data-agent-count]').textContent='Showing '+s+' of '+n+' agents';$('.agent-bar').hidden=$('.agent-rows').hidden=!n;$('[data-agent-more]').parentNode.hidden=s>=n;$('[data-zero]').hidden=n>0};
 ai.value=qs.get('q')||'';$('.agent-search').onsubmit=function(e){e.preventDefault();lim=20;ar()};fs.forEach(function(f){f.onchange=ar});$('[data-agent-more]').onclick=function(){lim+=20;ar()};$('[data-agent-reset]').onclick=function(){ai.value='';fs.forEach(function(f){f.value=''});ar()};ar()}
/* enquiry forms */
$$('.enquiry-form').forEach(function(f){var M={name:'Please enter your name.',email:'Please enter your email address.',subject:'Please enter a subject.'};
 var c=$('[name=course_select]',f);if(c&&qs.get('course'))c.value=qs.get('course');
 Object.keys(M).forEach(function(k){var i=$('[name='+k+']',f);if(!i)return;var p=d.createElement('p');p.className='err';p.id=i.id+'-err';p.textContent=M[k];i.parentNode.appendChild(p);i.setAttribute('aria-describedby',p.id);i.addEventListener('input',function(){if(i.checkValidity()){i.parentNode.classList.remove('bad');i.removeAttribute('aria-invalid')}})});
 f.addEventListener('submit',function(e){e.preventDefault();var first;Object.keys(M).forEach(function(k){var i=$('[name='+k+']',f);if(!i)return;var bad=!i.checkValidity();i.parentNode.classList.toggle('bad',bad);i.setAttribute('aria-invalid',bad);if(bad&&!first)first=i});
  if(first){first.focus();return}var s=f.closest('.form-section');f.hidden=true;$$('.required-note,.privacy-note,.more-info',s).forEach(function(x){x.hidden=true});var ok=$('.enquiry-confirmation',s);ok.hidden=false;ok.scrollIntoView({block:'center'})})});
/* Count-up on the statistics. Runs once when a number scrolls into view. "#1" is a rank, so it stays still. */
function countUp(el){var m=el._n,t0;function step(t){t0=t0||t;var k=Math.min(1,(t-t0)/1400),q=1-Math.pow(1-k,3);el.firstChild.textContent=k<1?(m.n*q).toFixed(m.f)+m.u:m.s;if(k<1)requestAnimationFrame(step)}requestAnimationFrame(step)}
if('IntersectionObserver' in window&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){io.unobserve(e.target);countUp(e.target)}})},{threshold:0.6});
 $$('.stat-value').forEach(function(el){var s=el.textContent.trim(),m=/^([0-9]+(?:[.]([0-9]+))?)([^0-9]*)$/.exec(s);if(!m)return;
  el._n={n:+m[1],f:(m[2]||'').length,u:m[3],s:s};
  var a=d.createElement('span'),b=d.createElement('span');a.setAttribute('aria-hidden','true');a.textContent=(0).toFixed(el._n.f)+m[3];b.className='sr-count';b.textContent=s;
  el.textContent='';el.appendChild(a);el.appendChild(b);io.observe(el)})}
})();
