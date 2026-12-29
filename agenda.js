// Monta o pedido e abre o WhatsApp da Sara com a mensagem pronta. Nada é enviado nem guardado pelo site.
// Também move a fita do antes e depois.
{
  const ZAP = '5585986931104';
  const SERVICOS = {
    social:  { curto: 'Social',          nome: 'Maquiagem Social',      preco: 85,  min: 90, max: 90 },
    madura:  { curto: 'Pele Madura',     nome: 'Maquiagem Pele Madura', preco: 100, min: 90, max: 90 },
    simples: { curto: 'Simples',         nome: 'Design Simples',        preco: 25,  min: 30, max: 40 },
    henna:   { curto: 'Henna',           nome: 'Design com Henna',      preco: 35,  min: 50, max: 60 },
    brow:    { curto: 'Brow Lamination', nome: 'Brow Lamination',       preco: 54,  min: 60, max: 80 },
  };
  const AVISO = 'O WhatsApp abre com a mensagem pronta. O horário fica marcado quando eu confirmar.';
  const $ = id => document.getElementById(id);
  const caixas = [...document.querySelectorAll('input[name=servico]')];
  const cartoes = [...document.querySelectorAll('.escolher')];
  const real = v => 'R$\u00a0' + v;
  const faixa = (a, b) => a === b ? tempo(a) : tempo(a) + ' a ' + tempo(b);
  const tempo = m => m < 60 ? m + '\u00a0min' : Math.floor(m / 60) + 'h' + (m % 60 ? String(m % 60).padStart(2, '0') : '');

  // o dia de hoje no fuso de quem visita
  const h = new Date();
  $('dia').min = [h.getFullYear(), String(h.getMonth() + 1).padStart(2, '0'), String(h.getDate()).padStart(2, '0')].join('-');

  function atualizar() {
    const lista = caixas.filter(c => c.checked).map(c => SERVICOS[c.value]);
    const soma = k => lista.reduce((t, s) => t + s[k], 0);
    const total = soma('preco'), min = soma('min'), max = soma('max');
    const n = Number($('pessoas').value), casa = $('local-casa').checked, espaco = $('local-espaco').checked;
    const dia = $('dia').value.split('-').reverse().join('/'), bairro = $('bairro').value.trim();

    cartoes.forEach(b => {
      const on = $('s-' + b.dataset.servico).checked;
      b.setAttribute('aria-pressed', on);
      b.querySelector('.txt').textContent = on ? 'Escolhido' : 'Escolher';
    });
    $('campo-bairro').hidden = !casa;
    $('menos').disabled = n <= 1; $('mais').disabled = n >= 10;

    $('vazio').hidden = lista.length > 0;
    $('conta').hidden = lista.length === 0;
    $('linhas').replaceChildren(...lista.map(s => {
      const li = document.createElement('li'), a = document.createElement('span'), b = document.createElement('span');
      a.textContent = s.nome; b.textContent = real(s.preco); li.append(a, b); return li;
    }));
    $('rotulo-total').textContent = n > 1 ? 'Total por pessoa' : 'Total';
    $('total').textContent = real(total);
    $('duracao').textContent = 'Tempo estimado: ' + faixa(min, max) + (n > 1 ? ' por pessoa.' : '.')
      + (casa ? ' A taxa de transporte é à parte.' : '');

    const linhas = ['Oi, Sara! Vi seu site e quero agendar um horário.'];
    if (lista.length) linhas.push('', ...lista.map(s => '• ' + s.nome + ' (R$ ' + s.preco + ')'), (n > 1 ? 'Total por pessoa: R$ ' : 'Total: R$ ') + total);
    const extra = [];
    if (espaco) extra.push('Onde: no seu espaço');
    if (casa) extra.push('Onde: em domicílio' + (bairro ? ', bairro ' + bairro : ''));
    if (n > 1) extra.push('Somos ' + n + ' pessoas');
    if (dia) extra.push('Dia: ' + dia);
    if (extra.length) linhas.push('', ...extra);
    $('enviar').href = 'https://wa.me/' + ZAP + '?text=' + encodeURIComponent(linhas.join('\n'));

    $('rotulo-enviar').textContent = lista.length ? 'Enviar pelo WhatsApp' : 'Chamar no WhatsApp';
    $('aviso').textContent = AVISO;

    // na barra: o que foi escolhido, quanto custa e quanto demora
    const b = document.createElement('b'), s = document.createElement('span');
    b.textContent = !lista.length ? 'Agende pelo WhatsApp' : lista.length > 2 ? lista.length + ' serviços' : lista.map(s => s.curto).join(' + ');
    s.textContent = lista.length ? real(total) + ', ' + faixa(min, max) : '';
    $('resumo').replaceChildren(...(lista.length ? [b, s] : [b]));
    $('ir').textContent = lista.length ? 'Continuar' : 'Agendar';
    document.body.classList.toggle('tem-escolha', lista.length > 0);
    mostrarBarra();
  }

  // a barra aparece depois da abertura e some quando o agendamento está na tela
  let naAbertura = true, noFim = false;
  const larga = matchMedia('(min-width:60.01rem)');
  function mostrarBarra() {
    const util = document.body.classList.contains('tem-escolha') || !larga.matches;
    $('barra').classList.toggle('fora', naAbertura || noFim || !util);
  }
  const vistos = new Set();
  const olho = new IntersectionObserver(es => {
    es.forEach(e => e.isIntersecting ? vistos.add(e.target.id) : vistos.delete(e.target.id));
    naAbertura = vistos.has('inicio'); noFim = vistos.has('agendar') || vistos.has('rodape');
    mostrarBarra();
  });
  ['inicio', 'agendar', 'rodape'].forEach(id => olho.observe($(id)));
  larga.addEventListener('change', mostrarBarra);

  cartoes.forEach(b => b.addEventListener('click', () => $('s-' + b.dataset.servico).click()));
  const passo = d => { const p = $('pessoas'); p.value = Math.min(10, Math.max(1, Number(p.value) + d)); p.dispatchEvent(new Event('input', { bubbles: true })); };
  $('menos').addEventListener('click', () => passo(-1));
  $('mais').addEventListener('click', () => passo(1));
  $('pedido').addEventListener('input', () => { $('n-pessoas').textContent = $('pessoas').value; atualizar(); });
  $('pedido').addEventListener('submit', e => e.preventDefault());
  $('enviar').addEventListener('click', () => { $('aviso').textContent = 'Falta só tocar em enviar lá no WhatsApp. Se ele não abriu, toque no botão de novo.'; });

  // no computador o WhatsApp abre em outra aba, para o pedido não se perder; no celular quem abre é o aplicativo
  if (self === top && matchMedia('(hover:hover) and (pointer:fine)').matches) { $('enviar').target = '_blank'; $('enviar').rel = 'noopener'; }

  // antes e depois: a fita segue o dedo, o mouse ou as setas do teclado
  const quadro = $('comparador'), regua = $('comparar');
  let mexeu = false, inicio = null;
  const mover = v => { regua.value = v; quadro.style.setProperty('--p', v + '%'); };
  const seguir = e => { const r = quadro.getBoundingClientRect(); mover(Math.min(100, Math.max(0, (e.clientX - r.left) / r.width * 100))); };
  regua.addEventListener('input', () => { mexeu = true; mover(regua.value); });
  quadro.addEventListener('pointerdown', e => { if (e.button) return; mexeu = true; inicio = e.clientX; if (e.pointerType === 'mouse') { quadro.setPointerCapture(e.pointerId); seguir(e); } });
  quadro.addEventListener('pointermove', e => { if (inicio === null) return; if (e.pointerType === 'mouse' || Math.abs(e.clientX - inicio) > 3) { inicio = -1e4; seguir(e); } });
  quadro.addEventListener('pointerup', e => { if (inicio !== null) seguir(e); inicio = null; });
  quadro.addEventListener('pointercancel', () => { inicio = null; });

  // quando entram na tela: os retratos balançam nas fitas e a fita do antes e depois mostra que se move
  if (matchMedia('(prefers-reduced-motion:no-preference)').matches) {
    const demonstrar = () => { const t0 = performance.now(); const passo = t => { if (mexeu) return; const k = Math.min(1, Math.max(0, (t - t0) / 1800)); mover(50 - 24 * Math.sin(k * 2 * Math.PI)); if (k < 1) requestAnimationFrame(passo); }; requestAnimationFrame(passo); };
    const chegada = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; chegada.unobserve(e.target); e.target === quadro ? demonstrar() : e.target.classList.add('chegou'); }), { threshold: .35 });
    chegada.observe(quadro); chegada.observe($('parede'));
  }
  atualizar();
}
