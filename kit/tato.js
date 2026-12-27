/* tato.js — sentir o toque só pela corrente do motor (modelo simplificado, ARCKHÉ AI).
 *
 * Um dedo fecha devagar. O motor gasta uma corrente para mover o dedo no ar. Quando o dedo encosta em algo,
 * a coisa empurra de volta, o motor faz mais força e a corrente sobe. O programa só vê a corrente:
 * se ela passar do normal por mais que o limite, ele para o dedo. Ele nunca lê onde está o objeto.
 *
 * Todas as medidas são de EXEMPLO, escolhidas para a ideia aparecer na tela. Não são de nenhum robô real.
 */
(function (raiz, f) {
  if (typeof module === 'object' && module.exports) module.exports = f();
  else raiz.Tato = f();
})(this, function () {
  'use strict';
  /* mA = miliampere (corrente) · g = grama de força na ponta do dedo · mm = caminho do dedo */
  var MAOS = {
    leve: { base: 60, porGrama: 2, tremor: 7 },     // o empurrão volta até o motor
    dura: { base: 160, porGrama: 0.2, tremor: 35 }  // muita engrenagem: o empurrão quase não chega ao motor
  };
  var OBJETOS = {
    pena: { onde: 60, mola: 0.5, aguenta: 8 },      // cede fácil; acima disso, dobra
    copo: { onde: 45, mola: 20, aguenta: 150 },     // copo de plástico; acima disso, amassa
    porca: { onde: 70, mola: 200, aguenta: Infinity }
  };
  var G = { passo: 0.2, fim: 100, forcaMax: 1000 };

  /* números "aleatórios" que se repetem com a mesma semente */
  function sorte(s) { var a = (s * 2654435761) >>> 0 || 1; return function () { a = (a + 0x6D2B79F5) | 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

  /* força do objeto no dedo, em gramas, com o dedo em x */
  function forca(objeto, x) {
    var o = OBJETOS[objeto];
    return !o || x <= o.onde ? 0 : Math.min(G.forcaMax, (x - o.onde) * o.mola);
  }
  /* a única coisa que o programa enxerga */
  function corrente(mao, gramas, acaso) {
    var m = MAOS[mao];
    return m.base + gramas * m.porGrama + (acaso ? ((acaso() + acaso() + acaso()) / 1.5 - 1) * m.tremor : 0);
  }
  /* a decisão: recebe só a corrente medida */
  function sentiu(mao, mA, limite) { return mA - MAOS[mao].base > limite; }

  /* fecha o dedo até sentir, estragar o objeto ou chegar ao fim */
  function fechar(op) {
    var acaso = sorte(op.semente || 1), o = OBJETOS[op.objeto], pontos = [], x, f, i;
    for (x = 0; x <= G.fim + 1e-9; x += G.passo) {
      f = forca(op.objeto, x); i = corrente(op.mao, f, acaso);
      pontos.push({ x: x, forca: f, mA: i });
      if (o && f > o.aguenta) return { fim: 'estragou', x: x, forca: f, pontos: pontos };
      if (sentiu(op.mao, i, op.limite)) return { fim: f > 0 ? 'sentiu' : 'noAr', x: x, forca: f, pontos: pontos };
      if (f >= G.forcaMax) return { fim: 'naoSentiu', x: x, forca: f, pontos: pontos };
    }
    return { fim: 'naoSentiu', x: G.fim, forca: f, pontos: pontos };
  }
  /* ensaio no ar: mede o tremor sem objeto e põe o limite 20% acima do maior pico */
  function ensaiar(mao, semente) {
    var acaso = sorte((semente || 1) + 777), pico = 0, k;
    for (k = 0; k < 500; k++) pico = Math.max(pico, corrente(mao, 0, acaso) - MAOS[mao].base);
    return Math.ceil(pico * 1.2);
  }
  /* de n tentativas, quantas acabam de cada jeito */
  function placar(mao, objeto, limite, n) {
    var r = { sentiu: 0, noAr: 0, estragou: 0, naoSentiu: 0 }, s;
    for (s = 1; s <= n; s++) r[fechar({ mao: mao, objeto: objeto, limite: limite, semente: s }).fim]++;
    return r;
  }
  return { MAOS: MAOS, OBJETOS: OBJETOS, G: G, sorte: sorte, forca: forca, corrente: corrente, sentiu: sentiu, fechar: fechar, ensaiar: ensaiar, placar: placar };
});
