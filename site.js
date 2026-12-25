const $=q=>document.querySelector(q),$$=q=>[...document.querySelectorAll(q)],R=document.documentElement,lim=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),sua=x=>{x=lim(x);return x*x*(3-2*x)},fx=(p,a,b)=>sua((p-a)/(b-a)),mix=(a,b,t)=>a+(b-a)*t;
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;if(calmo)R.classList.add('calmo');
$$('[data-p]').forEach(h=>{let i=0;const q=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType==3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(w=>{if(!w)return;if(!w.trim()){f.append(' ');return}const a=document.createElement('span');a.className='pal';const b=document.createElement('span');b.textContent=w;b.style.setProperty('--i',i++);a.append(b);f.append(a)});c.replaceWith(f)}else q(c)})};q(h)});
{const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vis');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});$$('[data-p],.sb,.cel').forEach(e=>io.observe(e));const l=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('luz');l.unobserve(e.target)}}),{threshold:.9});$$('.bt:not(.v)').forEach(b=>l.observe(b))}
/* contorno que se desenha em volta das frases do que a La Signé faz */
$$('.cir').forEach(e=>e.insertAdjacentHTML('beforeend','<svg class="cx" aria-hidden="true"><rect width="100%" height="100%" rx="7" pathLength="100"/><rect class="cl" width="100%" height="100%" rx="7" pathLength="100"/></svg>'));
/* depoimento da vez cresce e volta */
{const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('cresce',e.isIntersecting)),{rootMargin:innerWidth<861?'-28% 0px -28% 0px':'0px',threshold:.75});$$('.dp').forEach(e=>io.observe(e));const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('treme');o.unobserve(e.target)}}),{rootMargin:'0px 0px -12% 0px',threshold:1});$$('.ops label').forEach(e=>o.observe(e))}
/* palco: a rolagem da visitante é a rolagem do próximo cliente dela */
const palco=$('.palco'),cena=$('#cena'),fone=$('#fone'),papel=$('#papel'),caneta=$('#caneta'),feed=$('#feed'),ad=$('#ad'),ba=$('#ba'),pag=$('#pagina'),rolo=$('#rolo'),zap=$('#zap'),mesa=$('#mesa'),veu=$('#veu'),abre=$('#abre'),av1=$('#aviso1'),rotl=$('#rot'),nome=$('#gn'),ptx=$('.ptx'),cari=$('#cari'),ass=$('#ass'),legs=$$('.leg'),zs=$$('.z'),zc=$('.zc'),topo=$('#topo'),barra=$('#barra');
const cam=['#mL','#cT','#mA'].map($),tam=cam.map(c=>c.getTotalLength());cam.forEach((c,i)=>{c.style.strokeDasharray=tam[i]+' '+(tam[i]+400);c.style.strokeDashoffset=tam[i]+10});
/* assinatura da cliente: um traço por letra, a caneta anda pelo comprimento total */
const tz=$$('.tz'),tl=tz.map(c=>c.getTotalLength()),SG=$('.sig').viewBox.baseVal;let TT=0;const ti=tl.map((l,i)=>{const a=TT;TT+=l+(i<tl.length-1?90:0);return a});tz.forEach((c,i)=>{c.style.strokeDasharray=tl[i]+' '+(tl[i]+200);c.style.strokeDashoffset=tl[i]+70});
const PZ=[[0,.52],[.52,.74],[.7,1]];
const SGX=64,SGY=554,SGW=470;let alt=[],W,H,pe,fw,pw,cw,adY,baY,ps=-1,ult=-1,pinta=1;
/* ritmo de leitura: [alturas de tela roladas, ponto da cena]. Cada texto fica parado por uma tela inteira; as trocas acontecem entre um e outro */
const RT=[[0,0],[.3,.014],[.75,.044],[1.6,.056],[2.1,.076],[2.75,.094],[3.1,.122],[4.05,.229],[4.5,.274],[5.6,.3],[5.95,.332],[6.95,.349],[7.6,.398],[7.85,.412],[8.75,.484],[9.3,.542],[10.35,.649],[10.9,.737],[12.05,.856],[12.55,.924],[13.05,1]],
troca2=(x,a,b)=>{for(let i=1;i<RT.length;i++)if(x<=RT[i][a]||i==RT.length-1){const u=RT[i-1],v=RT[i];return mix(u[b],v[b],lim((x-u[a])/(v[a]-u[a])))}},ritmo=f=>troca2(f*13.05,0,1),onde=p=>troca2(p,1,0)/13.05*(palco.offsetHeight-H);
function mede(){W=cena.clientWidth;H=cena.clientHeight;pe=W<=860&&!(H<=480&&W>H);fw=pe?Math.min(W*.8,H*.5):Math.min(W*.3,H*.43);alt=legs.map(l=>l.offsetHeight+30);legs.forEach((l,i)=>{l.dataset.m=l.dataset.m||l.dataset.a;l.dataset.a=pe?l.dataset.m:i?+legs[i-1].dataset.b+.024:.072});pw=pe?Math.min(W*.9,(H-alt[4]-34)/1.27):Math.min(W*.42,H*.72);cw=pw*(pe?.95:1.05);const s=cena.style;s.setProperty('--fw',fw+'px');s.setProperty('--fn',fw);s.setProperty('--pw',pw+'px');s.setProperty('--pn',pw);s.setProperty('--cw',cw+'px');adY=ad.offsetTop;baY=ba.offsetTop;
 $('#ped').hidden=true;abre.style.setProperty('--f',1);let f=1;const lm=pe?H-26:H-(H<760&&H>480?84:40);while((pe?abre.offsetTop+abre.offsetHeight>lm:abre.offsetHeight>lm-topo.offsetHeight)&&f>.6){f-=.04;abre.style.setProperty('--f',f)}
 $('#ped').hidden=!pe&&(H<=560||W<1000);if(pe){$('#ped').hidden=false;if(abre.offsetTop+abre.offsetHeight>H-8)$('#ped').hidden=true}
 abre.style.marginTop='';if(pe)abre.style.marginTop=Math.max(0,Math.min(120,(H-20-abre.offsetTop-abre.offsetHeight)*.32))+'px';
 medeCn();pinta=1;}
/* altura do texto da vez: a cena ocupa todo o resto da tela, sem vazio no meio */
function livre(p){let v=alt[0];for(let i=1;i<legs.length;i++)v=mix(v,alt[i],fx(p,+legs[i-1].dataset.b,+legs[i].dataset.a));return v}
function pos(e,x,y,r,s){e.style.transform=`translate(${x-e.offsetWidth/2}px,${y-e.offsetHeight/2}px) rotate(${r}deg) scale(${s})`}
function desenha(p){
 const a=fx(p,.057,.076),pre=fx(p,.03,.046),cai=pe?1-fx(p,.096,.118):0,cb=livre(p);cena.style.setProperty('--cb',cb+'px');
 /* mesa e celular */
 mesa.style.transform=`translate(${mix(0,-2.4,p)}%,${mix(0,-2.6,p)}%) scale(1.02)`;
 const sai=fx(p,.665,.75),cy=pe?mix(fw*1+18,rotl.offsetHeight+30+fw*.9,cai):H*.54,cx=pe?W/2:W*.71;
 const hx=pe?W/2:W*.735,hy=pe?mix(H+fw+30,H+fw-Math.min(64,H*.1),pre):H*.56;
 /* anúncio da La Signé: o celular chega perto e o anúncio aparece inteiro antes do texto */
 const ap=pe?Math.min(fx(p,.25,.27),1-fx(p,.302,.318)):0,esc=Math.min(W*.97/fw,(H-rotl.offsetHeight-34)/(fw*(.07+.854*566/360))),topoF=rotl.offsetHeight+24;
 pos(fone,mix(mix(hx,cx,a),pe?-fw:W*.71+W*.1,sai),mix(mix(mix(hy,cy,a),topoF+fw*esc,ap),pe?cy-H*.2:-H*.75,sai),mix(mix(pe?-5:-7,0,a),pe?-22:14,sai),mix(mix(mix(1,.9,cai),esc,ap),.94,sai));fone.style.visibility=sai>=1?'hidden':'visible';
 /* feed: devagar, disparado, para no anúncio */
 feed.style.transform=`translateY(${-(lim(p/.06)*90+mix(0,baY-96,fx(p,.05,.125))+mix(0,adY-baY,fx(p,.236,.262)))}px)`;
 const t=fx(p,.355,.40);pag.style.transform=`translateY(${(1-t)*102}%)`;rolo.style.transform=`translateY(${-fx(p,.402,.49)*640}px)`;
 const z=fx(p,.49,.52);zap.style.transform=`translateY(${(1-z)*102}%)`;let ub=0;zs.forEach(e=>{const s=p>+e.dataset.z;e.classList.toggle('on',s);if(s)ub=e.offsetTop+e.offsetHeight});if(pe){const v=(H-cb-92)/(fw*.854/360)-34;zc.style.transform=`translateY(${-Math.max(0,ub-v)}px)`}else zc.style.transform='';
 /* contrato e assinatura */
 const e=fx(p,.68,.76),w=lim((p-.764)/.062),wl=lim((p-.885)/.042),g=fx(p,.88,.94),tx=pe?W/2:W*.70,ty=pe?(H-cb)/2+4:H*.5;
 const zoom=mix(1,pe?Math.min(W*.8,(H-alt[5])*.95)/(pw*.66):1.5,g),dx=0,tyf=pe?(H-alt[5])/2+8:H*.5,X=mix(pe?W*1.6:W*1.35,tx,e),Y=mix(mix(pe?H*.7:H*1.2,ty,e),tyf-.46*pw*zoom,g),rot=mix(16,mix(-2.2,0,g),e);
 papel.style.visibility=e>0?'visible':'hidden';pos(papel,X+dx,Y,rot,zoom);const sm=1-fx(p,.872,.893);ptx.style.opacity=sm;papel.style.background=sm<1?`rgba(255,255,255,${sm})`:'';papel.style.boxShadow=sm<1?`0 40px 60px rgba(58,47,28,${.25*sm})`:'';
 cam.forEach((c,i)=>c.style.strokeDashoffset=(tam[i]+10)*(1-lim((wl-PZ[i][0])/(PZ[i][1]-PZ[i][0]))));ass.style.visibility=wl>0?'visible':'hidden';const wt=w*TT;tz.forEach((c,i)=>c.style.strokeDashoffset=w>=1?0:(tl[i]+70)-lim((wt-ti[i])/tl[i])*(tl[i]+(wt>ti[i]?70:0)));nome.style.opacity=fx(p,.898,.926);nome.style.transform=`translateY(${(1-fx(p,.898,.926))*60}px)`;
 cari.classList.toggle('bate',p>.836);
 /* caneta: a ponta segue o traço */
 let i=ti.findLastIndex(a=>wt>=a);if(i<0)i=0;let q=wt-ti[i],l=tz[i].getPointAtLength(Math.min(q,tl[i])),alto=0;
 if(q>tl[i]&&i<tz.length-1){const k=(q-tl[i])/90,b=tz[i+1].getPointAtLength(0);l={x:mix(l.x,b.x,k),y:mix(l.y,b.y,k)};alto=Math.sin(k*Math.PI)*.03}
 const u=pw/600,px=((SGX+(l.x-SG.x)/SG.width*SGW)*u-pw/2)*zoom,py=((SGY+(l.y-SG.y)/SG.width*SGW)*u-pw*.62)*zoom,ra=rot*Math.PI/180,tox=X+px*Math.cos(ra)-py*Math.sin(ra),toy=Y+px*Math.sin(ra)+py*Math.cos(ra);
 const en=fx(p,.735,.768),so=fx(p,.825,.839);caneta.style.opacity=en*(1-so);caneta.style.visibility=en>0&&so<1?'visible':'hidden';caneta.style.transform=`translate(${tox-cw*.082+(1-en)*W*.25+so*W*.2}px,${toy-cw*.918-(1-en)*H*.3-so*H*.3-alto*cw}px)`;
 /* textos */
 const o=1-fx(p,.016,.034),oa=Math.min(fx(p,.034,.046),1-fx(p,.056,.066)),or=pe?Math.max(Math.min(fx(p,.066,.077),1-fx(p,.095,.108)),Math.min(fx(p,.255,.268),1-fx(p,.301,.312))):0;av1.style.opacity=oa;av1.style.visibility=oa>.02?'visible':'hidden';av1.classList.toggle('on',oa>.5);pular.classList.toggle('on',p>.03&&p<.885);rotl.style.opacity=or;{const t=p<.2?'O celular do seu próximo cliente':'O anúncio que a La Signé criou';if(rotl.textContent!=t)rotl.textContent=t}abre.style.opacity=o;abre.style.visibility=o>.01?'visible':'hidden';veu.classList.toggle('b',p>.06);let vm=0;
 legs.forEach(l=>{const a=+l.dataset.a,b=+l.dataset.b,o=Math.min(fx(p,a-.003,a+.012),1-fx(p,b-.008,b+.004));vm=Math.max(vm,Math.min(fx(p,a-.016,a-.004),1-fx(p,b+.005,b+.018)));l.style.opacity=o;l.classList.toggle('on',o>.7);l.style.visibility=o>.02?'visible':'hidden';if(!(H<=480&&W>H))l.style.transform=`translateY(${(1-fx(p,a-.012,a+.022))*40-fx(p,b-.006,b+.012)*26}px)`});veu.style.opacity=pe?(p<.06?1-fx(p,.016,.034):vm):1}
/* cenas de baixo: cada passo da rolagem muda a cena inteira, e o texto espera a pessoa ler */
const PS=.72,cns=$$('.cn').map(s=>({s,f:s.firstElementChild.classList.contains('fx')?s.firstElementChild:s.querySelector('.fx'),n:+s.dataset.n,k:-1,y:0}));let dentro=0;
function medeCn(){const h=H;cns.forEach(c=>{c.s.style.height=h*(1+(c.n-1)*PS)+'px'});cns.forEach(c=>{c.y=c.s.getBoundingClientRect().top+scrollY});
 const ds=$('#problema .fx').style,cq=$$('#problema .cap .cq');if(pe){const ct=$('.tags').offsetTop+$('.tags').offsetHeight+$('.cap').offsetTop+8;ds.setProperty('--ct',ct+'px');ds.setProperty('--c0',Math.max(0,$('.q0').offsetTop+$('.q0').offsetHeight+30-ct)+'px')}const cf=$('#problema .cf'),bx=$('#problema .cel'),g=Math.floor(pe?Math.min(W*.84,(bx.clientHeight-10)/1.46):Math.min(bx.clientWidth*.96,bx.clientHeight/2));cf.style.setProperty('--cw1',g);
 $$('.sv').forEach(e=>{const v=e.querySelector('.vz'),c=v.firstElementChild;v.style.height='';if(!pe)return;const cs=getComputedStyle(e),li=e.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-parseFloat(cs.rowGap)-e.querySelector('.st').offsetHeight;v.style.height=Math.min(li,/bios|cvs/.test(c.className)?c.scrollHeight+10:e.clientWidth*1.22)+'px'});
 $$('.bios,.cvs').forEach(e=>{const v=e.parentElement;e.style.scale=Math.min(1,(v.clientHeight-6)/e.scrollHeight)});
 const lp=$('.lp'),q=$$('.topo2').map(e=>e.offsetTop+e.offsetHeight+(pe?26:20)),need=Math.max(...q),cx=pe?[.4714,.2107,.4572,1.4]:[.3394,.3398,.636,.625],iw=pe?Math.max(W*1.62,H/1.4,need/.343/1.4):Math.max(W,H*1.6),ih=iw*cx[3],sh=cx[1]*ih,sw=cx[0]*iw,cys=q.map(n=>Math.min(cx[2]*ih,Math.max(pe?0:H*.6,n+sh/2+iw*.012,H-(1-cx[2])*ih))),cy=cys[1],z=Math.max(W/sw,H/sh)*1.06,l=lp.style;l.width=iw+'px';l.height=ih+'px';l.left=(W-iw)/2+'px';l.top=cy-cx[2]*ih+'px';l.transformOrigin='50% '+cx[2]*100+'%';{const t=$('.ts').style;t.left=(1-cx[0])*50+'%';t.width=cx[0]*100+'%';t.top=(cx[2]-cx[1]/2)*100+'%';t.height=cx[1]*100+'%'}const f=$('.mic .fx').style;f.setProperty('--dy',H/2-cy+'px');f.setProperty('--o',cys[0]-cy+'px');f.setProperty('--z',z)}
const irP=(c,k)=>c.y+k*H*PS+1;
function passo(){dentro=0;cns.forEach(c=>{const t=c.s.getBoundingClientRect(),q=-t.top/(H*PS);if(t.top<60&&t.bottom>H*.7)dentro=1;const k=Math.round(lim(q,0,c.n-1));if(k!==c.k&&t.top<H*1.2&&t.bottom>-H||c.k<0){c.k=k;c.s.dataset.k=k;c.s.style.setProperty('--k0',k);c.s.querySelectorAll('[data-s]').forEach(e=>{const v=+e.dataset.s;e.classList.toggle('on',v==k||k==6&&v==5);e.classList.toggle('foi',v<k);e.inert=v!=k})}})}
const vaiP=(b,f)=>{const c=cns.find(c=>c.s.contains(b));medeY();const k=f(c);scrollTo({top:k<c.n?irP(c,k):c.y+c.s.offsetHeight,behavior:'smooth'})};
$$('[data-ir]').forEach(b=>b.addEventListener('click',()=>vaiP(b,()=>+b.dataset.ir)));$$('[data-mais]').forEach(b=>b.addEventListener('click',()=>vaiP(b,c=>c.k+1)));
/* bio: mostra o antes, troca sozinha para o depois, e a pessoa pode voltar tocando */
{const b=$('.bios'),sv=b.closest('.sv');let t;const poe=v=>{clearTimeout(t);b.dataset.v=v};poe('a');b.querySelectorAll('[data-b]').forEach(x=>x.addEventListener('click',()=>poe(x.dataset.b)));new MutationObserver(()=>{const o=sv.classList.contains('on');if(o==!!b.on)return;b.on=o;clearTimeout(t);if(o){poe('a');t=setTimeout(()=>poe('d'),3000)}}).observe(sv,{attributes:true,attributeFilter:['class']})}
const medeY=()=>cns.forEach(c=>{c.y=c.s.getBoundingClientRect().top+scrollY});
/* rolagem: topo, hora, botão fixo */
const bts=$$('main .bt,.faq'),conv=$('#conversa');let vy=-1,ay=0,sobe=0;
function rola(){const y=scrollY;if(y===vy)return;const vh=innerHeight,pal=palco.offsetHeight,d=y>ay+4,s=y<ay-4;if(d||s){topo.classList.toggle('some',d&&y>vh*.5);ay=y}vy=y;topo.classList.toggle('cheio',y>pal-vh+4);topo.classList.toggle('cena-on',innerWidth<861&&y>vh*.12&&y<pal-20||dentro);
 const c=conv.getBoundingClientRect();if(d||s)sobe=s;barra.classList.toggle('on',sobe&&!dentro&&!cns.some(c=>{const r=c.s.getBoundingClientRect();return r.top<vh&&r.bottom>0})&&y>pal-vh*.3&&(c.top>vh*1.25||c.bottom<0)&&!bts.some(e=>{const r=e.getBoundingClientRect();return r.height&&r.top<vh*1.2&&r.bottom>-20}));}
function anda(){const r=palco.getBoundingClientRect(),al=calmo?0:ritmo(lim(-r.top/Math.max(1,r.height-H)));if(ps<0)ps=al;{const dt=al-ps,m=ps>.762&&ps<.83&&al>ps&&al-ps<.2?.00055:Math.max(.0024,Math.abs(dt)*.03);ps+=Math.max(-m,Math.min(m,dt*.18))}if(Math.abs(al-ps)<.0003)ps=al;if(r.bottom>-40&&(ps!==ult||pinta)){pinta=0;ult=ps;desenha(ps)}passo();rola();requestAnimationFrame(anda)}
addEventListener('resize',()=>{const a=W,b=H;if(innerWidth!==a||Math.abs(innerHeight-b)>120)mede()});
/* no celular a tela nunca descansa no meio de uma troca: termina de chegar no texto seguinte (ou volta ao anterior) */
if(!calmo&&matchMedia('(pointer:coarse)').matches){let y0=scrollY,des=1,tocando=0,meta=0,freio=0;const PA=[.05,.086,.2,.286,.341,.47,.635,.851,1];addEventListener('touchstart',()=>{tocando=1;const y=scrollY,m=PA.map(onde).find(v=>v>y+8);meta=m||0;if(!m){medeY();for(const c of cns){if(y<irP(c,c.n-1)-8){for(let k=0;k<c.n;k++)if(irP(c,k)>y+H*PS*.3){meta=irP(c,k);break}break}}}},{passive:true});const prende=()=>{if(meta&&!tocando&&!freio&&scrollY>meta+6){freio=1;const m=meta;R.style.overflow='hidden';scrollTo({top:m,behavior:'instant'});requestAnimationFrame(()=>requestAnimationFrame(()=>{scrollTo({top:m,behavior:'instant'});R.style.overflow='';freio=0;meta=0}))}};addEventListener('touchend',()=>{tocando=0;setTimeout(prende,50)},{passive:true});addEventListener('touchcancel',()=>{tocando=0},{passive:true});addEventListener('scroll',()=>{if(scrollY!==y0){des=scrollY>y0;y0=scrollY};prende()},{passive:true});
addEventListener('click',()=>{meta=0},true);let tm;const assenta=()=>{if(tocando||scrollY>=palco.offsetHeight-H-2)return;const p=ritmo(scrollY/(palco.offsetHeight-H)),Q=[[0,.013,0],[.045,.057,.05],[.074,.098,.086],[.271,.301,.286],...legs.map(l=>[+l.dataset.a+.014,+l.dataset.b-.01,+l.dataset.a+.018])].sort((a,b)=>a[0]-b[0]);if(Q.some(q=>p>=q[0]&&p<=q[1]))return;const i=Q.findIndex(q=>q[0]>p);if(i<1)return;scrollTo({top:onde(des?Q[i][2]:Q[i-1][1]-.001),behavior:'smooth'})};
addEventListener('scroll',()=>{clearTimeout(tm);tm=setTimeout(assenta,220)},{passive:true})}
const pz=(p,t)=>Promise.race([p,new Promise(r=>setTimeout(r,t))]),F=document.fonts,im=u=>{const i=new Image;i.src=u;return i.decode().catch(()=>0)};mede();
pz(Promise.all([F.load('60px Ed','La'),F.load('italic 60px Ed','La'),F.load('400 17px Inter','La'),im('img/fone.webp'),im('img/mesa.webp')]),4000).then(()=>{mede();R.classList.remove('espera')});anda();
/* mensagens */
const nts=$$('.nt'),resp=$('#resp');let at=0;function troca(i,ja){at=i;nts.forEach((n,j)=>n.setAttribute('aria-pressed',j==i));const poe=()=>{const s=SI[i];$('#r1').innerHTML=s.c.map(([t,q],n)=>`<li style="--n:${n}"><b>${t}</b><span>${q}</span></li>`).join('');$('#r2').textContent=s.m;$('#r3').textContent=s.r;resp.classList.remove('tr')};if(ja)return poe();resp.classList.add('tr');setTimeout(poe,240)}
let auto=-1;nts.forEach((n,i)=>n.addEventListener('click',()=>{troca(i);const c=v=>$(`[name=mom][value="${v}"]`);if(auto>=0)c(auto).checked=false;auto=c(i).checked?-1:i;c(i).checked=true;escreve()}));troca(0,1);
/* anuncio antes e depois */
$$('.nic button').forEach((b,i)=>b.onclick=()=>{$$('.nic button').forEach((x,n)=>x.setAttribute('aria-pressed',i==n));$$('.cp').forEach((x,n)=>x.classList.toggle('on',i==n))});
/* conversa */
let fmt='';$$('[data-f]').forEach(a=>a.addEventListener('click',()=>{fmt=a.dataset.f;escreve()}));
function msg(){const v=$$('[name=mom]:checked').map(e=>+e.value),h=v.filter(i=>i<5).map(i=>SI[i].f),n=$('#nome').value.trim(),g=$('#neg').value.trim(),q=$('#quer').value.trim(),L=[`Olá, equipe La Signé!${n?` Meu nome é ${n}.`:''}${g?` Eu trabalho com ${g}.`:''}`];
if(h.length)L.push('O que acontece hoje com os clientes:'+(h.length>1?h.map(t=>'\n- '+t).join(''):' '+h[0].charAt(0).toLowerCase()+h[0].slice(1)+'.'));v.filter(i=>i>4).forEach(i=>L.push(SI[i].f+'.'));if(q)L.push('O que eu quero melhorar: '+q);if(fmt)L.push('Tenho interesse em: '+fmt+'.');if(L.length<2)L.push('Quero conversar sobre o meu negócio.');return L.join('\n\n')}
const falta=()=>['#nome','#neg'].map($).filter(e=>!e.value.trim());function escreve(){$('#previa').textContent=msg();$('#aviso').textContent=''}
const form=$('#form');form.addEventListener('input',escreve);escreve();
form.addEventListener('submit',e=>{e.preventDefault();const f=falta();['#nome','#neg'].map($).forEach(x=>x.setAttribute('aria-invalid',f.includes(x)));if(f.length){$('#aviso').textContent=f.length>1?'Escreva o seu nome e o que você faz para a gente continuar.':f[0].id=='nome'?'Escreva o seu nome para a gente continuar.':'Escreva o que você faz para a gente continuar.';f[0].focus();return}open(`https://wa.me/${WHATS}?text=${encodeURIComponent(msg())}`,'_blank','noopener')});

/* menu do celular */
{const m=$('.mn');m.addEventListener('click',e=>{if(e.target.tagName=='A')m.open=false});addEventListener('keydown',e=>{if(e.key=='Escape')m.open=false});document.addEventListener('click',e=>{if(!m.contains(e.target))m.open=false})}
/* imagens de baixo carregam logo depois da abertura, e os atalhos sempre param no lugar certo */
addEventListener('load',()=>setTimeout(()=>$$('img[loading=lazy]').forEach(i=>i.loading='eager'),1200));
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a||a.hash.length<2)return;const t=$(a.hash);if(!t)return;let livre=0;addEventListener('touchstart',()=>{livre=1},{once:true,passive:true});addEventListener('wheel',()=>{livre=1},{once:true,passive:true});[1100,2200].forEach(ms=>setTimeout(()=>{if(!livre&&Math.abs(t.getBoundingClientRect().top)>6)t.scrollIntoView({behavior:'smooth'})},ms))});
