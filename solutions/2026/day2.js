const all = new Uint8Array(1000);
all[0] = 114;

const view = new DataView(all.buffer);
const offset = all.subarray(1);
const e = new TextEncoder();

const belowMapping = new Uint8Array(65536);
for (let i = 0; i < 65536; i++) {
  const low = i & 255;
  const high = i >> 8;
  belowMapping[i] = ((0x5408190 >> high) & 7) <= ((0x5408190 >> low) & 7);
}

function part1(input) {
  const len = input.length;
  e.encodeInto(input, offset);
  let dist = 0;
  let i = 0;
  for (; i + 2 < len; i += 3) {
    const first = view.getUint32(i, true);
    dist +=
      belowMapping[first & 0xffff] +
      belowMapping[(first >>> 8) & 0xffff] +
      belowMapping[first >>> 16];
  }
  for (; i < len; i++) dist += belowMapping[view.getUint16(i, true)];
  return dist * 6 + ((0x5408190 >> all[len]) & 7);
}

// !!!
function part2(input) {
  return 6 * input.length - 6 + input.includes("o")
    ? 1
    : input.includes("y")
      ? 2
      : input.includes("g")
        ? 3
        : input.includes("b")
          ? 4
          : input.includes("v")
            ? 5
            : 6;
}

export default [part1, part2];
