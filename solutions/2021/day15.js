function parse(input) {
  const o = input.split("\n").map((i) => i.split("").map(Number));
  return [new Uint8Array(o.flat()), o.length, o[0].length];
}

const dir = [-1, 0, 1, 0, 0, 1, 0, -1];

function solve([nums, yDim, xDim]) {
  const buckets = Array(16)
    .fill()
    .map(() => new Uint16Array(512));
  const lengths = new Uint16Array(16);
  const seen = new Uint8Array(xDim * yDim);
  // Value is already 0
  lengths[0] = 1;
  seen[0] = true;

  let count = 1,
    bidx = 0,
    dist = 0;

  while (count > 0) {
    const bucket = buckets[bidx];
    for (let j = 0; j < lengths[bidx]; j++) {
      for (let i = 0; i < dir.length; i += 2) {
        const xi = bucket[2 * j] + dir[i];
        const yi = bucket[2 * j + 1] + dir[i + 1];
        if (xi < 0 || yi < 0 || xi >= xDim || yi >= yDim) continue;
        if (seen[yi * xDim + xi]) continue;
        const ndist = nums[yi * xDim + xi];
        if (xi === xDim - 1 && yi === yDim - 1) return dist + ndist;

        const obucket = buckets[(bidx + ndist) % 16];
        const olength = lengths[(bidx + ndist) % 16];
        obucket[2 * olength] = xi;
        obucket[2 * olength + 1] = yi;
        lengths[(bidx + ndist) % 16]++;
        seen[yi * xDim + xi] = true;
        count++;
      }
    }
    count -= lengths[bidx];
    lengths[bidx] = 0;
    bidx = (bidx + 1) % 16;
    dist++;
  }

  return "Is your input bad?";
}

function part1(input) {
  return solve(parse(input));
}

function part2(input) {
  const [nums, yd, xd] = parse(input);
  const newTA = new Uint8Array(yd * xd * 25);
  for (let i = 0; i < yd * 5; i++) {
    for (let j = 0; j < xd * 5; j++) {
      const origI = i % yd;
      const origJ = j % xd;
      const iinc = Math.floor(i / yd);
      const jinc = Math.floor(j / xd);
      newTA[i * xd * 5 + j] =
        ((nums[origI * xd + origJ] + iinc + jinc - 1) % 9) + 1;
    }
  }
  return solve([newTA, yd * 5, xd * 5]);
}

export default [part1, part2];
