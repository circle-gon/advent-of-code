function parse(input) {
  const [num, fold] = input.split("\n\n");
  const num1 = num.split("\n").map((i) => i.split(",").map(Number));
  const yfolds = [];
  const xfolds = [];
  let first = false;
  for (const line of fold.split("\n")) {
    const [a, b] = line.split(" ")[2].split("=");
    if (xfolds.length === 0 && yfolds.length === 0) first = a === "y";
    if (a === "y") yfolds.push(Number(b));
    else xfolds.push(Number(b));
  }

  return [num1, xfolds, yfolds, first];
}

function part1(input) {
  const [nums, xfolds, yfolds, first] = parse(input);

  const outNums = new Set();
  for (let [x, y] of nums) {
    if (first) {
      if (y > yfolds[0]) y = 2 * yfolds[0] - y;
    } else if (x > xfolds[0]) x = 2 * xfolds[0] - x;
    outNums.add(2000 * y + x);
  }
  return outNums.size;
}

function part2(input) {
  const [nums, xfolds, yfolds] = parse(input);

  const outNums = new Set();
  // Fold
  for (let [x, y] of nums) {
    for (const fold of xfolds) if (x > fold) x = 2 * fold - x;
    for (const fold of yfolds) if (y > fold) y = 2 * fold - y;
    outNums.add(2000 * y + x);
  }
  const el = document.createElement("pre");
  const all = [...outNums];

  let maxX = 0,
    maxY = 0;
  for (const value of all) {
    const x = value % 2000;
    const y = Math.floor(value / 2000);
    maxX = Math.max(maxX, x);
    maxY = Math.max(maxY, y);
  }

  const body = Array(maxY + 1)
    .fill()
    .map(() => Array(maxX + 1).fill("."));
  for (const value of all) {
    const x = value % 2000;
    const y = Math.floor(value / 2000);
    body[y][x] = "#";
  }
  el.textContent = body.map((i) => i.join("")).join("\n");
  return [el];
}

export default [part1, part2];
