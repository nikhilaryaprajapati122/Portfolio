(function(){
"use strict";
var $=function(s){return document.querySelector(s)},$$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
// ===== Certificates: paste image URL / data URI for each key =====
var CERTS={nat:"assets/certificates/national-boxing.jpg",state:"assets/certificates/state-boxing.jpg",kab:"assets/certificates/kabaddi.jpg",yoga:"assets/certificates/yoga.jpg"};
var WINS=[["nat","🥉","National Boxing","Bronze Medal"],["state","🥉","State Boxing","Bronze Medal"],["kab","🥈","Kabaddi","Silver Medal"],["yoga","🥇","Yoga · District Level","Gold Medal"]];
var TECH=["Java","C++","Python","JavaScript","HTML5","CSS3","MySQL","UI/UX","Animations","Software Engineering","Backend","Full Stack"];
$('#pills').innerHTML=TECH.map(function(t){return '<span>'+t+'</span>'}).join('');
$('#mdl').innerHTML=WINS.map(function(w){return '<div class="card rv"><div class="md">'+w[1]+'</div><h3>'+w[2]+'</h3><p>'+w[3]+'</p><button class="cert" data-k="'+w[0]+'" data-t="'+w[2]+' — '+w[3]+'">View certificate</button></div>'}).join('');
var me=$('#me');
// certificate lightbox
var lbx=$('#lbx'),lbi=$('#lbi');
$$('.cert').forEach(function(b){b.addEventListener('click',function(){var u=CERTS[b.dataset.k],t=$('#lbt');t.textContent=b.dataset.t;lbi.style.display='block';lbi.onerror=function(){lbi.style.display='none';t.textContent='Certificate coming soon 🏅'};if(u){lbi.src=u}else{lbi.onerror()}lbx.classList.add('on')})});
lbx.addEventListener('click',function(){lbx.classList.remove('on')});
addEventListener('keydown',function(e){if(e.key==='Escape')lbx.classList.remove('on')});
// morphing hero words
var W=[['Creative','Developer'],['Full Stack','Engineer'],['Java','Backend'],['Scalable','Systems']],wi=0,big=$('#big');
function fill(){var w=W[wi];big.innerHTML='<span class="ln" style="--d:0ms">'+w[0]+'</span><span class="ln" style="--d:120ms">'+w[1]+'</span>';big.setAttribute('aria-label',w.join(' '));big.classList.remove('o');wi=(wi+1)%W.length}
function sw(d){if(d){big.classList.add('o');setTimeout(fill,d)}else fill()}
// loader
var ld=$('#ld'),started=false,t0=0;
function done(){if(started)return;started=true;ld.classList.add('x');document.body.classList.add('go');sw(0);setInterval(function(){sw(380)},3400)}
function tick(t){if(!t0)t0=t;var p=Math.min((t-t0)/1700,1);$('#ldn').textContent=Math.round(p*100);$('#ldb').style.transform='scaleX('+p+')';if(p<1)requestAnimationFrame(tick);else setTimeout(done,250)}
requestAnimationFrame(tick);setTimeout(done,3500);
// gentle 3D turn of photo
addEventListener('pointermove',function(e){var x=e.clientX/innerWidth-.5;me.style.setProperty('--ry',(x*14).toFixed(2)+'deg')},{passive:true});
// scroll reveal
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var tg=e.target;setTimeout(function(){tg.style.transitionDelay=''},1600);e.target.classList.add('on');e.target.querySelectorAll('[data-n]').forEach(cnt);io.unobserve(e.target)}})},{threshold:.12});
$$('.rv').forEach(function(e){io.observe(e)});
// contact form -> mailto link
function upd(){var n=$('#fn').value.trim(),m=$('#fm').value.trim();$('#send').href='mailto:nikhilaryaprajapati122@gmail.com?subject='+encodeURIComponent('Portfolio message from '+(n||'a visitor'))+'&body='+encodeURIComponent(m)}
$('#fn').addEventListener('input',upd);$('#fm').addEventListener('input',upd);
function cnt(n){var t=+n.dataset.n,v=0,s=setInterval(function(){v++;n.textContent=v;if(v>=t)clearInterval(s)},220)}
var mw=['Java','Backend','Full Stack','MySQL','Python','UI/UX','Animations'],mh=mw.map(function(w){return '<span>'+w+' ✦</span>'}).join('');$('#mqd').innerHTML=mh+mh;
var cb=$('#cb');function calm(){return document.body.classList.contains('calm')}
cb.addEventListener('click',function(){cb.textContent=document.body.classList.toggle('calm')?'Motion: Calm':'Motion: Full';onS()});
var tgt=0,tcur=0,pgb=$('#pg'),hero=$('#top'),tlf=$('#tlf'),tl=$('#tl'),tk=false;
function onS(){tk=false;var max=document.documentElement.scrollHeight-innerHeight,y=window.pageYOffset||0;pgb.style.transform='scaleX('+(max>0?y/max:0)+')';$('.tt').classList.toggle('show',y>700);hero.style.setProperty('--sy',calm()?0:Math.min(y,innerHeight));hero.style.setProperty('--sc',calm()?1:(1-.12*Math.min(y/innerHeight,1)).toFixed(3));var r=tl.getBoundingClientRect(),p=(innerHeight*.55-r.top)/r.height;tgt=Math.max(0,Math.min(1,p))}
addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(onS)}},{passive:true});addEventListener('resize',onS);onS();
var cur=$('#cur'),cx=0,cy=0,tx=0,ty=0;
addEventListener('pointermove',function(e){tx=e.clientX;ty=e.clientY},{passive:true});
(function lp(){cx+=(tx-cx)*.18;cy+=(ty-cy)*.18;cur.style.transform='translate('+cx.toFixed(1)+'px,'+cy.toFixed(1)+'px)';requestAnimationFrame(lp)})();
$$('a,button,.pills span').forEach(function(el){el.addEventListener('pointerenter',function(){cur.classList.add('h')});el.addEventListener('pointerleave',function(){cur.classList.remove('h')})});
$$('.btn').forEach(function(b){b.addEventListener('pointermove',function(e){if(calm())return;var r=b.getBoundingClientRect();b.style.transform='translate('+((e.clientX-r.left-r.width/2)*.18).toFixed(1)+'px,'+((e.clientY-r.top-r.height/2)*.25).toFixed(1)+'px)'});b.addEventListener('pointerleave',function(){b.style.transform=''})});
$$('.card').forEach(function(c){c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')})});

// smooth timeline fill (eased, not 1:1 with scroll)
(function tf(){tcur+=(tgt-tcur)*.04;tlf.style.height=(tcur*100).toFixed(2)+'%';requestAnimationFrame(tf)})();
// hero cut-out: grayscale + colour spotlight following the mouse
hero.addEventListener('pointermove',function(e){if(e.pointerType!=='mouse'||calm())return;var r=me.getBoundingClientRect();me.style.setProperty('--mx',(e.clientX-r.left)+'px');me.style.setProperty('--my',(e.clientY-r.top)+'px');me.classList.add('sp')});
hero.addEventListener('pointerleave',function(){me.classList.remove('sp')});
// floating dust particles in hero
(function(){var c=$('#dust'),x=c.getContext('2d'),P=[],w=0,h=0;function rs(){w=c.width=c.offsetWidth;h=c.height=c.offsetHeight;P=[];for(var i=0;i<Math.min(70,w/18);i++)P.push({x:Math.random()*w,y:Math.random()*h,r:Math.random()*1.6+.4,s:Math.random()*.25+.05,a:Math.random()*6})}
rs();addEventListener('resize',rs);
(function d(t){x.clearRect(0,0,w,h);P.forEach(function(p){p.y-=p.s;if(p.y<-4)p.y=h+4;x.globalAlpha=.25+.5*Math.abs(Math.sin(t/1500+p.a));x.fillStyle='#d8ccff';x.beginPath();x.arc(p.x,p.y,p.r,0,6.3);x.fill()});requestAnimationFrame(d)})(0)})();

// split-text headings
$$('h2.an').forEach(function(x){var t=x.textContent;x.setAttribute('aria-label',t);x.innerHTML=t.split(' ').map(function(w,i){return '<span class="w" aria-hidden="true"><span style="--i:'+i+'">'+w.replace(/&/g,'&amp;')+'</span></span>'}).join(' ')});
// staggered card reveal
$$('.grid,.tl').forEach(function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*100)+'ms'})});
// scroll-spy nav
var navA=$$('nav a.h,nav a[href="#contact"]');
var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)navA.forEach(function(a){a.classList.toggle('act',a.getAttribute('href')==='#'+e.target.id)})})},{rootMargin:'-45% 0px -50% 0px'});
$$('section.s').forEach(function(s){so.observe(s)});
// Gurukul values explorer
var pet='';for(var k=0;k<8;k++)pet+='<ellipse cx="100" cy="64" rx="11" ry="26" transform="rotate('+k*45+' 100 100)"/><ellipse cx="100" cy="78" rx="6" ry="14" transform="rotate('+(k*45+22.5)+' 100 100)"/>';$('#pet').innerHTML=pet;
var GP=[['अनुशासन','Anushasan','Discipline','A fixed routine turns effort into habit.','Waking early, learning on time, finishing what you start.','Steady daily practice, clean commits, deadlines met.'],
['विनम्रता','Vinamrata','Humility','The more you learn, the more you listen.','Respect for teachers, elders and every kind of work.','Open to code reviews, feedback and being wrong.'],
['सेवा','Seva','Service','Skill matters most when it helps someone.','Looking after the community before yourself.','Building useful things like Careflow for real people.'],
['स्वाध्याय','Swadhyay','Self-study','A student never stops studying.','Learning on your own, from books and from experience.','Picking up new stacks and reading docs without being told.'],
['संयम','Sanyam','Self-control','Calm focus beats frantic speed.','Patience, balance and control over mind and body.','Staying composed while debugging and under pressure.']];
var gt=$('#gt'),gp=$('#gp'),gbi=$('#gbi'),gi=0,gstart=0,gpause=false;
gt.innerHTML=GP.map(function(d,i){return '<button type="button" data-i="'+i+'"><span>'+d[0]+'</span>'+d[1]+'</button>'}).join('');
function gshow(i){gi=i;var d=GP[i];gp.innerHTML='<div class="dv">'+d[0]+'</div><h3>'+d[1]+' — '+d[2]+'</h3><p>'+d[3]+'</p><div class="gm"><div><small>GURUKUL TEACHES</small>'+d[4]+'</div><div><small>IN MY CODE</small>'+d[5]+'</div></div>';[].forEach.call(gt.children,function(b,j){b.classList.toggle('on',j===i)});gstart=performance.now()}
gt.addEventListener('click',function(e){var b=e.target.closest('button');if(b)gshow(+b.dataset.i)});
var gk=$('.gk');gk.addEventListener('pointerenter',function(){gpause=true});gk.addEventListener('pointerleave',function(){gpause=false;gstart=performance.now()});
(function gl(t){var p=Math.max(0,Math.min((t-gstart)/7000,1)),off=gpause||calm();gbi.style.width=(off?0:p*100)+'%';if(p>=1&&!off)gshow((gi+1)%GP.length);requestAnimationFrame(gl)})(0);
gshow(0);

// respect OS "reduce motion": start calm; user can switch Motion to Full
if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches){document.body.classList.add('calm');cb.textContent='Motion: Calm'}
// marquee: constant slow speed (~18px/s) on every screen
function setMq(){var m=$('#mqd');m.style.animationDuration=Math.max(60,Math.round(m.offsetWidth/2/18))+'s'}
setMq();addEventListener('resize',setMq);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(setMq);
})();