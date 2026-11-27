function parse(input) {
  return input.split("\n").map((i) => i.split("").map(Number));
}

function part1(input) {
  const nums = parse(input);
  let sum = 0;
  for (const [i, row] of nums.entries()) {
    for (const [j, num] of row.entries()) {
      let allLow = true;
      for (const [xi, yi] of [
        [-1, 0],
        [1, 0],
        [0, 1],
        [0, -1],
      ]) {
        const ni = xi + i;
        const nj = yi + j;
        if (ni < 0 || nj < 0 || ni >= nums.length || nj >= nums[0].length)
          continue;
        if (num >= nums[ni][nj]) allLow = false;
      }
      if (allLow) sum += num + 1;
    }
  }
  return sum;
}

function part2(input) {
  const nums = parse(input);
  const seen = Array(nums.length)
    .fill()
    .map(() => Array(nums[0].length).fill(false));
  const sizes = [];
  for (let i = 0; i < nums.length; i++) {
    for (let j = 0; j < nums[0].length; j++) {
      if (seen[i][j]) continue;
      const queue = [[j, i]];
      let count = 0;
      while (queue.length > 0) {
        const [x, y] = queue.pop();
        if (x < 0 || y < 0 || x >= nums[0].length || y >= nums.length) continue;
        if (seen[y][x]) continue;
        if (nums[y][x] === 9) continue;
        count++;
        seen[y][x] = true;
        for (const [xi, yi] of [
          [-1, 0],
          [1, 0],
          [0, 1],
          [0, -1],
        ]) {
          queue.push([x + xi, y + yi]);
        }
      }
      sizes.push(count);
    }
  }
  sizes.sort((a, b) => b - a);
  return sizes[0] * sizes[1] * sizes[2];
}

export default [part1, part2];
