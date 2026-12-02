const all = new Uint8Array(1000);
const e = new TextEncoder();
const dist = new Uint16Array(6);

function part1(input) {
  e.encodeInto(input, all);
  let pos = 0;
  let dist = 0;
  for (let i = 0; i < input.length; i++) {
    const num = (0x5408190 >> all[i]) & 7;
    dist += (num <= pos ? 6 : 0) + num - pos;
    pos = num;
  }
  return dist;
}

function part2(input) {
  e.encodeInto(input, all);
  for (let i = 0; i < input.length; i++) {
    dist[(0x5408190 >> all[i]) & 7]++;
  }

  // Add first
  let sum = dist[0] * 6;
  dist[0] = 0;
  let prevMarked = 0;
  for (let i = 5; i > 0; i--) {
    if (dist[i] !== 0) {
      sum += i - prevMarked + (i <= prevMarked ? 6 : 0) + 6 * (dist[i] - 1);
      prevMarked = i;
    }
    dist[i] = 0;
  }
  return sum;
}

export default [part1, part2];
