const seen = new Uint8Array(900);
const input = new Uint8Array(10000);
const e = new TextEncoder();
function getSolve(rev, ex) {
  return Function(
    "_input",
    "input",
    "seen",
    "e",
    `
  e.encodeInto(_input, input);

  seen.fill(0);
  for (let i = 0; i < _input.length; i += ex ? 3 : 4) {
    const num =
      (input[i]) * (ex ? 10 : 100) +
      input[i + 1] * (ex ? 1 : 10) +
      (ex ? 0 : input[i + 2]) - (ex ? 11 *48 + 10 : 111*48+100);
    seen[num]++;
  }

  let top2 = rev ? 0 : 1 << 30,
    top1 = top2,
    top0 = top1;
  for (let i = 0; i < 900; i++) {
    const num = ((rev ? seen[i] : (seen[i] - 1) & 255) << 10) | i;
    if (num OP top2) {
      if (num OP top1) {
        top2 = top1;
        if (num OP top0) {
          top1 = top0;
          top0 = num;
        } else top1 = num;
      } else top2 = num;
    }
  }

  const base = ex ? 10 : 100;
  return (
    ((top0 & 1023) + base) * ((top1 & 1023) + base) * ((top2 & 1023) + base)
  )`
      .replaceAll("ex ", ex)
      .replaceAll("rev", rev)
      .replaceAll("OP", rev ? ">" : "<"),
  );
}

const sols = Array(4).fill(null);

function solve(inp, rev, ex) {
  const idx = (rev ? 2 : 0) + (ex ? 1 : 0);
  if (!sols[idx]) {
    const fn = getSolve(rev, ex);
    sols[idx] = (v) => fn(v, input, seen, e);
  }
  return sols[idx](inp);
}

function part1(input, _, example) {
  return solve(input, true, example);
}

function part2(input, _, example) {
  return solve(input, false, example);
}

export default [part1, part2];
