function parse(input) {
  const digits = input.split(/[= .,]+/g);
  return [
    Number(digits[3]),
    Number(digits[4]),
    Number(digits[6]),
    Number(digits[7]),
  ];
}

function quadratic(a, b, c) {
  return (-b + Math.sqrt(b * b - 4 * a * c)) / (2 * a);
}

function part1(input) {
  const [x, xh, y, yh] = parse(input);
  // The value is (2v - K + 1)/2*K, which needs to be between y and yh at some point
  for (let i = 100; i >= 1; i--) {
    // 2y<=(2v-K+1)*K<=2yh
    // 2y <= (2v+1)K - K^2 <= 2yh
    // -2yh <= K^2 - (2v+1)K <= -2y
    const lower = Math.ceil(quadratic(1, -(2 * i + 1), 2 * yh));
    const upper = Math.floor(quadratic(1, -(2 * i + 1), 2 * y));

    if (lower <= upper) return (i * (i + 1)) / 2;
  }
}

function part2(input) {
  const [x, xh, y, yh] = parse(input);
  // The value is (2v - K + 1)/2*K, which needs to be between y and yh at some point
  let count = 0;
  for (let i = 300; i >= -300; i--) {
    const lower = Math.ceil(quadratic(1, -(2 * i + 1), 2 * yh));
    const upper = Math.floor(quadratic(1, -(2 * i + 1), 2 * y));
    if (lower > upper) continue;

    for (let j = 300; j >= 1; j--) {
      // 2y<=(2v-K+1)*K<=2yh
      // 2y <= (2v+1)K - K^2 <= 2yh
      // -2yh <= K^2 - (2v+1)K <= -2y

      for (let k = lower; k <= upper; k++) {
        // X, X - 1, X - , X - k + 1 -> (v + max(v-K+1, 0))/2*K
        const xtime = k >= j ? (j * (j + 1)) / 2 : ((2 * j - k + 1) / 2) * k;
        if (xtime >= x && xtime <= xh) {
          count++;
          break;
        }
      }
    }
  }
  return count;
}

export default [part1, part2];
