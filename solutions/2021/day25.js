function parse(input) {
  const board = input
    .split("\n")
    .map((i) => i.split("").map((j) => ".v>".indexOf(j)));
  return [new Uint8Array(board.flat()), board.length, board[0].length];
}

function part1(input) {
  let [board, y, x] = parse(input);
  let trials = 0;
  while (trials < 1000) {
    trials++;
    let worked = false;
    for (let i = 0; i < y; i++) {
      let firstEl = 0;
      let j = 0;
      {
        firstEl = board[i * x + j];
        if (board[i * x + j] === 2 && (board[i * x + (j + 1)] & 3) === 0) {
          board[i * x + j] = 0;
          board[i * x + (j + 1)] = 2;
          j++;
          worked = true;
        } else {
          board[i * x + j] &= 3;
        }
        j++;
      }
      for (; j < x - 1; j++) {
        if (board[i * x + j] === 2 && (board[i * x + (j + 1)] & 3) === 0) {
          board[i * x + j] = 0;
          board[i * x + (j + 1)] = 2;
          j++;
          worked = true;
        } else {
          board[i * x + j] &= 3;
        }
      }
      if (j === x - 1) {
        if (board[i * x + j] === 2 && (firstEl & 3) === 0) {
          board[i * x + j] = 0;
          board[i * x + 0] = 2;
          j++;
          worked = true;
        } else {
          board[i * x + j] &= 3;
        }
      }
    }

    for (let i = 0; i < y - 1; i++) {
      for (let j = 0; j < x; j++) {
        if (board[i * x + j] === 1 && board[(i + 1) * x + j] === 0) {
          board[i * x + j] = 4;
          board[(i + 1) * x + j] = 5;
          worked = true;
        }
      }
    }
    {
      const i = y - 1;
      for (let j = 0; j < x; j++) {
        if (board[i * x + j] === 1 && board[0 * x + j] === 0) {
          board[i * x + j] = 0;
          board[0 * x + j] = 1;
          worked = true;
        }
      }
    }

    if (!worked) return trials;
  }
}

export default [part1];
