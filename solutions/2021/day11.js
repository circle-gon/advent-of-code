function parse(input) {
  return input.split("\n").map((i) => i.split("").map(Number));
}

function part1(input) {
  const nums = parse(input);
  let flashes = 0;
  const itemsCopy = [];
  for (let j = 0; j < nums.length; j++) {
    for (let k = 0; k < nums[0].length; k++) {
      itemsCopy.push([j, k]);
    }
  }
  const flashed = Array(nums.length)
    .fill()
    .map(() => Array(nums[0].length).fill(false));
  for (let i = 0; i < 100; i++) {
    const items = itemsCopy.slice();
    while (items.length > 0) {
      const [j, k] = items.pop();
      if (flashed[j][k]) continue;
      nums[j][k]++;
      if (nums[j][k] > 9) {
        nums[j][k] = 0;
        flashed[j][k] = true;
        flashes++;
        for (let l = j - 1; l <= j + 1; l++) {
          for (let m = k - 1; m <= k + 1; m++) {
            if (
              l < 0 ||
              m < 0 ||
              l >= nums.length ||
              m >= nums[0].length ||
              (l === j && m === k)
            )
              continue;
            items.push([l, m]);
          }
        }
      }
    }

    for (const row of flashed)
      for (let i = 0; i < row.length; i++) {
        row[i] = false;
      }
  }

  return flashes;
}

function part2(input) {
  const nums = parse(input);
  const itemsCopy = [];
  for (let j = 0; j < nums.length; j++) {
    for (let k = 0; k < nums[0].length; k++) {
      itemsCopy.push([j, k]);
    }
  }
  const flashed = Array(nums.length)
    .fill()
    .map(() => Array(nums[0].length).fill(false));
  let step = 0;
  while (true) {
    step++;

    // Increase all by one, then check flashes
    const items = itemsCopy.slice();
    while (items.length > 0) {
      const [j, k] = items.pop();
      if (flashed[j][k]) continue;
      nums[j][k]++;
      if (nums[j][k] > 9) {
        nums[j][k] = 0;
        flashed[j][k] = true;
        for (let l = j - 1; l <= j + 1; l++) {
          for (let m = k - 1; m <= k + 1; m++) {
            if (
              l < 0 ||
              m < 0 ||
              l >= nums.length ||
              m >= nums[0].length ||
              (l === j && m === k)
            )
              continue;
            items.push([l, m]);
          }
        }
      }
    }

    let allTrue = true;
    for (const row of flashed)
      for (let i = 0; i < row.length; i++) {
        if (!row[i]) allTrue = false;
        row[i] = false;
      }
    if (allTrue) return step;
  }
}

export default [part1, part2];
