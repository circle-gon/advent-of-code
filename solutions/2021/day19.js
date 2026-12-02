function parse(input) {
  return input.split("\n\n").map((i) =>
    i
      .split("\n")
      .slice(1)
      .map((j) => j.split(",").map(Number)),
  );
}

function add(a, b) {
  return [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
}

function diff(a, b) {
  return [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
}

function abs(a, b) {
  const x = diff(a, b);
  return Math.abs(x[0]) + Math.abs(x[1]) + Math.abs(x[2]);
}

function hash(x) {
  return x.join(",");
}

function applyDirection(table, value) {
  const out = [];
  for (let ig = 0; ig < 3; ig++) {
    const i = table[ig];
    if (i < 0) out[ig] = -value[-i - 1];
    else out[ig] = value[i];
  }
  return out;
}

// This goes applyDir(table, applyDir(table2, value))
function combineDirection(table, table2) {
  const out = [];
  for (let ig = 0; ig < 3; ig++) {
    const i = table[ig];
    if (i < 0) out[ig] = -table2[-i - 1] - 1;
    else out[ig] = table2[i];
  }
  return out;
}

function invertDirection(table) {
  // combineDirection(x, table) = [0, 1, 2]
  const arr = [0, 0, 0];
  for (let i = 0; i < 3; i++) {
    const val = table[i];
    const tval = val < 0 ? -val - 1 : val;
    arr[tval] = val < 0 ? -i - 1 : i;
  }
  return arr;
}

function findInfo(scanners) {
  const overlap = Array(scanners.length)
    .fill()
    .map(() => ({
      connections: [],
      location: null,
      orientation: null,
    }));
  const allDiffs = Array(scanners.length)
    .fill()
    .map(() => []);
  for (const [i, a] of scanners.entries()) {
    for (let n = 0; n < a.length; n++) {
      for (let o = n + 1; o < a.length; o++) {
        allDiffs[i].push([a[n], diff(a[n], a[o])]);
      }
    }
  }
  for (let i = 0; i < scanners.length; i++) {
    search: for (let j = i + 1; j < scanners.length; j++) {
      // Find overlap or not
      // Take a relative difference
      const seen = new Set();
      for (const [av, aDiff] of allDiffs[i]) {
        look: for (const [bv, bDiff] of allDiffs[j]) {
          // Are they the same?
          const map = [];
          for (let d = 0; d < 3; d++) {
            const i = aDiff[d];
            const first = bDiff.indexOf(i);
            const second = bDiff.indexOf(-i);
            if (first === -1 && second === -1) continue look;
            const val = first === -1 ? -second - 1 : first;
            if (map.includes(val)) continue look;
            map.push(val);
          }
          const rearranged = diff(av, applyDirection(map, bv));
          const h = hash(rearranged);
          if (seen.has(h)) {
            overlap[i].connections.push([rearranged, j, map]);
            overlap[j].connections.push([
              diff(bv, applyDirection(invertDirection(map), av)),
              i,
              invertDirection(map),
            ]);
            continue search;
          }

          seen.add(h);
        }
      }
    }
  }

  const start = [0];
  overlap[0].location = [0, 0, 0];
  overlap[0].orientation = [0, 1, 2];
  while (start.length > 0) {
    const node = start.pop();
    // loc is the distance in NODE's coordinate space, and orient moves TARGET's coordinate space to NODE
    for (const [loc, child, orient] of overlap[node].connections) {
      const target = overlap[child];
      if (target.location !== null) continue;
      start.push(child);
      target.orientation = combineDirection(overlap[node].orientation, orient);
      target.location = add(
        overlap[node].location,
        applyDirection(overlap[node].orientation, loc),
      );
    }
  }

  return overlap;
}

function part1(input) {
  const scanners = parse(input);
  const overlap = findInfo(scanners);
  const set = new Set();
  for (const [i, scanner] of scanners.entries()) {
    const data = overlap[i];
    for (const beacon of scanner) {
      const world = add(
        applyDirection(data.orientation, beacon),
        data.location,
      );
      set.add(hash(world));
    }
  }
  return set.size;
}

function part2(input) {
  const scanners = parse(input);
  const overlap = findInfo(scanners);
  let max = 0;
  for (let i = 0; i < scanners.length; i++) {
    for (let j = i + 1; j < scanners.length; j++) {
      max = Math.max(max, abs(overlap[i].location, overlap[j].location));
    }
  }
  return max;
}

export default [part1, part2];
