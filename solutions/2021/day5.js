function parse(input) {
  return input
    .split("\n")
    .map((i) => i.split(" -> ").map((j) => j.split(",").map(Number)));
}

function solve(input, double) {
  const nums = parse(input);
  const bad = new Uint8Array(1e6);
  let sum = 0;

  for (const [[a, b], [c, d]] of nums) {
    const stepX = c - a;
    const stepY = d - b;
    const top = Math.max(Math.abs(stepX), Math.abs(stepY));
    const sgn1 = Math.sign(stepX);
    const sgn2 = Math.sign(stepY);
    let key = a * 1000 + b;
    const idxInc = sgn1 * 1000 + sgn2;

    if (!double && sgn1 !== 0 && sgn2 !== 0) continue;

    for (let i = 0; i <= top; i++, key += idxInc) {
      const prev = bad[key];
      if (prev === 1) {
        sum++;
        bad[key] = 2;
      } else if (prev === 0) bad[key] = 1;
    }
  }

  return sum;
}

function part1(input) {
  return solve(input, false);
}

function part2(input) {
  return solve(input, true);
}

export default [part1, part2];
