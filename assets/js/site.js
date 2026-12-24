var CONFIG=Object.assign({brand:'Tutova',mono:'TV',slogan:'Teach more. Manage less.',whatsapp:'',email:'',formEndpoint:'',instagram:'',youtube:'',x:''},window.SITE_CONFIG||{});
try{document.querySelectorAll('[data-brand]').forEach(function(e){e.textContent=CONFIG.brand});
document.title=CONFIG.brand+' | '+CONFIG.slogan;document.querySelectorAll('[data-slogan]').forEach(function(e){e.textContent=CONFIG.slogan});
var m=CONFIG.mono;
document.querySelectorAll('[data-mono]').forEach(function(e){e.textContent=m});
var yr=document.getElementById('yr');if(yr)yr.textContent=new Date().getFullYear();
var fw=document.getElementById('ft-wa'),fe=document.getElementById('ft-em'),fn=0;
if(CONFIG.whatsapp){fw.href='https://wa.me/'+CONFIG.whatsapp.replace(/\D/g,'');fw.hidden=false;fn++}
if(CONFIG.email){fe.href='mailto:'+CONFIG.email;fe.hidden=false;fn++}
if(fn)document.getElementById('ft-none').hidden=true;
document.querySelectorAll('.mmenu a').forEach(function(a){a.addEventListener('click',function(){var d=a.closest('details');if(d)d.removeAttribute('open')})})}catch(x){}

(function(){var d=document,h=d.documentElement,rm=matchMedia('(prefers-reduced-motion:reduce)').matches;h.classList.add('js');
function Q(q){return[].slice.call(d.querySelectorAll(q))}
try{
['.hd','.pay>div','.sp>div','.stg>div','.fg>div'].forEach(function(q){Q(q).forEach(function(e){e.classList.add('rv')})});
var io=new IntersectionObserver(function(es){es.forEach(function(x){if(!x.isIntersecting)return;var e=x.target;io.unobserve(e);e.classList.add('in');var dl=parseFloat(e.style.getPropertyValue('--d'))||0;setTimeout(function(){e.classList.remove('rv','in');e.style.removeProperty('--d')},1500+dl*1000)})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
Q('.rv').forEach(function(e){var i=[].indexOf.call(e.parentElement.children,e);e.style.setProperty('--d',Math.min(i,8)*.08+'s');if(e.parentElement.children.length>2){var m=i%3;if(m==0)e.classList.add('rl');else if(m==2)e.classList.add('rr')}io.observe(e)})}catch(x){Q('.rv').forEach(function(e){e.classList.remove('rv')})}
var pr=d.getElementById('prog'),up=d.getElementById('up'),orbs=Q('.orb'),tk=false;
function onS(){tk=false;var y=window.scrollY||0,m=h.scrollHeight-innerHeight;pr.style.transform='scaleX('+(m>0?Math.min(y/m,1):0)+')';up.classList.toggle('show',y>700);if(!rm)orbs.forEach(function(o,i){o.style.translate='0 '+(y*(.08+i*.04))+'px'})}
addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(onS)}},{passive:true});onS();
var hv=matchMedia('(hover:hover)').matches,wr=d.querySelector('.hero>div:last-child');
d.addEventListener('pointermove',function(e){var t=e.target,c=t&&t.closest&&t.closest('.card,.ben,.step,.plan,.sp>div');if(c){var r=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px')}
if(hv&&!rm&&wr&&scrollY<700){wr.style.setProperty('--ry',((e.clientX/innerWidth-.5)*14).toFixed(1)+'deg');wr.style.setProperty('--rx',(-(e.clientY/innerHeight-.5)*10).toFixed(1)+'deg')}},{passive:true});
var tw=d.getElementById('tw'),W=['attendance','fee payments','test scores','homework','parent messages'],wi=0,ci=0,del=false;
function type(){var w=W[wi];ci+=del?-1:1;tw.textContent=w.slice(0,ci);var t=del?45:85;if(!del&&ci>=w.length){del=true;t=1400}else if(del&&ci<=0){del=false;wi=(wi+1)%W.length;t=300}setTimeout(type,t)}
if(tw){if(rm)tw.textContent=W[0];else type()}
Q('[data-count]').forEach(function(e){var to=+e.getAttribute('data-count'),sf=e.getAttribute('data-suf')||'';if(rm)return;e.textContent='0'+sf;var o=new IntersectionObserver(function(es){if(!es[0].isIntersecting)return;o.disconnect();var t0=performance.now();(function f(t){var p=Math.min((t-t0)/1500,1);e.textContent=Math.round(to*(1-Math.pow(1-p,3)))+sf;if(p<1)requestAnimationFrame(f)})(t0)},{threshold:.6});o.observe(e)});
var ph=d.querySelector('.ph'),im=Q('.gal figure img').slice(0,8),pk=[0,1,2,4,5].filter(function(i){return im[i]});
if(ph&&pk.length){ph.classList.add('real');ph.innerHTML='<div class="shw">'+pk.map(function(i,k){return'<img alt="'+(im[i].alt||'')+'" class="'+(k?'':'on')+'" src="'+im[i].src+'">'}).join('')+'</div>';
var cp=d.querySelector('.hero .cap'),is=ph.querySelectorAll('img'),k=0,nm=function(){return im[pk[k]].parentElement.querySelector('figcaption').textContent};
if(cp)cp.textContent=nm()+' screen (earlier version of the app)';
if(!rm)setInterval(function(){is[k].classList.remove('on');k=(k+1)%is.length;is[k].classList.add('on');if(cp)cp.textContent=nm()+' screen (earlier version of the app)'},2800)}
})();
(function(){var d=document,hd=d.querySelector('.hd0'),rm=matchMedia('(prefers-reduced-motion:reduce)').matches,ly=0,tk=false;
function Q(q){return[].slice.call(d.querySelectorAll(q))}
addEventListener('scroll',function(){if(tk)return;tk=true;requestAnimationFrame(function(){tk=false;var y=window.scrollY||0,dy=y-ly;hd.classList.toggle('scr',y>40);var mm=d.querySelector('.mm.open');if(!mm){if(dy>8&&y>320)hd.classList.add('hide');else if(dy<-8||y<320)hd.classList.remove('hide')}ly=y})},{passive:true});
try{var links=Q('.lk a'),so=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){links.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')=='#'+x.target.id)})}})},{rootMargin:'-40% 0px -55% 0px'});
['benefits','features','gallery','pricing','faq','contact'].forEach(function(i){var e=d.getElementById(i);if(e)so.observe(e)})}catch(x){}
var CS='.card,.ben,.step,.plan,.sp>div';
d.addEventListener('pointermove',function(e){var t=e.target,c=t&&t.closest&&t.closest(CS);if(!c||e.pointerType=='touch'||rm)return;var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.setProperty('--try',(x*12).toFixed(1)+'deg');c.style.setProperty('--trx',(-y*12).toFixed(1)+'deg')},{passive:true});
d.addEventListener('pointerout',function(e){var t=e.target,c=t&&t.closest&&t.closest(CS);if(c&&!c.contains(e.relatedTarget)){c.style.setProperty('--try','0deg');c.style.setProperty('--trx','0deg')}})})();
(function(){var d=document,mm=d.querySelector('.mm'),mb=d.getElementById('mbtn');if(!mm||!mb)return;
function set(o){mm.classList.toggle('open',o);mb.setAttribute('aria-expanded',o?'true':'false')}
mb.addEventListener('click',function(e){e.stopPropagation();set(!mm.classList.contains('open'))});
d.addEventListener('click',function(e){if(!mm.contains(e.target))set(false)});
[].slice.call(mm.querySelectorAll('a')).forEach(function(a){a.addEventListener('click',function(){set(false)})});
addEventListener('keydown',function(e){if(e.key=='Escape')set(false)})})();
(function(){var g=document.querySelector('.gal');if(!g)return;var n=g.children.length;g.insertAdjacentHTML('beforeend',g.innerHTML);
for(var i=n;i<g.children.length;i++)g.children[i].setAttribute('aria-hidden','true');
var rm=matchMedia('(prefers-reduced-motion:reduce)').matches,pause=false,last=0,pos=0,t,half=function(){return g.children[n].offsetLeft-g.children[0].offsetLeft};
function hold(){pause=true;clearTimeout(t)}function rel(){clearTimeout(t);t=setTimeout(function(){pos=g.scrollLeft;pause=false},1600)}
['pointerdown','wheel','touchstart','focusin','mouseenter'].forEach(function(e){g.addEventListener(e,hold,{passive:true})});
['pointerup','pointercancel','touchend','focusout','mouseleave'].forEach(function(e){g.addEventListener(e,rel,{passive:true})});
g.addEventListener('scroll',function(){var h=half();if(g.scrollLeft>=h)g.scrollLeft-=h;else if(g.scrollLeft<=0&&pause)g.scrollLeft+=h},{passive:true});
function step(ts){if(!last)last=ts;var dt=Math.min(ts-last,64);last=ts;if(!pause&&!document.hidden){pos+=dt*0.045;var h=half();if(h>0&&pos>=h)pos-=h;g.scrollLeft=pos}requestAnimationFrame(step)}
if(!rm)requestAnimationFrame(step)})();

/* ---- theme toggle switch: day/night animation, haptic tap, remembers the choice ---- */
(function(){var r=document.documentElement,K='tutova-theme',b=document.getElementById('themeBtn');if(!b)return;
var rm=matchMedia('(prefers-reduced-motion:reduce)').matches,HL;
function cur(){return r.getAttribute('data-theme')||(matchMedia('(prefers-color-scheme:light)').matches?'light':'dark')}
function paint(){var m=cur();b.setAttribute('data-mode',m);b.setAttribute('aria-checked',m=='dark'?'true':'false');b.setAttribute('aria-label',m=='dark'?'Dark mode (switch to light)':'Light mode (switch to dark)')}
function apply(n){r.setAttribute('data-theme',n);try{localStorage.setItem(K,n)}catch(e){}paint()}
/* haptic: Android vibrates; iPhone gets the system switch tap (Safari 17.4+) */
function haptic(n){try{if(navigator.vibrate&&navigator.vibrate(n=='dark'?[10,35,22]:[22,35,10]))return}catch(e){}
try{if(!HL){var i=document.createElement('input');i.type='checkbox';i.setAttribute('switch','');i.id='hx-sw';i.style.cssText='position:fixed;left:-99px;opacity:0;pointer-events:none';var l=document.createElement('label');l.htmlFor='hx-sw';l.style.cssText='position:fixed;left:-99px;opacity:0;pointer-events:none';document.body.appendChild(i);document.body.appendChild(l);HL=l}HL.click()}catch(e){}}
paint();requestAnimationFrame(function(){requestAnimationFrame(function(){b.classList.remove('init')})});
b.addEventListener('click',function(){var n=cur()=='dark'?'light':'dark';
haptic(n);
b.classList.remove('sq');void b.offsetWidth;b.classList.add('sq');
if(rm){apply(n);return}
if(document.startViewTransition){var q=b.getBoundingClientRect(),x=q.left+q.width/2,y=q.top+q.height/2,rad=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
 var t=document.startViewTransition(function(){apply(n)});
 t.ready.then(function(){r.animate({clipPath:['circle(0px at '+x+'px '+y+'px)','circle('+rad+'px at '+x+'px '+y+'px)']},{duration:700,easing:'cubic-bezier(.4,0,.2,1)',pseudoElement:'::view-transition-new(root)'})}).catch(function(){})}
else{r.classList.add('theme-anim');apply(n);setTimeout(function(){r.classList.remove('theme-anim')},650)}})})();
/* ---- contact form: opens WhatsApp or the email app with the message filled in ---- */
(function(){var f=document.getElementById('cf');if(!f)return;var C=CONFIG,msg=document.getElementById('cf-msg'),nm=document.getElementById('cf-name'),ct=document.getElementById('cf-contact'),note=document.getElementById('cf-note');
var wa=f.querySelector('[data-via=wa]'),em=f.querySelector('[data-via=em]');
if(!C.whatsapp)wa.hidden=true;if(!C.email)em.hidden=true;
if(!C.whatsapp&&!C.email){wa.hidden=em.hidden=false;wa.disabled=em.disabled=true;note.textContent='Contact buttons switch on once contact details are added to site.config.js.'}
function text(){var n=nm.value.trim(),c=ct.value.trim();return 'Hi '+C.brand+', I am '+(n||'a tutor')+(c?' ('+c+')':'')+'. '+msg.value.trim()}
f.addEventListener('click',function(e){var b=e.target.closest('button[data-via]');if(!b||b.disabled)return;
if(msg.value.trim().length<3){note.textContent='Please write a short message first.';msg.focus();return}
note.textContent='';
if(b.getAttribute('data-via')=='wa')location.href='https://wa.me/'+C.whatsapp.replace(/\D/g,'')+'?text='+encodeURIComponent(text());
else location.href='mailto:'+C.email+'?subject='+encodeURIComponent('Message for '+C.brand)+'&body='+encodeURIComponent(text())});
document.querySelectorAll('[data-prefill]').forEach(function(a){a.addEventListener('click',function(){msg.value=a.getAttribute('data-prefill')})})})();
/* ---- social links in the footer (shown only when set in site.config.js) ---- */
(function(){[['ft-ig','instagram'],['ft-yt','youtube'],['ft-x','x']].forEach(function(p){var a=document.getElementById(p[0]);if(a&&CONFIG[p[1]]){a.href=CONFIG[p[1]];a.target='_blank';a.rel='noopener';a.hidden=false;var n=document.getElementById('ft-none');if(n)n.hidden=true}})})();

/* ---- early release application ---- */
(function(){var f=document.getElementById('ea');if(!f)return;var C=CONFIG,note=document.getElementById('ea-note');
function $(i){return document.getElementById(i)}
var bw=f.querySelector('[data-ea=wa]'),be=f.querySelector('[data-ea=em]'),bf=f.querySelector('[data-ea=form]');
if(C.formEndpoint){bw.hidden=be.hidden=true;bf.hidden=false}
else{if(!C.whatsapp)bw.hidden=true;if(!C.email)be.hidden=true;if(!C.whatsapp&&!C.email){bw.hidden=be.hidden=false;bw.disabled=be.disabled=true;note.textContent='Applications open soon.'}}
function val(n){var r=f.querySelector('input[name='+n+']:checked');return r?r.value:''}
function data(){return{name:$('ea-name').value.trim(),phone:$('ea-phone').value.trim(),email:$('ea-email').value.trim(),city:$('ea-city').value.trim(),students:val('ea-n'),device:val('ea-d')}}
function check(d){if(d.name.length<2)return 'Please enter your name.';if(d.phone.replace(/\D/g,'').length<10)return 'Please enter a valid WhatsApp number.';if(d.email&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email))return 'That email does not look right.';if(!$('ea-ok').checked)return 'Please tick the box to agree to be contacted.';return ''}
function text(d){return['Early release application - '+C.brand,'Name: '+d.name,'WhatsApp: '+d.phone,d.email?'Email: '+d.email:'','City: '+(d.city||'-'),'Students: '+d.students,'Phone: '+d.device].filter(Boolean).join('\n')}
f.addEventListener('click',function(e){var b=e.target.closest('button[data-ea]');if(!b||b.disabled)return;var d=data(),m=check(d);if(m){note.textContent=m;return}note.textContent='';var k=b.getAttribute('data-ea');
if(k=='wa'){location.href='https://wa.me/'+C.whatsapp.replace(/\D/g,'')+'?text='+encodeURIComponent(text(d));note.textContent='Your application is ready. Tap Send in WhatsApp to finish.'}
else if(k=='em'){location.href='mailto:'+C.email+'?subject='+encodeURIComponent('Early release application - '+d.name)+'&body='+encodeURIComponent(text(d));note.textContent='Your email is ready. Tap Send to finish.'}
else{b.disabled=true;note.textContent='Sending...';fetch(C.formEndpoint,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(d)}).then(function(r){if(!r.ok)throw 0;f.reset();note.textContent='Thank you! We will contact you when the app is ready.'}).catch(function(){note.textContent='Could not send. Please try again, or use the contact details below.'}).then(function(){b.disabled=false})}});
document.querySelectorAll('[data-early]').forEach(function(a){a.addEventListener('click',function(){setTimeout(function(){try{$('ea-name').focus({preventScroll:true})}catch(x){}},800)})})})();

/* ---- pressing Enter in a form field triggers the form's main button ---- */
['ea','cf'].forEach(function(id){var f=document.getElementById(id);if(!f)return;
f.addEventListener('keydown',function(e){var t=e.target;if(e.key!=='Enter'||t.tagName!=='INPUT'||t.type==='checkbox'||t.type==='radio')return;
e.preventDefault();var b=[].slice.call(f.querySelectorAll('button[data-ea],button[data-via]')).filter(function(x){return !x.hidden&&!x.disabled})[0];if(b)b.click()})});

/* forms never reload the page */
['ea','cf'].forEach(function(id){var f=document.getElementById(id);if(f)f.addEventListener('submit',function(e){e.preventDefault()})});
