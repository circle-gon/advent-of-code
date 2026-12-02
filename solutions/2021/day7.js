function parse(input) {
  return input.split(",").map(Number);
}

function part1(input) {
  const nums = parse(input);
  nums.sort((a, b) => a - b);
  const i = nums[nums.length / 2];
  const sum = nums.reduce((a, b) => a + Math.abs(b - i), 0);
  return sum;
}

function part2(input) {
  const nums = parse(input);
  const avg = nums.reduce((a, b) => a + b) / nums.length;
  const i = Math.floor(avg);
  const i2 = Math.ceil(avg);
  const sum = nums.reduce(
    (a, b) => a + (Math.abs(b - i) * (Math.abs(b - i) + 1)) / 2,
    0,
  );
  const sum2 = nums.reduce(
    (a, b) => a + (Math.abs(b - i2) * (Math.abs(b - i2) + 1)) / 2,
    0,
  );
  return Math.min(sum, sum2);
}

export default [part1, part2];
