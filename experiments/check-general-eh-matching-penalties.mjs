// Run: node experiments/check-general-eh-matching-penalties.mjs
// All integer products below are far below the exact IEEE-754 integer limit.
const blocks = [[0, 1], [2, 3], [4, 5]];
const edges = [];
for (let i = 0; i < 6; i++)
  for (let j = i + 1; j < 6; j++) edges.push([i, j]);
const roleEdges = [[0, 1], [0, 2], [1, 2]];
const pop = m => m.toString(2).replaceAll("0", "").length;
let tests = 0, gains = 0;
for (let g = 0; g < 2 ** edges.length; g++) {
  const edge = Array.from({length: 6}, () => Array(6).fill(false));
  edges.forEach(([i, j], z) => edge[i][j] = edge[j][i] = !!(g & (1 << z)));
  const valid = (m, sign) => edges.every(([i, j]) =>
    !(m >> i & 1) || !(m >> j & 1) || edge[i][j] === sign);
  const maxRank = sign => Math.max(...Array.from({length: 64}, (_, m) =>
    valid(m, sign) ? pop(m) : 0));
  const product = maxRank(false) * maxRank(true);
  const samples = [false, true].map(sign => blocks.map(([u, v]) =>
    edge[u][v] === sign ? [u, v] : [u]));
  const costs = (a, b, sign) => {
    let count = 0, matching = 0;
    for (const u of a) for (const v of b) if (edge[u][v] !== sign) {
      count++; matching = Math.max(matching, 1);
      for (const x of a) for (const y of b)
        if (x !== u && y !== v && edge[x][y] !== sign) matching = 2;
    }
    return [matching, count];
  };
  const costsBySign = samples.map((s, sign) => s.map((a, i) => s.map((b, j) =>
    i === j ? [0, 0] : costs(a, b, !!sign))));
  for (let f = 0; f < 8; f++) {
    const totals = [0, 1].map(kind => {
      const bySign = [0, 1].map(sign => {
        const max = [0, 0, 0];
        for (let roles = 1; roles < 8; roles++) {
          if (roleEdges.some(([i, j], z) => (roles >> i & 1) &&
              (roles >> j & 1) && (f >> z & 1) !== sign)) continue;
          for (let i = 0; i < 3; i++) if (roles >> i & 1) {
            let sum = 0;
            for (let j = 0; j < 3; j++) if (roles >> j & 1)
              sum += costsBySign[sign][i][j][kind];
            max[i] = Math.max(max[i], sum);
          }
        }
        return max;
      });
      const d = blocks.map((_, i) => (samples[0][i].length + 2 * bySign[0][i]) *
        (samples[1][i].length + 2 * bySign[1][i]));
      const denominator = d.reduce((a, b) => a * b, 1);
      const numerator = d.reduce((a, v, i) => a + (denominator / v) *
        (samples[0][i].length * samples[1][i].length) ** 2, 0);
      if (numerator > product * denominator) throw Error(JSON.stringify({g, f, kind}));
      return [numerator, denominator];
    });
    if (totals[0][0] * totals[1][1] > totals[1][0] * totals[0][1]) gains++;
    tests++;
  }
}
console.log(JSON.stringify({tests, strictGainOverEdgeCountInSameBound: gains}));