function parse(input) {
  return input.split("\n").map((i) => i.split("").map((j) => Number(j)));
}

function toBin(arr) {
  return arr.reduce((a, b, i) => a + b * (1 << (arr.length - i - 1)), 0);
}

function part1(input) {
  const nums = parse(input);
  const sums = nums
    .reduce((a, b) => a.map((i, j) => i + b[j]), Array(nums[0].length).fill(0))
    .map((i) => (i > nums.length / 2 ? 1 : 0));
  const oppSums = sums.map((i) => (i === 0 ? 1 : 0));
  const sum1 = toBin(sums);
  const sum2 = toBin(oppSums);
  return sum1 * sum2;
}

function findCriteria(nums, kind) {
  let bitIdx = 0;
  while (nums.length > 1) {
    const common =
      (nums.reduce((a, b) => a + b[bitIdx], 0) >= nums.length / 2) ^ kind
        ? 1
        : 0;
    nums = nums.filter((i) => i[bitIdx] === common);
    bitIdx++;
  }
  return toBin(nums[0]);
}

function part2(input) {
  const nums = parse(input);
  const oxy = findCriteria(nums, false);
  const gen = findCriteria(nums, true);
  return oxy * gen;
}

export default [part1, part2];
