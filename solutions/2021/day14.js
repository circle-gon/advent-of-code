function getIndex(arr, v) {
  let idx = arr.indexOf(v);
  if (idx === -1) {
    idx = arr.length;
    arr.push(v);
  }
  return idx;
}

function parse(input) {
  const [source, rules] = input.split("\n\n");

  const map = new Map();
  const indices = [];
  for (const line of rules.split("\n")) {
    const [s, t] = line.split(" -> ");

    const a = getIndex(indices, s[0]);
    const b = getIndex(indices, s[1]);
    const c = getIndex(indices, t);

    map.set(a * 26 + b, c);
  }
  return [source.split("").map((i) => indices.indexOf(i)), map, indices.length];
}

function solve(input, trials) {
  const [source, map, count] = parse(input);

  const sum = Array(count).fill(0);
  let pairs = Array(count * count).fill(0);
  let pairs2 = Array(count * count).fill(0);

  for (let i = 1; i < source.length; i++) {
    sum[source[i]]++;
    pairs[count * source[i - 1] + source[i]]++;
  }
  sum[source[0]]++;

  for (let i = 0; i < trials; i++) {
    for (let j = 0; j < count; j++) {
      for (let k = 0; k < count; k++) {
        const one = pairs[j * count + k];
        const rule = map.get(j * 26 + k);
        pairs2[j * count + rule] += one;
        pairs2[rule * count + k] += one;
        sum[rule] += one;
      }
    }

    const tmp = pairs;
    pairs = pairs2;
    pairs2 = tmp;
    pairs2.fill(0);
  }

  let largest = 0,
    smallest = 0;
  for (let k = 0; k < count; k++) {
    const v = sum[k];
    if (v === 0) continue;
    if (v > sum[largest]) largest = k;
    if (v < sum[smallest]) smallest = k;
  }
  return sum[largest] - sum[smallest];
}

function part1(input) {
  return solve(input, 10);
}

function part2(input) {
  return solve(input, 40);
}

export default [part1, part2];
