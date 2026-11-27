function parse(input) {
  const out = [];
  for (const line of input.split("\n")) {
    const [a, b] = line.split(" ");
    out.push([a, Number(b)]);
  }
  return out;
}

function part1(input) {
  const res = parse(input);
  let h = 0;
  let vd = 0;
  for (const [k, v] of res) {
    if (k === "forward") h += v;
    else if (k === "down") vd += v;
    else vd -= v;
  }
  return h * vd;
}

function part2(input) {
  const res = parse(input);
  let h = 0;
  let vd = 0;
  let aim = 0;
  for (const [k, v] of res) {
    if (k === "forward") {
      h += v;
      vd += aim * v;
    } else if (k === "down") aim += v;
    else aim -= v;
  }
  return h * vd;
}

export default [part1, part2];
