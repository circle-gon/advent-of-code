function parse(input) {
  // We represent numbers with Open, Number, and Close
  const adds = [];
  for (const line of input.split("\n")) {
    let value = 0;
    let seen = false;
    const out = [];
    const depths = [];
    let depth = 0;
    for (const char of line) {
      const idx = "0123456789".indexOf(char);
      if (idx !== -1) {
        value = 10 * value + idx;
        seen = true;
      } else {
        if (seen) {
          out.push(value);
          depths.push(depth);
          value = 0;
          seen = false;
        }
        if (char === "[") depth++;
        if (char === "]") depth--;
      }
    }
    adds.push([out, depths]);
  }
  return adds;
}

function add([a, ad], [b, bd]) {
  const out = [...a, ...b];
  const depths = [...ad, ...bd].map((i) => i + 1);
  // Explode, then splice, since splicing can be handled to never need to explode
  let write = 0;
  for (let i = 0; i < out.length; i++) {
    const value = out[i];
    if (depths[i] === 5) {
      // Explode
      if (write > 0) out[write - 1] += value;
      if (i + 2 < out.length) out[i + 2] += out[i + 1];
      out[write] = 0;
      depths[write] = 4;
      write++;
      i++;
    } else {
      out[write] = value;
      depths[write] = depths[i];
      write++;
    }
  }
  out.length = write;
  depths.length = write;

  // Splice
  let i = 0;
  while (i < out.length) {
    const value = out[i];
    if (value < 10) {
      i++;
      continue;
    }

    if (depths[i] === 4) {
      if (i > 0) out[i - 1] += Math.floor(value / 2);
      if (i < out.length - 1) out[i + 1] += Math.ceil(value / 2);
      out[i] = 0;
      if (i > 0) i--;
    } else {
      // Shift to right
      for (let j = out.length; j > i + 1; j--) {
        depths[j] = depths[j - 1];
        out[j] = out[j - 1];
      }
      out[i] = Math.floor(value / 2);
      out[i + 1] = Math.ceil(value / 2);
      depths[i]++;
      depths[i + 1] = depths[i];
    }
  }

  return [out, depths];
}

function magnitude([a, depth]) {
  const stack = [];
  for (let i = 0; i < a.length; i++) {
    stack.push([depth[i], a[i]]);
    while (stack.length >= 2) {
      const top = stack.at(-1);
      const next = stack.at(-2);
      if (next[0] !== top[0]) break;
      stack.pop();
      stack.pop();
      stack.push([top[0] - 1, 3 * next[1] + 2 * top[1]]);
    }
  }
  return stack[0][1];
}

function part1(input) {
  const adds = parse(input);
  const result = adds.reduce((a, b) => add(a, b));
  return magnitude(result, 0);
}

function part2(input) {
  const adds = parse(input);

  let max = 0;
  for (const el of adds) {
    for (const el2 of adds) {
      if (el === el2) continue;
      max = Math.max(max, magnitude(add(el, el2), 0));
    }
  }
  return max;
}

export default [part1, part2];
