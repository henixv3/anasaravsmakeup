const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/game-b8uiTrjT.js","assets/efeitos-CVPJxukp.js","assets/index-BDvdVJAX.js","assets/index-DTQWsA6S.css","assets/three.module-BDM8IASu.js","assets/casal-Db3l_zuq.js","assets/fases-DitwJtIc.js","assets/game-BPAXdmMC.css"])))=>i.map(i=>d[i]);
import{Br as e,Fr as t,Hr as n,Ir as r,Kr as i,Lr as a,Rr as o,Ur as s,Vr as c,Wr as l,Yr as u,o as d,qr as f,r as p,t as m,zr as h}from"./index-BDvdVJAX.js";import{E as g,a as _,c as v,l as y,n as b,s as ee,x}from"./fases-DitwJtIc.js";import{D as S,J as C,M as te,N as w,R as T,U as E,a as D,b as ne,h as re,i as O,o as ie,u as ae,v as k}from"./efeitos-CVPJxukp.js";import{a as A,c as j,i as M,l as N,n as P,o as F,r as I,s as oe,t as se,u as L}from"./util-C2cHSNQW.js";function R(e=150){let t=document.createElement(`div`);return t.className=`esfera esfera--adormecida`,t.style.setProperty(`--tamanho`,`${e}px`),t.setAttribute(`aria-hidden`,`true`),t.innerHTML=`
    <span class="esfera-halo"></span>
    <span class="esfera-anel"></span>
    <span class="esfera-nucleo"></span>
    <span class="esfera-brilho"></span>`,t}function z(e,t){e.classList.remove(`esfera--adormecida`,`esfera--acordada`,`esfera--falando`),e.classList.add(`esfera--${t}`)}function ce(e,t,n){e.innerHTML=``;let r=j(t).map(t=>{let n=I(`span`,t.pico?`pico`:``);return e.appendChild(n),{span:n,texto:t.texto}}),i=I(`span`,`cursor`);e.appendChild(i);let a=!1;return{pronto:(async()=>{for(let e of r)for(let t=1;t<=e.texto.length;t++){if(!n.ativo)return;if(a||oe()){e.span.textContent=e.texto;break}e.span.textContent=e.texto.slice(0,t);let r=e.texto[t-1];r.trim()&&T(),await new Promise(e=>window.setTimeout(e,/[.,:!?]/.test(r)?160:32))}i.classList.add(`cursor--parado`)})(),pular:()=>a=!0}}var B=[{id:`choro`,emoji:`😭`,nome:`Ruim`},{id:`pipoca`,emoji:`🍿`,nome:`Bom`},{id:`trofeu`,emoji:`🏆`,nome:`Muito bom`}];function V(){let e={titulo:u.sessao.filme,quando:`21 de dezembro de 2026`,foto:`fotos/filmes/08-doutor-destino.webp`,enquadre:`50% 45%`,lembranca:`A equipe completa, finalmente.`,mensagem:u.mensagemHoje,cores:[`#04110a`,`#2ee57a`]};return[...u.filmes,e]}function H(e,t){if(e<t-1)return!0;let r=new Date(u.sessao.inicio).getTime()+u.sessao.duracaoMin*6e4;return n()>=r}var le=`avaliacoes`;function ue(){try{return JSON.parse(N.ler(le)??`{}`)}catch{return{}}}function U(e){return ue()[e.titulo]??{}}var de=e=>e.toLocaleString(`pt-BR`,{maximumFractionDigits:1}),et=e=>B.find(t=>t.id===e)?.emoji??``;function W(e,t,n,r=``){if(!H(t,n))return`<span class="vg-nselo ${r} vg-nselo-espera" title="Nota depois da sessão"><b>?</b></span>`;let i=U(e);return!i.reacao&&i.nota===void 0?``:`<span class="vg-nselo ${r} ${i.reacao?`vg-nselo-${i.reacao}`:``}">
      ${i.reacao?`<i aria-hidden="true">${et(i.reacao)}</i>`:``}
      ${i.nota===void 0?``:`<b>${de(i.nota)}</b>`}
    </span>`}function tt(e,t,n){let r=document.createElement(`div`);if(r.className=`vg-avaliar`,!H(t,n))return r.classList.add(`vg-avaliar-espera`),r.innerHTML=`
      <span class="vg-nselo vg-nselo-espera vg-nselo-grande"><b>?</b></span>
      <p>A gente ainda não viu este. A nota fica para <b>depois da sessão</b>: volte aqui para preencher.</p>`,r;let i=()=>{let t=U(e);r.innerHTML=`
      <p class="vg-avaliar-titulo">O que a gente achou?</p>
      <div class="vg-reacoes" role="group" aria-label="Reação">
        ${B.map(e=>`
          <button type="button" class="vg-reacao${t.reacao===e.id?` ativa`:``}" data-reacao="${e.id}" aria-pressed="${t.reacao===e.id}">
            <i aria-hidden="true">${e.emoji}</i><span>${A(e.nome)}</span>
          </button>`).join(``)}
      </div>
      <div class="vg-nota">
        <button type="button" class="vg-nota-btn" data-passo="-0.5" aria-label="Diminuir a nota">−</button>
        <div class="vg-nota-valor" aria-live="polite">
          ${t.nota===void 0?`<span>Dar uma nota</span>`:`<b>${de(t.nota)}</b><small>/10</small>`}
        </div>
        <button type="button" class="vg-nota-btn" data-passo="0.5" aria-label="Aumentar a nota">+</button>
      </div>`};return i(),r.addEventListener(`click`,t=>{let n=t.target,r=U(e),a=n.closest(`[data-reacao]`);if(a){let e=a.dataset.reacao;r.reacao=r.reacao===e?void 0:e,S(B.findIndex(t=>t.id===e))}let o=n.closest(`[data-passo]`);if(o){let e=r.nota??(r.reacao===`trofeu`?9:r.reacao===`choro`?4:7);r.nota=r.nota===void 0?e:Math.max(0,Math.min(10,e+Number(o.dataset.passo))),T()}(a||o||n.closest(`.vg-nota-valor`))&&(n.closest(`.vg-nota-valor`)&&r.nota===void 0&&(r.nota=r.reacao===`trofeu`?9:r.reacao===`choro`?4:7,T()),function(e,t){let n=ue();n[e.titulo]=t,N.gravar(le,JSON.stringify(n)),window.dispatchEvent(new CustomEvent(`vg-avaliacao`))}(e,r),i())}),r}function G(e){return e.nota===void 0?e.reacao===`trofeu`?8.99:e.reacao===`pipoca`?6.99:e.reacao===`choro`?2.99:-1:e.nota+(e.reacao===`trofeu`?.01:0)}function nt(){let e=V(),t=e.length,n=e.map((e,n)=>({f:e,i:n,a:U(e),visto:H(n,t)})),r=n.filter(e=>e.visto&&G(e.a)>=0).sort((e,t)=>G(t.a)-G(e.a)),i=n.filter(e=>!r.includes(e)),a=e=>e.foto?`<img src="${A(`/anasaravsmakeup/`+e.foto)}" alt="" loading="lazy" decoding="async">`:``,o=(e,n)=>`
    <li class="vg-rank-item${n!==null&&n<3?` vg-rank-top vg-rank-${n+1}`:``}">
      <span class="vg-rank-pos">${n===null?`–`:`${n+1}º`}</span>
      <span class="vg-rank-capa">${a(e.f)}</span>
      <span class="vg-rank-nome">${A(e.f.titulo)}</span>
      ${W(e.f,e.i,t,`vg-nselo-pequeno`)||`<span class="vg-rank-sem">sem nota</span>`}
    </li>`;return`
    <p class="rotulo">Ranking do casal</p>
    <h2>Os melhores filmes que vimos no cinema</h2>
    ${r.length?`<ol class="vg-rank">${r.map((e,t)=>o(e,t)).join(``)}${i.map(e=>o(e,null)).join(``)}</ol>`:`<p class="vg-linha-intro">Avalie os filmes (toque em cada um) para montar o ranking.</p>
           <ol class="vg-rank">${i.map(e=>o(e,null)).join(``)}</ol>`}`}var rt=`
<svg class="vg-plateia" viewBox="0 0 360 140" aria-hidden="true">
  <!-- fileira de poltronas -->
  <g class="vg-poltronas">
    <rect x="-20" y="92" width="74" height="70" rx="16"/>
    <rect x="62" y="92" width="74" height="70" rx="16"/>
    <rect x="224" y="92" width="74" height="70" rx="16"/>
    <rect x="306" y="92" width="74" height="70" rx="16"/>
  </g>
  <!-- Ana Sara: cabelo preto comprido, cabeça encostada no Pedro -->
  <g class="vg-ana" transform="rotate(9 160 70)">
    <path class="vg-corpo" d="M122 140 C122 108 136 96 160 96 C184 96 198 108 198 140 Z"/>
    <path class="vg-cabelo" d="M139 66 C137 42 151 32 162 32 C175 32 186 43 184 66 C186 86 190 104 186 122 C176 116 168 118 160 118 C152 118 146 116 136 122 C132 104 137 86 139 66 Z"/>
  </g>
  <!-- Pedro: boné azul visto de trás -->
  <g class="vg-pedro">
    <path class="vg-corpo" d="M168 140 C168 106 186 94 212 94 C238 94 256 106 256 140 Z"/>
    <rect class="vg-pescoco" x="203" y="76" width="18" height="22" rx="6"/>
    <ellipse class="vg-orelha vg-pele" cx="192" cy="68" rx="4" ry="7"/>
    <ellipse class="vg-orelha vg-pele" cx="232" cy="68" rx="4" ry="7"/>
    <ellipse class="vg-nuca" cx="212" cy="66" rx="19" ry="21"/>
    <path class="vg-bone" d="M192 64 C192 44 202 36 212 36 C222 36 232 44 232 64 C226 61 219 60 212 60 C205 60 198 61 192 64 Z"/>
    <path class="vg-bone-ajuste" d="M205 62 C207 56 217 56 219 62"/>
  </g>
  <!-- encosto das poltronas deles, na frente -->
  <g class="vg-poltronas vg-poltronas-frente">
    <rect x="126" y="112" width="68" height="50" rx="14"/>
    <rect x="178" y="112" width="68" height="50" rx="14"/>
  </g>
</svg>`,it=e=>`/anasaravsmakeup/`+e.replace(/^\//,``),at=`<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M15.6 8.4l-2.100 5.100-5.100 2.100 2.100-5.100z"/></svg>`;function ot(e,t,n,r,i){let a=I(`button`,`gm-botao`,at);a.type=`button`,a.hidden=!0,a.setAttribute(`aria-label`,`Abrir o guia do multiverso`),e.appendChild(a);let o=null,s=()=>{o&&(o.remove(),o=null,document.removeEventListener(`keydown`,c),document.documentElement.classList.remove(`vg-travar-rolagem`),a.focus({preventScroll:!0}))},c=e=>{e.key===`Escape`&&s()};return a.addEventListener(`click`,()=>{if(o)return;E();let a=n(),l=y(),u=v(),d=I(`div`,`gm-fundo`,`<div class="gm-painel" role="dialog" aria-modal="true" aria-label="Guia do multiverso">
         <button type="button" class="gm-fechar" aria-label="Fechar o guia">✕</button>
         <p class="rotulo">Escolha para onde ir</p>
         <h2>Guia do multiverso</h2>
         <h3>A história</h3>
         <ol class="gm-trilha">
           ${t.map(e=>`<li><button type="button" data-ir="${e.id}" ${e.id===a?`aria-current="step"`:``}>
                 <b>${A(e.nome)}</b><small>${e.id===a?`Você está aqui`:A(e.texto)}</small></button></li>`).join(``)}
         </ol>
         <h3>O jogo</h3>
         ${u.map(e=>`${u.length>1?`<h4>${A(e.nome)} · ${A(e.titulo)}</h4>`:``}
         <ol class="gm-fases">
           ${e.fases.map(({fase:e,def:t})=>{let n=ee(t),r=n||e>l;return`<li><button type="button" data-fase="${e}" ${r?`disabled`:``} style="--cor:#${t.cor.toString(16).padStart(6,`0`)}">
                 <small>${x(e,!0)}</small><b>${A(t.nome)}</b><span>${n?`Em breve`:r?`Trancada`:e<l?`Vencida ✓`:`Jogar`}</span></button></li>`}).join(``)}
         </ol>`).join(``)}
       </div>`);o=d,e.appendChild(d),document.documentElement.classList.add(`vg-travar-rolagem`),document.addEventListener(`keydown`,c),C.fromTo(d,{autoAlpha:0},{autoAlpha:1,duration:M(.25)}),C.fromTo(d.firstElementChild,{y:40},{y:0,duration:M(.45),ease:`power3.out`}),d.querySelector(`.gm-fechar`).focus({preventScroll:!0}),d.addEventListener(`click`,e=>{let t=e.target,n=t.closest(`[data-ir], [data-fase]`);n?(E(),s(),n.dataset.ir?r(n.dataset.ir):i(Number(n.dataset.fase))):(t===d||t.closest(`.gm-fechar`))&&s()})}),{liberar:()=>void(a.hidden=!1),destruir:s}}var K=5;function st(e){let t=new Image,n=e.replace(`<svg `,`<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" `);return t.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(n)}`,t}function ct(e){return new Promise(t=>{let n=I(`div`,`cm-tela`,`<canvas class="cm-canvas"></canvas>
       <div class="cm-placar">
         <span class="cm-cont" data-tipo="pizza">${q}<b>0/${K}</b></span>
         <span class="cm-cont" data-tipo="sorvete">${J}<b>0/${K}</b></span>
       </div>
       <div class="cm-aviso" aria-live="polite"></div>
       <div class="cm-intro">
         <p class="rotulo">Abastecer a missão</p>
         <h2>Capture ${K} pizzas e ${K} sorvetes</h2>
         <p>Arraste o dedo para mover o portal. Cuidado com os <b>spoilers</b>: eles roubam um item.</p>
         <button class="vg-botao" type="button">Começar</button>
       </div>`);document.body.appendChild(n),document.body.classList.add(`sem-rolagem`),C.fromTo(n,{autoAlpha:0},{autoAlpha:1,duration:M(.5)});let r=n.querySelector(`canvas`),i=r.getContext(`2d`),a={pizza:st(q),sorvete:st(J)},o=n.querySelector(`.cm-aviso`),s=0,c=0,l=()=>{let e=Math.min(window.devicePixelRatio||1,2);s=n.clientWidth,c=n.clientHeight,r.width=Math.round(s*e),r.height=Math.round(c*e),r.style.width=`${s}px`,r.style.height=`${c}px`,i.setTransform(e,0,0,e,0,0)};l(),window.addEventListener(`resize`,l);let u={pizza:0,sorvete:0},d=[],f=s/2,p=s/2,m=0,h=!1,g=!1,_=0,v=0,y=0,b=0,ee=()=>c-Math.max(120,c*.16),x=()=>Math.min(150,s*.36),S=e=>{p=Math.max(x()/2,Math.min(s-x()/2,e.clientX))};n.addEventListener(`pointerdown`,S),n.addEventListener(`pointermove`,S);let w=()=>{g=document.visibilityState!==`visible`,v=performance.now()};document.addEventListener(`visibilitychange`,w);let T=()=>{for(let e of[`pizza`,`sorvete`]){let t=n.querySelector(`.cm-cont[data-tipo="${e}"]`);t.querySelector(`b`).textContent=`${u[e]}/${K}`,t.classList.toggle(`cm-cont--ok`,u[e]>=K)}},E=(e,t=!1)=>{o.textContent=e,o.classList.toggle(`cm-aviso--ruim`,t),C.killTweensOf(o),C.fromTo(o,{autoAlpha:0,y:10},{autoAlpha:1,y:0,duration:M(.25)}),C.to(o,{autoAlpha:0,delay:.9,duration:M(.4)})},D=()=>{let e=[`pizza`,`sorvete`].filter(e=>u[e]<K),t=Math.random()<.26||e.length===0?`spoiler`:e[Math.floor(Math.random()*e.length)],n=t===`spoiler`?46:54;d.push({tipo:t,x:n/2+Math.random()*(s-n),y:-n,vel:c*(.28+Math.random()*.14+Math.min(b/60,.12)),giro:(Math.random()-.5)*2.4,angulo:Math.random()*Math.PI,tamanho:n})},re=(e,t)=>{let n=x(),r=n*.3,a=i.createRadialGradient(e,t,4,e,t,n*.75);a.addColorStop(0,m>0?`rgba(200,16,46,0.55)`:`rgba(96,165,250,0.55)`),a.addColorStop(1,`rgba(37,99,235,0)`),i.fillStyle=a,i.beginPath(),i.ellipse(e,t,n*.75,r*1.6,0,0,Math.PI*2),i.fill(),i.lineWidth=3,i.strokeStyle=m>0?`#ff5a6e`:`#93c5fd`,i.beginPath(),i.ellipse(e,t,n/2,r/2,0,0,Math.PI*2),i.stroke(),i.lineWidth=1.5,i.strokeStyle=`rgba(248,250,252,0.7)`,i.beginPath(),i.ellipse(e,t,n/2-8,r/2-4,0,b*3,b*3+Math.PI*1.2),i.stroke()},O=e=>{let t=e.tamanho;i.fillStyle=`#1b1f27`,i.strokeStyle=`#c8102e`,i.lineWidth=2,i.beginPath(),i.roundRect(-t/2,-t*.36,t,t*.72,6),i.fill(),i.stroke(),i.fillStyle=`#ff5a6e`,i.font=`600 9px "IBM Plex Mono", monospace`,i.textAlign=`center`,i.textBaseline=`middle`,i.fillText(`SPOILER`,0,0)},ie=async()=>{h=!1,E(`Missão abastecida!`),await new Promise(e=>window.setTimeout(e,1100)),await C.to(n,{autoAlpha:0,duration:M(.5)}),A(),t()},k=e=>{if(y=requestAnimationFrame(k),g)return;let t=Math.min((e-v)/1e3,.05);v=e,b+=t,i.clearRect(0,0,s,c),f+=(p-f)*Math.min(1,t*14),m=Math.max(0,m-t);let n=m>0?Math.sin(b*80)*6*m:0,r=ee();h&&(_-=t)<=0&&(D(),_=.55+Math.random()*.35);for(let e=d.length-1;e>=0;e--){let n=d[e];if(n.y+=n.vel*t,n.angulo+=n.giro*t,h&&Math.abs(n.y-r)<26&&Math.abs(n.x-f)<x()/2){if(d.splice(e,1),n.tipo===`spoiler`){m=.5,ne();let e=u.pizza>=u.sorvete?`pizza`:`sorvete`;u[e]>0&&u[e]<K&&u[e]--,E(`Spoiler! Perdeu um item`,!0)}else u[n.tipo]=Math.min(K,u[n.tipo]+1),te(),E(n.tipo===`pizza`?`+1 pizza`:`+1 sorvete`);T(),u.pizza>=K&&u.sorvete>=K&&(ae(),ie())}else n.y>c+n.tamanho?d.splice(e,1):(i.save(),i.translate(n.x,n.y),i.rotate(n.tipo===`spoiler`?n.angulo*.3:n.angulo),n.tipo===`spoiler`?O(n):i.drawImage(a[n.tipo],-n.tamanho/2,-n.tamanho/2,n.tamanho,n.tamanho),i.restore())}re(f+n,r)},A=()=>{cancelAnimationFrame(y),window.removeEventListener(`resize`,l),document.removeEventListener(`visibilitychange`,w),document.body.classList.remove(`sem-rolagem`),n.remove()};e.adicionar(A),v=performance.now(),y=requestAnimationFrame(k);let j=n.querySelector(`.cm-intro`);j.querySelector(`button`).addEventListener(`click`,async e=>{e.stopPropagation(),await C.to(j,{autoAlpha:0,scale:.96,duration:M(.35)}),j.remove(),h=!0,_=.3},{once:!0})})}var q=`
<svg viewBox="0 0 64 64" aria-hidden="true">
  <path d="M8 14 Q32 2 56 14 L33 58 Q32 60 31 58 Z" fill="#f2c46d"/>
  <path d="M8 14 Q32 2 56 14 L53 20 Q32 9 11 20 Z" fill="#c98a3c"/>
  <path d="M13 21 Q32 12 51 21 L33 55 Q32 57 31 55 Z" fill="#f4d58a"/>
  <circle cx="27" cy="25" r="4.2" fill="#c8102e"/>
  <circle cx="38" cy="29" r="3.8" fill="#c8102e"/>
  <circle cx="31" cy="39" r="3.4" fill="#c8102e"/>
  <circle cx="33" cy="48" r="2.4" fill="#c8102e"/>
</svg>`,J=`
<svg viewBox="0 0 64 64" aria-hidden="true">
  <path d="M20 30 L32 60 L44 30 Z" fill="#d9a05b"/>
  <path d="M22 34 L42 34 M24 40 L40 40 M27 47 L37 47 M26 31 L38 55 M38 31 L26 55" stroke="#b97c3d" stroke-width="1.6" fill="none"/>
  <circle cx="25" cy="25" r="10" fill="#fbcfe8"/>
  <circle cx="39" cy="25" r="10" fill="#fef3c7"/>
  <circle cx="32" cy="15" r="10" fill="#f9a8d4"/>
  <circle cx="29" cy="11" r="2.6" fill="#fff" opacity=".7"/>
</svg>`,lt={pizza:q,sorvete:J};function ut(e){return e?A(e):`<em>a revelar</em>`}function dt(){let e=new Date(u.sessao.inicio);return{data:new Intl.DateTimeFormat(`pt-BR`,{day:`2-digit`,month:`short`,year:`numeric`,timeZone:`America/Fortaleza`}).format(e).replace(/\./g,``).replace(/ de /g,` `).toUpperCase(),hora:new Intl.DateTimeFormat(`pt-BR`,{hour:`2-digit`,minute:`2-digit`,timeZone:`America/Fortaleza`}).format(e)}}function en(e,t){let n=u.sessao,{data:r,hora:a}=dt(),o=u.cardapio.map(t=>`
      <li class="vg-item ${e?`vg-item--ok`:``}" data-item="${t.id}">
        <span class="vg-item-icone">${lt[t.id]??``}</span>
        <span class="vg-item-texto"><b>${A(t.nome)}</b><small>${A(t.lugar)}</small></span>
        <span class="vg-item-check" aria-label="${e?`garantido`:`pendente`}"></span>
      </li>`).join(``);return I(`article`,`vg-ingresso`,`<div class="vg-ingresso-topo">
       <p class="rotulo">Convite · Sessão especial</p>
       <h2 class="vg-ingresso-titulo">${A(n.filme)}</h2>
       <p class="vg-ingresso-sub">${A(n.formato)} · Temporada, episódio 01</p>
       <dl class="vg-dados">
         <div><dt>Data</dt><dd>${r}</dd></div>
         <div><dt>Horário</dt><dd>${a}</dd></div>
         <div><dt>Cinema</dt><dd>${ut(n.cinema)}</dd></div>
         <div><dt>Sala</dt><dd>${ut(n.sala)}</dd></div>
         <div class="vg-dados-largo"><dt>Poltronas</dt><dd>${ut(n.poltronas)}</dd></div>
         <div class="vg-dados-largo"><dt>Agentes</dt><dd>${A(i)} + ${A(f)}</dd></div>
       </dl>
     </div>
     <div class="vg-picote" aria-hidden="true"></div>
     <div class="vg-ingresso-base">
       <p class="rotulo">Abastecimento da missão</p>
       <ul class="vg-itens">${o}</ul>
       <div class="vg-codigo">${h}<span>M.B.L. · 2112 · 2026</span></div>
     </div>
     <div class="vg-carimbo ${t?`vg-carimbo--visivel`:``}" aria-hidden="${t?`false`:`true`}">Missão<br>aceita</div>`)}var tn=e=>`/anasaravsmakeup/`+e.replace(/^\//,``);function nn(e,t=`lazy`){if(!e.foto)return`<span class="vg-foto-vazia">${h}</span>`;let n=e.enquadre?` style="object-position:${A(e.enquadre)}"`:``;return`<img src="${A(tn(e.foto))}" alt="" loading="${t}" decoding="async"${n}>`}function rn(e){return e.cores?` style="background:linear-gradient(135deg, ${e.cores[0]}, ${e.cores[1]})"`:``}function an(e,t,n,r){let i=String(t+1).padStart(2,`0`);return`
    <li class="vg-universo ${n?`vg-universo--atual`:``}">
      <span class="vg-no" aria-hidden="true"></span>
      <button class="vg-universo-cartao" type="button" data-filme="${t}" aria-label="Abrir a mensagem de ${A(e.titulo)}">
        <div class="vg-universo-foto${e.foto?` vg-com-poster`:``}"${rn(e)}>${nn(e)}<span class="vg-universo-selo" data-selo="${t}">${W(e,t,r,`vg-nselo-cartao`)}</span></div>
        <div class="vg-universo-texto">
          <p class="rotulo">${n?`Universo atual · Hoje`:`Universo ${i}`}</p>
          <h3>${A(e.titulo)}</h3>
          <p class="vg-quando">${A(e.quando)}</p>
          ${e.lembranca?`<p class="vg-lembranca">${A(e.lembranca)}</p>`:``}
          <span class="vg-abrir-msg">Ler a mensagem e avaliar <span aria-hidden="true">›</span></span>
        </div>
      </button>
    </li>`}function on(e,t,n,r){let i=e.mensagem?.length?e.mensagem:[`Em breve.`],a=I(`div`,`vg-msg`,`<div class="vg-msg-fundo"></div>
     <article class="vg-msg-folha" role="dialog" aria-modal="true" aria-label="${A(e.titulo)}">
       <button class="vg-msg-fechar" type="button" aria-label="Fechar">✕</button>
       <div class="vg-msg-poster"${rn(e)}>${nn(e,`eager`)}</div>
       <div class="vg-msg-corpo">
         <p class="rotulo">${A(t)}</p>
         <h3>${A(e.titulo)}</h3>
         <p class="vg-quando">${A(e.quando)}</p>
         <div class="vg-msg-texto">${i.map(e=>`<p>${A(e)}</p>`).join(``)}</div>
         <p class="vg-msg-assinatura">${A(u.carta.assinatura)}</p>
         <div class="vg-msg-avaliar"></div>
       </div>
     </article>`);a.querySelector(`.vg-msg-avaliar`).appendChild(tt(e,n,r)),document.body.appendChild(a),document.documentElement.classList.add(`vg-travar-rolagem`);let o=a.querySelector(`.vg-msg-folha`),s=a.querySelector(`.vg-msg-fundo`);D(),C.fromTo(s,{autoAlpha:0},{autoAlpha:1,duration:M(.4)}),C.fromTo(o,{y:60,autoAlpha:0},{y:0,autoAlpha:1,duration:M(.6),ease:`power3.out`});let c=!1,l=()=>{c||(c=!0,document.removeEventListener(`keydown`,d),E(),C.to(s,{autoAlpha:0,duration:M(.3)}),C.to(o,{y:40,autoAlpha:0,duration:M(.35),ease:`power2.in`,onComplete:()=>{a.remove(),document.documentElement.classList.remove(`vg-travar-rolagem`)}}))},d=e=>{e.key===`Escape`&&l()};document.addEventListener(`keydown`,d),s.addEventListener(`click`,l),a.querySelector(`.vg-msg-fechar`).addEventListener(`click`,l),a.querySelector(`.vg-msg-fechar`).focus({preventScroll:!0})}async function sn(e){await(await m(()=>import(`./game-b8uiTrjT.js`).then(e=>e.t),__vite__mapDeps([0,1,2,3,4,5,6,7]))).abrirJogo(e),d(`protocolo`)}var cn=()=>l(u.missaoFinalLiberaEm).total<=0;async function ln(t,r,i){let a=I(`section`,`vg-cena vg-cena-missao`,`<div class="vg-esfera-lugar vg-esfera-pequena"></div>
     <p class="rotulo">Cena pós-créditos</p>
     <h2 class="vg-missao-titulo">Missão final: O Destino</h2>
     <p class="vg-missao-texto">Uma força quer separar vocês dois pelo multiverso. Uma equipe de heróis está pronta para ajudar.</p>
     <div class="vg-bloco vg-bloco-sessao">
       <p class="rotulo" data-sessao-rotulo></p>
       <div class="contagem" data-sessao-contagem></div>
       <p class="vg-bloco-texto" data-sessao-texto></p>
     </div>
     <div class="vg-bloco vg-bloco-trava">
       <p class="rotulo" data-trava-rotulo>${e} A batalha libera em</p>
       <div class="contagem" data-trava-contagem></div>
       <p class="vg-bloco-texto" data-trava-texto></p>
       <button class="vg-botao vg-abrir-jogo" type="button" hidden>Começar a batalha</button>
     </div>
     <button class="vg-botao vg-botao-secundario" type="button">Ver o episódio</button>`),o=R(92);z(o,`acordada`),a.querySelector(`.vg-esfera-lugar`).appendChild(o),await L(t,a);let c=()=>{let e=function(){let e=Date.parse(u.sessao.inicio),t=e+u.sessao.duracaoMin*6e4,r=n();return r<e?{rotulo:`A sessão começa em`,texto:``,contagem:s(l(u.sessao.inicio))}:r<t?{rotulo:`Missão em andamento`,texto:`Celular no bolso, pipoca na mão. A equipe está em campo.`,contagem:null}:{rotulo:`Missão no cinema`,texto:`Cumprida. Agora começa a última batalha.`,contagem:null}}();a.querySelector(`[data-sessao-rotulo]`).textContent=e.rotulo;let t=a.querySelector(`[data-sessao-contagem]`);t.hidden=!e.contagem,e.contagem&&(t.innerHTML=e.contagem);let r=a.querySelector(`[data-sessao-texto]`);r.textContent=e.texto,r.hidden=!e.texto;let i=l(u.missaoFinalLiberaEm),o=a.querySelector(`[data-trava-contagem]`),c=a.querySelector(`[data-trava-texto]`);i.total>0?(o.hidden=!1,o.innerHTML=s(i),c.textContent=`Depois da sessão, volte aqui.`):(o.hidden=!0,a.querySelector(`[data-trava-rotulo]`).textContent=`A batalha está liberada`,a.querySelector(`.vg-bloco-trava`).classList.add(`vg-bloco-liberado`),c.textContent=`Escolha a equipe e enfrente O Destino.`,a.querySelector(`.vg-abrir-jogo`).hidden=!1)};c();let d=window.setInterval(c,1e3);r.adicionar(()=>window.clearInterval(d)),a.querySelector(`.vg-botao-secundario`).addEventListener(`click`,i);let f=a.querySelector(`.vg-abrir-jogo`);f.addEventListener(`click`,async()=>{f.disabled=!0,f.textContent=`Carregando…`;try{await sn()}finally{f.disabled=!1,f.textContent=`Começar a batalha`}})}var Y=`#f3d3bd`,X=`#c99a74`;function Z(e={}){let t=e.vestido??`#2f6fd6`,n=e.camisa??`#f4f4f5`,r=e.short??`#2f6fd6`,i=e.cabeloAna??`#111114`,a=e.cabeloPedro??`#2a1d17`,o=[[-12,-10],[-5,-15],[3,-16],[11,-12],[15,-5],[-15,-3],[-8,-8],[7,-8]].map(([e,t])=>`<circle cx="${175+e}" cy="${150+t}" r="7" fill="${a}"/>`).join(``);return`
  <g transform="translate(0 ${-(e.subir??0)})">
    <ellipse cx="150" cy="248" rx="58" ry="6" fill="rgba(0,0,0,.22)"/>
    <!-- Ana: cabelo comprido atrás -->
    <path d="M107 150 q0-26 18-26 q18 0 18 26 l3 52 q-21 8-42 0 z" fill="${i}"/>
    <!-- pernas -->
    <rect x="117" y="214" width="6" height="30" rx="3" fill="${Y}"/>
    <rect x="128" y="214" width="6" height="30" rx="3" fill="${Y}"/>
    <rect x="114" y="242" width="11" height="5" rx="2.5" fill="#f4f4f5"/>
    <rect x="126" y="242" width="11" height="5" rx="2.5" fill="#f4f4f5"/>
    <!-- vestido -->
    <path d="M114 168 h22 l12 50 h-46 z" fill="${t}"/>
    <rect x="113" y="185" width="24" height="3" fill="rgba(255,255,255,.55)"/>
    <!-- braço de fora -->
    <rect x="104" y="170" width="7" height="30" rx="3.5" fill="${Y}" transform="rotate(10 107 170)"/>
    <!-- braço de mãos dadas -->
    <rect x="136" y="172" width="7" height="27" rx="3.5" fill="${Y}" transform="rotate(-38 139 172)"/>
    <!-- cabeça -->
    <circle cx="125" cy="150" r="17" fill="${Y}"/>
    <path d="M108 148 q2-20 17-20 q15 0 17 20 q-6-9-17-11 q-11 2-17 11 z" fill="${i}"/>
    <circle cx="119" cy="152" r="2.2" fill="#1b1b1f"/><circle cx="131" cy="152" r="2.2" fill="#1b1b1f"/>
    <circle cx="115" cy="158" r="3" fill="#f2a0a0" opacity=".7"/><circle cx="135" cy="158" r="3" fill="#f2a0a0" opacity=".7"/>
    <path d="M121 160 q4 3 8 0" stroke="#b5535c" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    ${e.extraAna??``}

    <!-- Pedro: pernas e chinelo -->
    <rect x="167" y="214" width="7" height="30" rx="3.5" fill="${X}"/>
    <rect x="178" y="214" width="7" height="30" rx="3.5" fill="${X}"/>
    <rect x="164" y="243" width="12" height="4" rx="2" fill="#f4f4f5"/>
    <rect x="176" y="243" width="12" height="4" rx="2" fill="#f4f4f5"/>
    <!-- short e camiseta -->
    <rect x="163" y="200" width="26" height="20" rx="3" fill="${r}"/>
    <rect x="161" y="167" width="30" height="37" rx="6" fill="${n}"/>
    <!-- braços -->
    <rect x="191" y="170" width="8" height="30" rx="4" fill="${X}" transform="rotate(-10 195 170)"/>
    <rect x="157" y="172" width="8" height="27" rx="4" fill="${X}" transform="rotate(38 161 172)"/>
    <rect x="193" y="192" width="9" height="5" rx="2" fill="#c3c8cf" transform="rotate(-10 195 170)"/>
    <!-- mãos dadas -->
    <circle cx="150" cy="193" r="6" fill="${X}"/>
    <!-- cabeça -->
    <circle cx="175" cy="150" r="17" fill="${X}"/>
    ${o}
    <circle cx="169" cy="152" r="2.2" fill="#1b1b1f"/><circle cx="181" cy="152" r="2.2" fill="#1b1b1f"/>
    <circle cx="165" cy="158" r="3" fill="#f2a0a0" opacity=".6"/><circle cx="185" cy="158" r="3" fill="#f2a0a0" opacity=".6"/>
    <path d="M171 160 q4 3 8 0" stroke="#8a4a3c" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    ${e.extraPedro??``}

    <!-- coração entre os dois -->
    <g transform="translate(0 -14)"><path class="vu-coracao" d="M150 122 c-6-8-18-4-14 5 c2 5 14 12 14 12 s12-7 14-12 c4-9-8-13-14-5 z" fill="#ff4d6d"/></g>
  </g>`}var un=(e,t=`#fff`,n=1)=>Array.from({length:e},(e,r)=>`<circle cx="${(r*73+n*37)%300}" cy="${(r*151+n*59)%230}" r="${r*7%3*.5+.6}" fill="${t}" opacity="${.4+r*13%6/10}"/>`).join(``),Q=[{nome:`No espaço`,texto:`A gente flutuando de mãos dadas entre os planetas, sem pressa de voltar.`,cor:`#7c3aed`,svg:`
      <rect width="300" height="300" fill="#140a2e"/>
      ${un(60,`#fff`,3)}
      <circle cx="235" cy="70" r="30" fill="#f59e0b"/>
      <ellipse cx="235" cy="70" rx="50" ry="10" fill="none" stroke="#fde68a" stroke-width="4" transform="rotate(-18 235 70)"/>
      <circle cx="55" cy="235" r="60" fill="#3b2a7a"/>
      ${Z({subir:30,vestido:`#e5e7eb`,camisa:`#e5e7eb`,short:`#9ca3af`,extraAna:`<circle cx="125" cy="148" r="25" fill="rgba(186,230,253,.25)" stroke="#bae6fd" stroke-width="2"/>`,extraPedro:`<circle cx="175" cy="148" r="25" fill="rgba(186,230,253,.25)" stroke="#bae6fd" stroke-width="2"/>`})}`},{nome:`Num reino distante`,texto:`Você de coroa, eu de capa. E o castelo inteiro sabendo que eu sou seu.`,cor:`#f59e0b`,svg:`
      <defs><linearGradient id="vu-reino" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f97316"/><stop offset="1" stop-color="#fcd34d"/></linearGradient></defs>
      <rect width="300" height="300" fill="url(#vu-reino)"/>
      <path d="M20 250 V120 h16 v-14 h10 v14 h12 v-14 h10 v14 h16 V250 Z M200 250 V100 h14 v-16 h10 v16 h12 v-16 h10 v16 h14 V250 Z M84 250 V160 h116 V250 Z" fill="#7c2d12" opacity=".55"/>
      <path d="M126 250 v-40 q16-20 32 0 v40 z" fill="#431407" opacity=".5"/>
      <rect y="248" width="300" height="52" fill="#65a30d"/>
      ${Z({vestido:`#7c3aed`,camisa:`#1e3a8a`,short:`#1e3a8a`,extraAna:`<path d="M112 131 l4 -10 l5 7 l4 -9 l4 9 l5 -7 l4 10 z" fill="#facc15" stroke="#b45309" stroke-width="1"/>`,extraPedro:`<path d="M161 168 h30 l8 52 h-46 z" fill="#b91c1c" opacity=".85"/>`})}`},{nome:`No velho oeste`,texto:`Um pôr do sol no deserto, eu de chapéu, e você roubando o meu coração (de novo).`,cor:`#ea580c`,svg:`
      <rect width="300" height="300" fill="#fdba74"/>
      <circle cx="150" cy="210" r="70" fill="#fb923c"/>
      <rect y="230" width="300" height="70" fill="#d97706"/>
      <path d="M40 240 v-45 q0-8 7-8 q7 0 7 8 v45 z M30 215 q-8 0-8-10 v-8 q0-5 4-5 q4 0 4 5 v10 h10 v8 z M64 210 h-10 v-8 h6 v-8 q0-5 4-5 q4 0 4 5 v8 q0 8-4 8 z" fill="#15803d"/>
      <path d="M250 240 v-30 q0-6 5-6 q5 0 5 6 v30 z" fill="#15803d"/>
      ${Z({vestido:`#be123c`,camisa:`#fef3c7`,short:`#78350f`,extraPedro:`<ellipse cx="175" cy="134" rx="25" ry="5" fill="#78350f"/><path d="M162 134 q0-16 13-16 q13 0 13 16 z" fill="#92400e"/>`})}`},{nome:`No fundo do mar`,texto:`Onde o barulho do mundo não chega, só as bolhas e você rindo.`,cor:`#06b6d4`,svg:`
      <defs><linearGradient id="vu-mar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0891b2"/><stop offset="1" stop-color="#0c4a6e"/></linearGradient></defs>
      <rect width="300" height="300" fill="url(#vu-mar)"/>
      <path d="M0 0 l60 300 h-20 z M120 0 l30 300 h-14 z M220 0 l-10 300 h-16 z" fill="rgba(255,255,255,.07)"/>
      ${Array.from({length:14},(e,t)=>`<circle class="vu-bolha" cx="${t*47%280+10}" cy="${t*83%220+20}" r="${2+t%4}" fill="none" stroke="rgba(255,255,255,.6)" stroke-width="1.2"/>`).join(``)}
      <path d="M30 250 q-10-30 0-60 q10-30 0-60" stroke="#16a34a" stroke-width="7" fill="none" stroke-linecap="round"/>
      <path d="M270 250 q10-25 0-50 q-10-25 0-50" stroke="#15803d" stroke-width="7" fill="none" stroke-linecap="round"/>
      <path d="M230 90 q15-12 30 0 q-15 12-30 0 z M260 90 l10-8 v16 z" fill="#facc15"/>
      <rect y="246" width="300" height="54" fill="#e7d3a3"/>
      ${Z({subir:8})}`},{nome:`Numa história em quadrinhos`,texto:`Desenhados à mão, quadro a quadro. Em todo quadro, a gente junto.`,cor:`#ef4444`,svg:`
      <defs><pattern id="vu-pontos" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r="2.2" fill="#f59e0b"/></pattern></defs>
      <rect width="300" height="300" fill="#fde047"/>
      <rect width="300" height="300" fill="url(#vu-pontos)" opacity=".6"/>
      <path d="M150 40 l18 30 l34-14 l-10 34 l36 10 l-32 18 l20 30 l-36-6 l-6 36 l-24-28 l-24 28 l-6-36 l-36 6 l20-30 l-32-18 l36-10 l-10-34 l34 14 z" fill="#ef4444" stroke="#111" stroke-width="3"/>
      <rect x="6" y="6" width="288" height="288" fill="none" stroke="#111" stroke-width="6"/>
      <rect y="248" width="300" height="52" fill="#38bdf8"/>
      ${Z({})}`},{nome:`Numa cidade do futuro`,texto:`Carros voando, luzes neon, e eu ainda achando você a coisa mais bonita da cidade.`,cor:`#ec4899`,svg:`
      <rect width="300" height="300" fill="#0f0a1f"/>
      ${un(25,`#f0abfc`,7)}
      <circle cx="150" cy="120" r="70" fill="#be185d" opacity=".55"/>
      <path d="M0 250 V170 h30 V130 h26 v40 h20 V100 h34 v150 Z M190 250 V90 h30 v60 h24 V120 h30 v40 h26 V250 Z" fill="#1e1b4b"/>
      ${Array.from({length:22},(e,t)=>`<rect x="${t*41%290+4}" y="${t*29%120+110}" width="5" height="3" fill="${t%2?`#22d3ee`:`#f472b6`}"/>`).join(``)}
      <path d="M60 60 h30 q5 0 5 5 h-40 q0-5 5-5 z" fill="#22d3ee"/>
      <rect y="248" width="300" height="52" fill="#312e81"/>
      <rect y="248" width="300" height="2" fill="#22d3ee"/>
      ${Z({camisa:`#0f172a`,vestido:`#db2777`,short:`#1e293b`})}`},{nome:`No universo do nosso casamento`,texto:`O sonho que eu mais tenho. Você de branco, vindo na minha direção.`,cor:`#fda4af`,svg:`
      <rect width="300" height="300" fill="#fff1f2"/>
      <path d="M70 250 V110 q80-90 160 0 V250" fill="none" stroke="#fecdd3" stroke-width="16"/>
      ${Array.from({length:16},(e,t)=>`<circle cx="${70+t*10.6}" cy="${110-Math.sin(t/15*Math.PI)*68}" r="7" fill="${t%3?`#fda4af`:`#ffffff`}"/>`).join(``)}
      ${Array.from({length:18},(e,t)=>`<circle class="vu-petala" cx="${t*53%290+5}" cy="${t*37%200+20}" r="3" fill="#fb7185" opacity=".6"/>`).join(``)}
      <rect y="248" width="300" height="52" fill="#fecdd3"/>
      ${Z({vestido:`#ffffff`,camisa:`#111827`,short:`#111827`,extraAna:`<path d="M110 134 q15-14 30 0 l10 70 q-25 8-50 0 z" fill="rgba(255,255,255,.75)"/><circle cx="125" cy="131" r="3" fill="#fda4af"/>`,extraPedro:`<path d="M175 168 l-4 8 l4 18 l4-18 z" fill="#be123c"/>`})}`},{nome:`Daqui a sessenta anos`,texto:`Cabelos brancos, mãos enrugadas, as mesmas mãos dadas. Ainda apaixonados.`,cor:`#a3e635`,svg:`
      <rect width="300" height="300" fill="#ecfccb"/>
      <circle cx="240" cy="60" r="24" fill="#fde047"/>
      <circle cx="40" cy="150" r="45" fill="#84cc16"/><rect x="36" y="170" width="8" height="80" fill="#713f12"/>
      <circle cx="265" cy="165" r="35" fill="#65a30d"/><rect x="261" y="185" width="8" height="65" fill="#713f12"/>
      <rect y="248" width="300" height="52" fill="#a3e635"/>
      ${Z({cabeloAna:`#d4d4d8`,cabeloPedro:`#e5e7eb`,vestido:`#60a5fa`,camisa:`#fef9c3`,short:`#78716c`,extraPedro:`<path d="M203 196 v50" stroke="#78350f" stroke-width="3"/><path d="M196 196 q7-8 7 0" stroke="#78350f" stroke-width="3" fill="none"/><rect x="164" y="147" width="10" height="6" rx="3" fill="none" stroke="#334155" stroke-width="1.3"/><rect x="176" y="147" width="10" height="6" rx="3" fill="none" stroke="#334155" stroke-width="1.3"/>`})}`}],dn=`/anasaravsmakeup/assets/destino-BzfRiVJn.webp`,er={abertura:async function(e,n){let i=I(`section`,`vg-cena vg-abertura`,`<p class="rotulo vg-hud"><span class="vg-ponto"></span>Canal seguro · 21.12.2026</p>
     <div class="vg-esfera-lugar"></div>
     <div class="vg-portao">
       <p class="vg-sinal">Sinal detectado</p>
       <button class="vg-botao" type="button">Reativar protocolo</button>
       <p class="vg-dica">Com som fica melhor, mas funciona no silencioso.</p>
     </div>
     <div class="vg-dialogo" hidden>
       <p class="vg-fala" aria-live="polite"></p>
       <p class="vg-avancar rotulo">Toque para continuar</p>
       <div class="vg-pontos"></div>
     </div>`),s=R(168);i.querySelector(`.vg-esfera-lugar`).appendChild(s),await L(e,i);let c=i.querySelector(`.vg-botao`);await P(c),t(),re(),d(`protocolo`);let l=u.falas.map(e=>e.audio).filter(e=>!!e);a(l),n.adicionar(r);let f=i.querySelector(`.vg-portao`);await C.to(f,{autoAlpha:0,y:12,duration:M(.4)}),f.remove(),z(s,`acordada`),await C.fromTo(s,{scale:.85},{scale:1,duration:M(1.4),ease:`elastic.out(1, 0.5)`});let p=i.querySelector(`.vg-dialogo`),m=i.querySelector(`.vg-fala`),h=i.querySelector(`.vg-avancar`),g=i.querySelector(`.vg-pontos`);g.innerHTML=u.falas.map(()=>`<span></span>`).join(``),p.hidden=!1,C.fromTo(p,{autoAlpha:0},{autoAlpha:1,duration:M(.6)});for(let e=0;e<u.falas.length;e++){if(!n.ativo)return;let t=u.falas[e];g.children[e]?.classList.add(`ativo`),h.style.opacity=`0`,z(s,`falando`);let a=ce(m,t.texto,n),c=()=>a.pular();i.addEventListener(`click`,c),await Promise.all([a.pronto,t.audio?o(t.audio):Promise.resolve()]),i.removeEventListener(`click`,c),z(s,`acordada`),await F(250),h.style.opacity=`1`,await P(i,O),r()}z(s,`acordada`)},ingresso:async function(e,t){let n=I(`section`,`vg-cena vg-cena-ingresso`,`<p class="rotulo vg-hud">Credencial liberada</p>
     <div class="vg-ingresso-lugar"></div>
     <div class="vg-acoes">
       <button class="vg-botao" type="button" data-acao="aceitar">Aceitar missão</button>
     </div>`),r=en(!1,!1);n.querySelector(`.vg-ingresso-lugar`).appendChild(r),await L(e,n),C.fromTo(r,{rotateX:18,y:40,transformPerspective:900},{rotateX:0,y:0,duration:M(1.2),ease:`power3.out`});let i=n.querySelector(`.vg-acoes`);await P(i.querySelector(`[data-acao="aceitar"]`));let a=r.querySelector(`.vg-carimbo`);if(a.classList.add(`vg-carimbo--visivel`),await C.fromTo(a,{scale:2.2,autoAlpha:0,rotate:-24},{scale:1,autoAlpha:1,rotate:-12,duration:M(.45),ease:`power4.in`}),ie(),C.fromTo(r,{x:-3},{x:0,duration:M(.4),ease:`elastic.out(1.2, 0.3)`}),N.gravar(`aceita`),i.innerHTML=`
    <p class="vg-instrucao">Falta uma coisa: nenhuma missão começa de estômago vazio.</p>
    <button class="vg-botao" type="button" data-acao="abastecer">Abastecer a missão</button>`,C.fromTo(i,{autoAlpha:0,y:10},{autoAlpha:1,y:0,duration:M(.5)}),await P(i.querySelector(`[data-acao="abastecer"]`)),d(`batalha`),p(0),await ct(t),d(`protocolo`),!t.ativo)return;N.gravar(`abastecida`),window.scrollTo(0,0),i.innerHTML=``;let o=0;for(let e of r.querySelectorAll(`.vg-item`))await F(350),e.classList.add(`vg-item--ok`),S(o++),C.fromTo(e.querySelector(`.vg-item-icone`),{scale:.4},{scale:1,duration:M(.7),ease:`back.out(2.4)`});await F(300),ae(),await F(200),i.innerHTML=`
    <p class="vg-instrucao">Ingresso completo. Missão abastecida.</p>
    <button class="vg-botao" type="button" data-acao="seguir">Continuar</button>`,C.fromTo(i,{autoAlpha:0,y:10},{autoAlpha:1,y:0,duration:M(.5)}),await P(i.querySelector(`[data-acao="seguir"]`))},carta:async function(e,t){let n=u.carta,r=I(`section`,`vg-cena vg-cena-carta`,`<div class="vg-portal" aria-hidden="true"><span></span><span></span><span></span></div>
     <p class="rotulo vg-hud">Transmissão de outro universo</p>
     <button class="vg-envelope" type="button" aria-label="Abrir a carta">
       <span class="vg-envelope-fundo"></span>
       <span class="vg-envelope-papel"></span>
       <span class="vg-envelope-frente"></span>
       <span class="vg-envelope-aba"></span>
       <span class="vg-selo">${h}</span>
     </button>
     <p class="vg-dica vg-dica-envelope">Toque no envelope para abrir</p>
     <article class="vg-carta" hidden>
       <p class="vg-carta-saudacao">${A(n.saudacao)}</p>
       ${n.paragrafos.map(e=>`<p>${A(e)}</p>`).join(``)}
       <p class="vg-carta-assinatura">${A(n.assinatura)}</p>
       <button class="vg-botao" type="button">Continuar</button>
     </article>`);await L(e,r);let i=r.querySelector(`.vg-envelope`);C.fromTo(i,{y:30,rotate:-4},{y:0,rotate:0,duration:M(1.4),ease:`power3.out`});let a=C.to(i,{y:-8,duration:M(2.4)||.01,ease:`sine.inOut`,yoyo:!0,repeat:-1,delay:M(1.4)});t.adicionar(()=>a.kill()),await P(i,k),a.kill(),i.disabled=!0,r.querySelector(`.vg-dica-envelope`)?.remove();let o=C.timeline();o.to(i,{y:0,rotate:0,duration:M(.3)}).to(i.querySelector(`.vg-selo`),{scale:0,autoAlpha:0,duration:M(.3)}).to(i.querySelector(`.vg-envelope-aba`),{rotateX:180,duration:M(.7),ease:`power2.inOut`},`<0.1`).to(i.querySelector(`.vg-envelope-papel`),{yPercent:-55,duration:M(.8),ease:`power3.out`}).to(i,{autoAlpha:0,scale:1.08,duration:M(.6)},`+=0.2`),await o,i.remove();let s=r.querySelector(`.vg-carta`);s.hidden=!1,await C.fromTo(s,{autoAlpha:0,y:30},{autoAlpha:1,y:0,duration:M(.9),ease:`power3.out`}),C.fromTo(s.querySelectorAll(`p`),{autoAlpha:0,y:8},{autoAlpha:1,y:0,duration:M(.8),stagger:M(.35)}),await P(s.querySelector(`.vg-botao`))},universos:async function(e,t){let n=Q.length,r=I(`section`,`vg-cena vu-cena`,`<p class="rotulo vg-hud">Em todos os universos</p>
     <p class="vu-citacao">“Os meus sonhos são breves relances dessas vidas.”</p>
     <div class="vu-portal" role="img" aria-live="polite">
       <span class="vu-anel"></span><span class="vu-anel vu-anel-2"></span>
       <div class="vu-janela"></div>
     </div>
     <div class="vu-legenda">
       <p class="vu-numero"></p>
       <h2 class="vu-nome"></h2>
       <p class="vu-texto"></p>
     </div>
     <div class="vu-pontos" aria-hidden="true">${Q.map(()=>`<i></i>`).join(``)}</div>
     <button class="vg-botao vu-proximo" type="button">Abrir o portal</button>`);await L(e,r);let i=r.querySelector(`.vu-portal`),a=r.querySelector(`.vu-janela`),o=r.querySelector(`.vu-numero`),s=r.querySelector(`.vu-nome`),c=r.querySelector(`.vu-texto`),l=[...r.querySelectorAll(`.vu-pontos i`)],u=r.querySelector(`.vu-proximo`),d=r.querySelector(`.vu-legenda`);C.fromTo(i,{scale:.6,autoAlpha:0},{scale:1,autoAlpha:1,duration:M(1.2),ease:`power3.out`});let p=C.to(r.querySelectorAll(`.vu-anel`),{rotate:360,duration:M(18)||.01,ease:`none`,repeat:-1});t.adicionar(()=>p.kill());let m=async e=>{let t=Q[e];i.style.setProperty(`--vu-cor`,t.cor),await C.to([a,d],{autoAlpha:0,scale:.92,duration:M(.35),ease:`power2.in`}),a.innerHTML=`<svg viewBox="0 0 300 300" aria-hidden="true">${t.svg}</svg>`,i.setAttribute(`aria-label`,`${t.nome}: ${t.texto}`),o.textContent=`Universo ${String(e+1).padStart(3,`0`)} de ∞`,s.textContent=t.nome,c.textContent=t.texto,l.forEach((t,n)=>t.classList.toggle(`ativo`,n<=e)),C.fromTo(a,{autoAlpha:0,scale:1.25,rotate:-8},{autoAlpha:1,scale:1,rotate:0,duration:M(.9),ease:`power3.out`}),C.fromTo(d,{autoAlpha:0,y:10},{autoAlpha:1,y:0,scale:1,duration:M(.7),delay:M(.25)})};C.set(d,{autoAlpha:0}),await P(u);for(let e=0;e<n;e++){if(!t.ativo)return;u.disabled=!0,await m(e),u.disabled=!1,u.textContent=e<n-1?`Próximo universo ›`:`E neste universo…`,await P(u)}if(!t.ativo)return;let h=I(`section`,`vg-cena vu-cena vu-final`,`<p class="rotulo vg-hud">Em todos os universos</p>
     <div class="vu-mosaico" aria-hidden="true">
       ${Q.map((e,t)=>`<div class="vu-mini" style="--i:${t};--vu-cor:${e.cor}"><svg viewBox="0 0 300 300">${e.svg}</svg></div>`).join(``)}
       <div class="vu-centro">♥</div>
     </div>
     <h2 class="vu-final-titulo">Em todos eles, eu escolho você.</h2>
     <p class="vu-final-texto">E neste aqui, o mais real de todos, é onde eu mais te amo.</p>
     <p class="vu-final-assinatura">${A(f)}</p>
     <button class="vg-botao" type="button">Continuar</button>`);await L(e,h),C.fromTo(h.querySelectorAll(`.vu-mini`),{autoAlpha:0,scale:.4},{autoAlpha:1,scale:1,duration:M(.7),stagger:M(.12),ease:`back.out(1.6)`}),C.fromTo(h.querySelector(`.vu-centro`),{scale:0},{scale:1,duration:M(.8),delay:M(1),ease:`back.out(2)`}),C.fromTo(h.querySelectorAll(`.vu-final-titulo, .vu-final-texto, .vu-final-assinatura, .vg-botao`),{autoAlpha:0,y:10},{autoAlpha:1,y:0,duration:M(.8),stagger:M(.25),delay:M(1.2)}),await P(h.querySelector(`.vg-botao`))},cinema:async function(e,t){let n=V(),r=n.length,i=N.ler(`cinema`)===`1`,a=I(`section`,`vg-cena vg-cena-cinema`,`<header class="vg-cine-topo">
       <p class="rotulo">Sessão especial</p>
       <h2>Todos os filmes que vimos no cinema nos últimos anos</h2>
     </header>
     <div class="vg-sala">
       <div class="vg-cortina vg-cortina-esq" aria-hidden="true"></div>
       <div class="vg-cortina vg-cortina-dir" aria-hidden="true"></div>
       <div class="vg-tela" role="button" tabindex="0" aria-label="Tela do cinema: toque para começar">
         <div class="vg-mv" aria-hidden="true">
           <span class="vg-mv-giro"></span>
           <span class="vg-mv-aneis"></span>
           <span class="vg-mv-estrelas"></span>
         </div>
         <div class="vg-tela-filme"></div>
         <span class="vg-tela-flash" aria-hidden="true"></span>
         <div class="vg-tela-play">
           <span class="vg-play-icone" aria-hidden="true"></span>
           <small>Toque para começar</small>
         </div>
       </div>
       <div class="vg-feixe" aria-hidden="true"></div>
       ${rt}
     </div>
     <div class="vg-cine-painel">
       <p class="vg-cine-intro">Uma sessão só nossa: os filmes que a gente viu junto, um universo de cada vez.</p>
       ${i?`<button class="vg-link vg-cine-pular" type="button">Pular para a linha do tempo</button>`:``}
     </div>`);await L(e,a);let o=a.querySelector(`.vg-tela`),s=a.querySelector(`.vg-tela-filme`),c=a.querySelector(`.vg-tela-flash`),l=a.querySelector(`.vg-cine-painel`),u=-1,d=!1;return new Promise(e=>{let i=()=>{N.gravar(`cinema`),e()},f=e=>{let[t,n]=e.cores??[`#2ee57a`,`#7c3aed`];o.style.setProperty(`--c1`,t),o.style.setProperty(`--c2`,n)},p=()=>{let e=s.querySelector(`.vg-tela-selo`);e&&u>=0&&(e.innerHTML=W(n[u],u,r,`vg-nselo-tela`))};window.addEventListener(`vg-avaliacao`,p),t.adicionar(()=>window.removeEventListener(`vg-avaliacao`,p));let m=e=>{let t=n[e],i=t.foto?A(it(t.foto)):``;s.innerHTML=i?`<img class="vg-tela-fundo" src="${i}" alt="">
           <img class="vg-tela-poster" src="${i}" alt="Pôster de ${A(t.titulo)}">
           <span class="vg-tela-selo"></span>`:`<span class="vg-tela-selo"></span>`,p();let a=e===r-1;l.innerHTML=`
        <p class="rotulo">Universo ${String(e+1).padStart(2,`0`)} de ${String(r).padStart(2,`0`)}</p>
        <h3 class="vg-cine-titulo">${A(t.titulo)}</h3>
        <p class="vg-quando">${A(t.quando)}</p>
        <div class="vg-cine-avaliar"></div>
        <button class="vg-botao vg-cine-proximo" type="button">${a?`Ver a linha do tempo`:`Próximo filme&nbsp;<span aria-hidden="true">›</span>`}</button>
        <p class="vg-cine-dica">${a?``:`Ou toque na tela.`}</p>`,l.querySelector(`.vg-cine-avaliar`).appendChild(tt(t,e,r)),l.querySelector(`.vg-cine-proximo`).addEventListener(`click`,()=>void h()),C.fromTo(l.children,{autoAlpha:0,y:14},{autoAlpha:1,y:0,duration:M(.5),stagger:M(.05),ease:`power2.out`})},h=async()=>{if(d||!t.ativo)return;if(u===r-1){O(),i();return}d=!0;let e=u+1,p=u<0;p?(w(),o.classList.add(`vg-tela-ligada`),o.setAttribute(`aria-label`,`Tela do cinema: toque para o próximo filme`),await C.to(a.querySelector(`.vg-tela-play`),{autoAlpha:0,scale:.8,duration:M(.4)}),C.to(l.children,{autoAlpha:0,duration:M(.25)})):(D(),await C.to(s,{autoAlpha:0,scale:1.12,duration:M(.35),ease:`power2.in`})),f(n[e]),o.classList.add(`vg-tela-portal`),C.fromTo(c,{autoAlpha:.9},{autoAlpha:0,duration:M(.7),ease:`power2.out`}),await C.to({},{duration:M(p?1.1:.5)}),o.classList.remove(`vg-tela-portal`),t.ativo&&(u=e,m(u),C.fromTo(s,{autoAlpha:0,scale:.7},{autoAlpha:1,scale:1,duration:M(.7),ease:`back.out(1.4)`}),d=!1)};o.addEventListener(`click`,()=>void h()),o.addEventListener(`keydown`,e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),h())}),l.querySelector(`.vg-cine-pular`)?.addEventListener(`click`,()=>{E(),i()})})},linha:async function(e,t){let n=V(),r=I(`section`,`vg-cena vg-cena-linha`,`<header class="vg-linha-topo">
       <p class="rotulo">Arquivo do multiverso</p>
       <h2>Todos os universos em que a gente esteve junto</h2>
       <p class="vg-linha-intro">Cada filme que vimos lado a lado abriu um universo novo.</p>
     </header>
     <ol class="vg-linha">${n.map((e,t)=>an(e,t,t===n.length-1,n.length)).join(``)}</ol>
     <section class="vg-ranking">${nt()}</section>
     <div class="vg-acoes vg-acoes-linha">
       <p class="vg-instrucao">Todos os universos levam a uma última missão.</p>
       <button class="vg-botao" type="button">Ir para a missão final</button>
     </div>`);await L(e,r);let i=new Set(r.querySelectorAll(`.vg-universo`));for(let e of i)C.set(e,{autoAlpha:0});let a=()=>{for(let e of i)e.getBoundingClientRect().top<window.innerHeight*.92&&(i.delete(e),D(),C.fromTo(e,{autoAlpha:0,y:40},{autoAlpha:1,y:0,duration:M(.9),ease:`power3.out`}))};a(),window.addEventListener(`scroll`,a,{passive:!0}),t.adicionar(()=>window.removeEventListener(`scroll`,a));let o=r.querySelector(`.vg-linha`),s=e=>{let t=e.target.closest(`[data-filme]`);if(!t)return;let r=Number(t.dataset.filme),i=r===n.length-1;on(n[r],i?`Universo atual · Hoje`:`Universo ${String(r+1).padStart(2,`0`)}`,r,n.length)},c=r.querySelector(`.vg-ranking`),l=()=>{for(let e of r.querySelectorAll(`[data-selo]`)){let t=Number(e.dataset.selo);e.innerHTML=W(n[t],t,n.length,`vg-nselo-cartao`)}c.innerHTML=nt()};window.addEventListener(`vg-avaliacao`,l),t.adicionar(()=>window.removeEventListener(`vg-avaliacao`,l)),o.addEventListener(`click`,s),t.adicionar(()=>{o.removeEventListener(`click`,s),document.querySelector(`.vg-msg`)?.remove(),document.documentElement.classList.remove(`vg-travar-rolagem`)}),await P(r.querySelector(`.vg-acoes-linha .vg-botao`))}},$=Object.keys(er),tr=[{id:`abertura`,nome:`A esfera`,texto:`O protocolo volta`},{id:`ingresso`,nome:`O ingresso`,texto:`E o jogo da comida`},{id:`carta`,nome:`A carta`,texto:`Do multiverso`},{id:`universos`,nome:`Nossos universos`,texto:`Nós dois em todos eles`},{id:`cinema`,nome:`O cinema`,texto:`Os filmes e as suas notas`},{id:`linha`,nome:`Linha do tempo`,texto:`O arquivo completo`},{id:`missao`,nome:`Missão final`,texto:`A cena pós-créditos`}];function nr(e){_(),e.innerHTML=`
    <div class="ceu vg-ceu"></div>
    <div class="vg-vitral"></div>
    <a class="voltar" href="#/">${c}Temporada</a>
    <div class="vg-palco"></div>`,e.classList.add(`vg-tema`),d(`protocolo`);let t=e.querySelector(`.vg-palco`),n=new se,r=``,i=!1,a=()=>{n.executar(),n=new se;let e=I(`div`,`vg-palco`);return t.replaceWith(e),t=e,n},o=async()=>{let e=a();r=`missao`,await ln(t,e,()=>void u())},s=async t=>{if(!cn())return o();if(!i){i=!0,r!==`escolha`&&u(),e.classList.add(`vg-carregando`);try{await sn(t),r===`escolha`&&u()}catch{}finally{i=!1,e.classList.remove(`vg-carregando`)}}},l=async()=>{let e=a();r=``;let n=I(`section`,`vg-cena vg-cena-ingresso`,`<p class="rotulo vg-hud">Sua credencial</p>
       <div class="vg-ingresso-lugar"></div>
       <div class="vg-acoes"><button class="vg-botao vg-botao-secundario" type="button">Voltar</button></div>`);n.querySelector(`.vg-ingresso-lugar`).appendChild(en(N.ler(`abastecida`)===`1`,N.ler(`aceita`)===`1`)),await L(t,n),await P(n.querySelector(`.vg-botao`)),e.ativo&&u()},u=async()=>{a(),r=`escolha`;let e=y(),n=I(`section`,`vg-cena vg-escolha`,`<p class="rotulo">Capítulo 01 · Vingadores</p>
       <h1 class="vg-resumo-titulo">Para onde vamos?</h1>
       <button type="button" class="vg-porta vg-porta-historia" data-ir="historia">
         <span class="vg-porta-arte"></span>
         <span class="vg-porta-texto"><b>A história</b><small>O episódio completo, desde o começo</small></span>
       </button>
       <button type="button" class="vg-porta vg-porta-jogo" data-ir="jogo">
         <span class="vg-porta-arte"><img src="${dn}" alt="" width="360" height="360" draggable="false"></span>
         <span class="vg-porta-texto"><b>O jogo</b><small>${e} de ${b.length} fases vencidas</small></span>
       </button>
       <button class="vg-link" type="button" data-ir="ingresso">Ver o meu ingresso</button>`),i=R(96);z(i,`acordada`),n.querySelector(`.vg-porta-historia .vg-porta-arte`).appendChild(i),n.addEventListener(`click`,e=>{let t=e.target.closest(`[data-ir]`)?.dataset.ir;t===`historia`&&f($),t===`jogo`&&s(),t===`ingresso`&&l()}),await L(t,n)},f=async e=>{let n=a(),i=t;for(let t of e)if(r=t,await er[t](i,n),!n.ativo)return;N.gravar(`concluido`),p.liberar(),await o()},p=ot(e,tr,()=>r,e=>void(e===`missao`?o():f($.slice($.indexOf(e)))),e=>void s(e)),m=N.ler(`concluido`)===`1`||g();return m&&p.liberar(),location.hash.endsWith(`/fase2`)?(history.replaceState(null,``,`#/vingadores`),s(-2)):m?u():f($),()=>{p.destruir(),n.executar(),e.classList.remove(`vg-tema`,`vg-carregando`)}}export{nr as montar};