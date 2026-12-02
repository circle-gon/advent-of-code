function parse(input) {
  const nums = [];
  let current = 0;
  let seen = false;
  let neg = false;
  for (let i = 0; i < input.length; i++) {
    const char = input.charCodeAt(i);
    if (char >= 48 && char <= 57) {
      current = 10 * current + char - 48;
      seen = true;
    } else if (char === 45) neg = true;
    else if (seen) {
      nums.push(neg ? -current : current);
      current = 0;
      seen = false;
      neg = false;
    }
  }
  return nums;
}

function solve(input, greedy) {
  const nums = parse(input);
  const top = [];
  const values = Array(14).fill(0);
  for (let i = 13; i >= 0; i--) {
    const a = nums[10 * i + 2];
    // The pattern is
    // z = (z / A) * 26 + (w + C) when (z % 26) + B !== w
    // z = z / A otherwise (z % 26) + B === w
    if (a === 26) {
      // Push the current item
      top.push(i);
    } else {
      // a === 1 here, simplify
      // 26 * (XYZ) + nums[term], so nums[term] = c[i]
      values[i] = top.pop();
    }
  }

  const onums = Array(14).fill(0);
  for (let i = 0; i < 14; i++) {
    // Number already chosen
    if (onums[i] !== 0) continue;
    const comp = values[i];

    // Choose a number, being careful to fulfill our obligations
    // b[term] = c[i]
    // w[term] - b[term] = w[i] + c[i]
    // w[term] = w[i] + c[i] + b[term]
    const constant = nums[10 * comp + 3] + nums[10 * i + 9];
    const ourNumber = greedy(constant);
    const theirs = ourNumber + constant;
    onums[i] = ourNumber;
    onums[comp] = theirs;
  }

  return onums.join("");
}

function part1(input) {
  return solve(input, (x) => 9 - Math.max(x, 0));
}

function part2(input) {
  return solve(input, (x) => 1 - Math.min(x, 0));
}

export default [part1, part2];
