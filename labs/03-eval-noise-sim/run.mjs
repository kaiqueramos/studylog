/**
 * Lab 03 - Simulacao de p-hacking e amostra pequena em Eval Harness.
 * Simula comparacoes A/B onde TODOS os prompts tem exatamente a mesma qualidade real (50%).
 */

let seed = 1337;
function rand() {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return seed / 4294967296;
}

function runBinomial(n, trueRate) {
  let pass = 0;
  for (let i = 0; i < n; i++) {
    if (rand() < trueRate) pass += 1;
  }
  return pass;
}

function twoProportionPValue(k1, n1, k2, n2) {
  const p1 = k1 / n1;
  const p2 = k2 / n2;
  const pPool = (k1 + k2) / (n1 + n2);
  const se = Math.sqrt(pPool * (1 - pPool) * (1 / n1 + 1 / n2));
  if (se === 0) return 1;
  const z = Math.abs(p1 - p2) / se;
  // Aproximacao erf para cauda bilateral normal padrao
  const t = 1 / (1 + 0.3275911 * (z / Math.SQRT2));
  const erf =
    1 -
    (((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) *
      t) *
      Math.exp(-(z * z) / 2);
  return 1 - erf;
}

function wilsonMargin95(k, n) {
  const z = 1.96;
  const p = k / n;
  const denom = 1 + (z * z) / n;
  const half = (z * Math.sqrt((p * (1 - p)) / n + (z * z) / (4 * n * n))) / denom;
  return half * 100;
}

// 1. Experimento: 500 times testam 20 variacoes de prompt identicas (50% reais) contra baseline em N=30 casos
const teams = 500;
const variants = 20;
const nDev = 30;
const nHoldout = 400;

let falseWinnerTeams = 0;
let winnerDevSum = 0;
let winnerHoldoutSum = 0;

for (let t = 0; t < teams; t++) {
  const baselinePass = runBinomial(nDev, 0.5);
  let bestRate = -1;
  let bestP = 1;

  for (let v = 0; v < variants; v++) {
    const varPass = runBinomial(nDev, 0.5);
    const pVal = twoProportionPValue(baselinePass, nDev, varPass, nDev);
    const rate = varPass / nDev;
    if (pVal < 0.05 && rate > baselinePass / nDev && rate > bestRate) {
      bestRate = rate;
      bestP = pVal;
    }
  }

  if (bestP < 0.05) {
    falseWinnerTeams += 1;
    winnerDevSum += bestRate * 100;
    const holdoutPass = runBinomial(nHoldout, 0.5);
    winnerHoldoutSum += (holdoutPass / nHoldout) * 100;
  }
}

console.log('=== Lab 03: Efeito p-hacking com 20 prompts iguais (taxa real = 50%) ===');
console.log(`Equipes simuladas: ${teams} | Variantes testadas por equipe: ${variants} | N(dev)=${nDev}`);
console.log(
  `Equipes que acharam "vencedor significativo" (p-value < 0.05): ${falseWinnerTeams}/${teams} (${((falseWinnerTeams / teams) * 100).toFixed(1)}%)`
);
console.log(`Media aparente desses "vencedores" no dev (N=30): ${(winnerDevSum / falseWinnerTeams).toFixed(1)}%`);
console.log(`Media real deles ao validar em holdout (N=400): ${(winnerHoldoutSum / falseWinnerTeams).toFixed(1)}%`);

console.log('\n=== Margem de erro Wilson (95% CI) em taxa de 50% por tamanho do eval ===');
for (const n of [30, 100, 384, 1000]) {
  const margin = wilsonMargin95(Math.round(n * 0.5), n);
  console.log(`N=${String(n).padStart(4)} casos -> margem de erro +/- ${margin.toFixed(1)} pontos percentuais`);
}
