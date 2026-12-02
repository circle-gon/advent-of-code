function parse(input) {
  const a = input.split(/[ \n]/g);
  return [Number(a[4]), Number(a[9])];
}

function part1(input) {
  let [p1, p2] = parse(input);
  let p1p = 0,
    p2p = 0;
  let counter = 0;
  while (true) {
    // P1 go
    let roll =
      (counter % 100) + ((counter + 1) % 100) + ((counter + 2) % 100) + 3;
    p1 = ((p1 + roll - 1) % 10) + 1;
    p1p += p1;
    counter += 3;
    if (p1p >= 1000) return p2p * counter;

    roll = (counter % 100) + ((counter + 1) % 100) + ((counter + 2) % 100) + 3;
    p2 = ((p2 + roll - 1) % 10) + 1;
    p2p += p2;
    counter += 3;
    if (p2p >= 1000) return p1p * counter;
  }
}

// P1's turn here
function winning(p1, p1p, p2, p2p, cache) {
  if (p1p >= 21) return [1, 0];
  if (p2p >= 21) return [0, 1];

  const cvalue = 2 * (10 * (10 * (p1p * 21 + p2p) + p1 - 1) + p2 - 1);
  if (cache[cvalue] !== 0) return [cache[cvalue], cache[cvalue + 1]];

  // Roll the dice
  // 1, 2, 3 gives 27 outcomes, which are:
  // 1 (3) 3 (4) 3 (5) 6 (6) 3 (7) 3 (8) 1 (9)
  const v = [0, 0];
  const sums = [
    [3, 1],
    [4, 3],
    [5, 6],
    [6, 7],
    [7, 6],
    [8, 3],
    [9, 1],
  ];
  for (const [sum, count] of sums) {
    const newP1 = ((p1 + sum - 1) % 10) + 1;
    const newScore = p1p + newP1;
    const win = winning(p2, p2p, newP1, newScore, cache);
    v[0] += win[1] * count;
    v[1] += win[0] * count;
  }
  cache.set(v, cvalue);
  return v;
}

function part2(input) {
  const [p1, p2] = parse(input);
  return Math.max(...winning(p1, 0, p2, 0, new Float64Array(500000)));
}

export default [part1, part2];
