function getIndex(index1, index2, v, lower) {
  const arr = lower ? index1 : index2;
  let idx = arr.indexOf(v);
  if (idx === -1) {
    idx = arr.length;
    arr.push(v);
  }
  return idx;
}

function parse(input) {
  const indices = [];
  const indices2 = [];

  const values = [];
  for (const line of input.split("\n")) {
    const [a, b] = line.split("-");

    const aLower = a.toLowerCase() === a;
    const bLower = b.toLowerCase() === b;
    let aIdx = getIndex(indices, indices2, a, aLower);
    let bIdx = getIndex(indices, indices2, b, bLower);

    values.push([aIdx, aLower, bIdx, bLower]);
  }

  const startI = indices.indexOf("start");
  const endI = indices.indexOf("end");
  const paths = Array(indices.length + indices2.length)
    .fill()
    .map(() => []);
  for (let [aIdx, aLower, bIdx, bLower] of values) {
    if (!aLower) aIdx += indices.length;
    if (!bLower) bIdx += indices.length;
    if (bIdx !== startI) paths[aIdx].push(bIdx);
    if (aIdx !== startI) paths[bIdx].push(aIdx);
  }

  return [paths, indices.length, startI, endI];
}

function solve(input, part) {
  const [paths, lower, start, end] = parse(input);

  const cache = new Uint32Array(256 * 15);
  function getCount(source, seen) {
    const key = source * 256 + seen;
    if (cache[key] !== 0) return cache[key];
    if (source === end) return 1;
    let sum = 0;
    for (const target of paths[source]) {
      let newSeen = seen;
      if (target < lower && (seen & (1 << target)) !== 0) {
        if (part && (seen & (1 << 7)) === 0) newSeen |= 1 << 7;
        else continue;
      }

      newSeen |= (1 << target) & (target < lower ? 127 : 0);
      sum += getCount(target, newSeen);
    }

    cache[key] = sum;
    return sum;
  }

  return getCount(start, 1 << start);
}

function part1(input) {
  return solve(input, false);
}

function part2(input) {
  return solve(input, true);
}

export default [part1, part2];
