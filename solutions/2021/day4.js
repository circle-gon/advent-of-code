function parse(input) {
  const [nums, ...boards] = input.split("\n\n");
  const tnums = nums.split(",").map((i) => Number(i));
  const tboards = boards.map((i) =>
    i.split("\n").map((j) =>
      j
        .trim()
        .split(/\s+/g)
        .map((k) => Number(k)),
    ),
  );
  return [tnums, tboards];
}

function part1(input) {
  const [nums, boards] = parse(input);
  const marked = Array(boards.length)
    .fill()
    .map(() =>
      Array(5)
        .fill()
        .map(() => Array(5).fill(false)),
    );
  for (const num of nums) {
    for (const [boardIdx, board] of boards.entries()) {
      const m = marked[boardIdx];
      const marked1 = board.findIndex((j) => j.includes(num));
      if (marked1 === -1) continue;
      const marked2 = board[marked1].indexOf(num);
      m[marked1][marked2] = true;
      // Check winning

      let winning = false;
      for (let i = 0; i < 5; i++) {
        if (m[i].every((i) => i === true)) winning = true;

        let mayWinning = true;
        for (let j = 0; j < 5; j++) {
          if (m[j][i] !== true) mayWinning = false;
        }
        winning |= mayWinning;
      }

      if (winning) {
        // Find sum
        let sum1 = 0;

        for (const [i, row] of m.entries()) {
          for (const [j, col] of row.entries()) {
            if (!col) sum1 += board[i][j];
          }
        }
        return sum1 * num;
      }
    }
  }
}

function part2(input) {
  const [nums, boards] = parse(input);
  const marked = Array(boards.length)
    .fill()
    .map(() =>
      Array(5)
        .fill()
        .map(() => Array(5).fill(false)),
    );
  let lastWin = 0;
  const alreadyWon = new Set();
  for (const num of nums) {
    for (const [boardIdx, board] of boards.entries()) {
      if (alreadyWon.has(boardIdx)) continue;

      const m = marked[boardIdx];
      const marked1 = board.findIndex((j) => j.includes(num));
      if (marked1 === -1) continue;
      const marked2 = board[marked1].indexOf(num);
      m[marked1][marked2] = true;
      // Check winning

      let winning = false;
      for (let i = 0; i < 5; i++) {
        if (m[i].every((i) => i === true)) winning = true;

        let mayWinning = true;
        for (let j = 0; j < 5; j++) {
          if (m[j][i] !== true) mayWinning = false;
        }
        winning |= mayWinning;
      }

      if (winning) {
        alreadyWon.add(boardIdx);
        // Find sum
        let sum1 = 0;

        for (const [i, row] of m.entries()) {
          for (const [j, col] of row.entries()) {
            if (!col) sum1 += board[i][j];
          }
        }
        lastWin = num * sum1;
      }
    }
  }

  return lastWin;
}

export default [part1, part2];
