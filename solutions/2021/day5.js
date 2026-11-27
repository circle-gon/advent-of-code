function parse(input) {
  return input
    .split("\n")
    .map((i) => i.split(" -> ").map((j) => j.split(",").map(Number)));
}

function part1(input) {
  const nums = parse(input);
  const bad = Array(1e6).fill(0);
  for (const [[a, b], [c, d]] of nums) {
    if (a !== c && b !== d) continue;

    for (let i = Math.min(a, c); i <= Math.max(a, c); i++) {
      for (let j = Math.min(b, d); j <= Math.max(b, d); j++) {
        const key = i * 1000 + j;
        bad[key]++;
      }
    }
  }

  return bad.reduce((a, b) => a + (b >= 2 ? 1 : 0), 0);
}

function part2(input) {
  const nums = parse(input);
  const bad = Array(1e6).fill(0);
  for (const [[a, b], [c, d]] of nums) {
    const stepX = c - a;
    const stepY = d - b;
    for (let i = 0; i <= Math.max(Math.abs(stepX), Math.abs(stepY)); i++) {
      const x = i * Math.sign(stepX) + a;
      const y = i * Math.sign(stepY) + b;
      const key = x * 1000 + y;
      bad[key]++;
    }
  }

  return bad.reduce((a, b) => a + (b >= 2 ? 1 : 0), 0);
}

export default [part1, part2];
