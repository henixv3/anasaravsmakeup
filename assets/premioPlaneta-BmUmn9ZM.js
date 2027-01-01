import{J as e,O as t,p as n,u as r}from"./efeitos-BuA6EtER.js";var i=[[104,62,`#FFD23F`,`Mente`],[82,98,`#2F7BFF`,`Espaço`],[122,112,`#D3203E`,`Realidade`],[66,148,`#9B4DFF`,`Poder`],[104,158,`#35D07F`,`Tempo`],[142,170,`#FF8A1F`,`Alma`]];function a(a){a.innerHTML=`<div class="jg-painel jg-premio">
      <p class="rotulo jg-selo">Presente do planeta</p>
      <h2>Seis bolas para a árvore</h2>
      <svg class="jg-premio-arvore" viewBox="0 0 200 240" role="img" aria-label="Árvore de Natal com seis bolas coloridas">
        <defs>
          <linearGradient id="pp-verde" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3f8f6a"/><stop offset="1" stop-color="#12402f"/></linearGradient>
          <radialGradient id="pp-luz" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/></radialGradient>
        </defs>
        <ellipse cx="100" cy="222" rx="74" ry="9" fill="#dcebf3" opacity=".18"/>
        <rect x="90" y="196" width="20" height="26" rx="3" fill="#5a3b28"/>
        <g fill="url(#pp-verde)"><path d="M100 118 170 200Q100 214 30 200z"/><path d="M100 74 154 146Q100 160 46 146z"/><path d="M100 28 138 96Q100 108 62 96z"/></g>
        <path class="jg-premio-estrela" d="m100 10 4.5 11 12 .9-9.2 7.7 2.9 11.600L100 34.900l-10.2 6.3 2.9-11.6-9.2-7.7 12-.9z" fill="#ffe08a"/>
        ${i.map(([e,t,n,r])=>`<g class="jg-premio-bola" data-nome="${r}"><path d="M${e} ${t-14}v6" stroke="#f0d6a2" stroke-width="1.5"/><circle cx="${e}" cy="${t}" r="9" fill="${n}"/><circle cx="${e}" cy="${t}" r="9" fill="url(#pp-luz)"/></g>`).join(``)}
      </svg>
      <ul class="jg-premio-lista">
        <li><b>Coração infinito</b><span>A cada seis corações, um sai grande e tira o triplo de dano nas lutas da Fase 2.</span></li>
        <li><b>Unicórnio</b><span>Liberado nas lutas da Fase 2 que você já venceu. Escolha na tela da equipe.</span></li>
      </ul>
      <button class="vg-botao" type="button">Continuar</button>
    </div>`,a.scrollTop=0;let o=matchMedia(`(prefers-reduced-motion: reduce)`).matches;n(`premio`,r);let s=e.timeline(),c=a.querySelectorAll(`.jg-premio-bola`);return o?s.from(c,{opacity:0,duration:.4}):(c.forEach((e,n)=>{s.from(e,{y:-150,opacity:0,duration:.7,ease:`bounce.out`,onStart:()=>t(n)},.4+n*.28)}),s.from(`.jg-premio-lista li`,{opacity:0,y:14,stagger:.15,duration:.5},`-=0.3`)),new Promise(e=>{a.querySelector(`button`).addEventListener(`click`,()=>{s.kill(),e()})})}export{a as premioPlaneta};