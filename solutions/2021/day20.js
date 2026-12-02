function hash(x, y) {
  return x + 51 + 202 * (y + 51);
}

function parse(input) {
  const [table, map] = input.split("\n\n");
  const chars = new Uint8Array(41000);
  const all = map.split("\n");
  for (const [l, line] of all.entries()) {
    for (const [r, w] of line.split("").entries()) {
      chars[hash(r, l)] = w === "#";
    }
  }
  return [
    new Uint8Array(table.split("").map((i) => i === "#")),
    chars,
    all.length - 1,
    all[0].length - 1,
  ];
}

function solve(input, times) {
  let [table, map, yMax, xMax] = parse(input);
  let yMin = 0,
    xMin = 0;
  let next = new Uint8Array(41000);
  for (let i = 0; i < times; i++) {
    const status = i % 2 === 0 && table[0] !== 0;
    next.fill(status);
    for (let j = yMin - 1; j <= yMax + 1; j++) {
      let num0 =
        (map[hash(xMin - 2, j - 1)] << 7) |
        (map[hash(xMin - 1, j - 1)] << 6) |
        (map[hash(xMin - 2, j)] << 4) |
        (map[hash(xMin - 1, j)] << 3) |
        (map[hash(xMin - 2, j + 1)] << 1) |
        map[hash(xMin - 1, j + 1)];

      for (let k = xMin - 1; k <= xMax + 1; k++) {
        // Get pixel status
        num0 <<= 1;
        if (map[hash(k + 1, j - 1)]) num0 &= ~1 << 6;
        else num0 |= 1 << 6;
        if (map[hash(k + 1, j - 1)]) num0 &= ~1 << 3;
        else num0 |= 1 << 3;
        if (map[hash(k + 1, j - 1)]) num0 &= ~1;
        else num0 |= 1;
        num0 &= 511;
        next[hash(k, j)] = table[num0];
      }
    }

    yMin--;
    yMax++;
    xMin--;
    xMax++;
    const tmp = map;
    map = next;
    next = tmp;
  }

  return map.values().reduce((a, b) => a + b);
}

function part1(input) {
  return solve(input, 2);
}

function part2(input) {
  return solve(input, 50);
}

export default [part1, part2];
