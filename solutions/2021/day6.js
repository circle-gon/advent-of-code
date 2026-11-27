function parse(input) {
  return input.split(",").map(Number);
}

function solve(input, days) {
  const nums = parse(input);
  let vals = Array(9).fill(0);
  for (const n of nums) vals[n]++;
  for (let i = 0; i < days; i++) {
    const next = Array(9).fill(0);
    for (let j = 1; j <= 8; j++) next[j - 1] = vals[j];
    const zero = vals[0];
    next[6] += zero;
    next[8] += zero;
    vals = next;
  }

  return vals.reduce((a, b) => a + b);
}

function part1(input) {
  return solve(input, 80);
}

function part2(input) {
  return solve(input, 256);
}

export default [part1, part2];
