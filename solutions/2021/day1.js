function parse(input) {
  return input.split("\n").map((i) => Number(i));
}

function part1(input) {
  const nums = parse(input);
  let r = 0;
  for (let i = 1; i < nums.length; i++) {
    if (nums[i] > nums[i - 1]) r++;
  }
  return r;
}

function part2(input) {
  const nums = parse(input);
  let r = 0;
  for (let i = 3; i < nums.length; i++) {
    const sum1 = nums[i - 3] + nums[i - 2] + nums[i - 1];
    const sum2 = nums[i - 2] + nums[i - 1] + nums[i];
    if (sum2 > sum1) r++;
  }
  return r;
}

export default [part1, part2];
