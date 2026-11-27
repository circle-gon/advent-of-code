function parse(input) {
  return input.split(",").map(Number);
}

function part1(input) {
  const nums = parse(input);
  const small = Math.min(...nums);
  const big = Math.max(...nums);
  let result = Infinity;
  for (let i = small; i <= big; i++) {
    const sum = nums.reduce((a, b) => a + Math.abs(b - i), 0);
    result = Math.min(result, sum);
  }
  return result;
}

function part2(input) {
  const nums = parse(input);
  const small = Math.min(...nums);
  const big = Math.max(...nums);
  let result = Infinity;
  for (let i = small; i <= big; i++) {
    const sum = nums.reduce(
      (a, b) => a + (Math.abs(b - i) * (Math.abs(b - i) + 1)) / 2,
      0,
    );
    result = Math.min(result, sum);
  }
  return result;
}

export default [part1, part2];
