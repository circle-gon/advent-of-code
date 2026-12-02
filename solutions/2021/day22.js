function parse(input) {
  return input.split("\n").map((i) => {
    const [left, right] = i.split(" ");
    const other = right
      .split(",")
      .map((j) => j.slice(2).split("..").map(Number))
      .flat();
    return [left === "on" ? 1 : 0, other];
  });
}

function hash(x, y, z) {
  return 101 * (101 * (x + 50) + (y + 50)) + (z + 50);
}

function part1(input) {
  const rows = parse(input);
  const on = new Uint8Array(1.1e6);
  let count = 0;
  for (let [r, [xl, xh, yl, yh, zl, zh]] of rows) {
    if (xl < -50 || xl > 50) continue;
    for (let x = xl; x <= xh; x++) {
      for (let y = yl; y <= yh; y++) {
        for (let z = zl; z <= zh; z++) {
          const id = hash(x, y, z);
          if (on[id] !== r) {
            if (r) count++;
            else count--;
          }
          on[id] = r;
        }
      }
    }
  }

  return count;
}

function intersect(b1, b2) {
  const out = [];
  for (let i = 0; i < 3; i++) {
    out.push(
      Math.max(b1[2 * i], b2[2 * i]),
      Math.min(b1[2 * i + 1], b2[2 * i + 1]),
    );
  }
  return out;
}

function isValid(b1) {
  for (let i = 0; i < 3; i++) {
    if (b1[2 * i] > b1[2 * i + 1]) return false;
  }
  return true;
}

function volume(a) {
  let v = 1;
  for (let i = 0; i < 3; i++) {
    v *= a[2 * i + 1] - a[2 * i] + 1;
  }
  return v;
}

function count(cubes, what, start) {
  if (cubes.length <= start) return 0;

  const r = what[start];
  const cube = cubes[start];
  // Skip until next
  let nidx = start + 1;
  while (nidx < cubes.length && !what[nidx]) nidx++;
  if (!r) return count(cubes, what, nidx);

  const end = [];
  const row = [];
  for (let i = start + 1; i < cubes.length; i++) {
    const next = cubes[i];
    const t = intersect(next, cube);
    if (!isValid(t)) continue;
    end.push(t);
    row.push(true);
  }
  return volume(cube) + count(cubes, what, nidx) - count(end, row, 0);
}

function part2(input) {
  const rows = parse(input);
  const first = rows.map((i) => i[0]);
  const second = rows.map((i) => i[1]);
  return count(second, first, 0);
}

export default [part1, part2];
