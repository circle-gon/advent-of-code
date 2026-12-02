const LOOKUP = Object.freeze({
  __proto__: null,
  0: "0000",
  1: "0001",
  2: "0010",
  3: "0011",
  4: "0100",
  5: "0101",
  6: "0110",
  7: "0111",
  8: "1000",
  9: "1001",
  A: "1010",
  B: "1011",
  C: "1100",
  D: "1101",
  E: "1110",
  F: "1111",
});

function parse(input) {
  return input
    .split("")
    .map((i) => LOOKUP[i])
    .join("");
}

function getVal(str, o, l) {
  return parseInt(str.slice(o, o + l), 2);
}

function findValue(str, o) {
  let version = getVal(str, o, 3);
  const id = getVal(str, o + 3, 3);
  let value = 0;
  let offset = 0;

  if (id !== 4) {
    const after = str[o + 6];
    const values = [];
    if (after === "0") {
      const len = getVal(str, o + 7, 15);
      let seen = 0;
      while (seen < len) {
        const [ve, v, of] = findValue(str, o + 22 + seen);
        seen += of;
        version += ve;
        values.push(v);
      }
      offset = seen + 22;
    } else {
      const len = getVal(str, o + 7, 11);
      let add = 0;
      for (let i = 0; i < len; i++) {
        const [ve, v, of] = findValue(str, o + 18 + add);
        add += of;
        version += ve;
        values.push(v);
      }
      offset = add + 18;
    }
    switch (id) {
      case 0:
        return [version, values.reduce((a, b) => a + b), offset];
      case 1:
        return [version, values.reduce((a, b) => a * b), offset];
      case 2:
        return [version, values.reduce((a, b) => Math.min(a, b)), offset];
      case 3:
        return [version, values.reduce((a, b) => Math.max(a, b)), offset];
      case 5:
        return [version, values[0] > values[1] ? 1 : 0, offset];
      case 6:
        return [version, values[0] < values[1] ? 1 : 0, offset];
      case 7:
        return [version, values[0] === values[1] ? 1 : 0, offset];
    }
  } else {
    offset = 6;
    while (str[o + offset] === "1") {
      value = 16 * value + getVal(str, o + offset + 1, 4);
      offset += 5;
    }
    value = 16 * value + getVal(str, o + offset + 1, 4);
    offset += 5;
    return [version, value, offset];
  }
}

function part1(input) {
  const bits = parse(input);
  return findValue(bits, 0)[0];
}

function part2(input) {
  const bits = parse(input);
  return findValue(bits, 0)[1];
}

export default [part1, part2];
