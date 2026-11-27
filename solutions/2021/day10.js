function parse(input) {
  return input.split("\n");
}

function part1(input) {
  const lines = parse(input);
  let score = 0;
  for (const line of lines) {
    const stack = [];
    for (const char of line) {
      if ("([{<".includes(char)) stack.push(char);

      const bidx = ")]}>".indexOf(char);
      if (bidx !== -1 && stack.pop() !== "([{<"[bidx]) {
        // Bad character
        score += [3, 57, 1197, 25137][bidx];
      }
    }
  }
  return score;
}

function part2(input) {
  const lines = parse(input);
  const scores = [];
  for (const line of lines) {
    const stack = [];
    let corrupted = false;
    for (const char of line) {
      if ("([{<".includes(char)) stack.push(char);

      const bidx = ")]}>".indexOf(char);
      if (bidx !== -1 && stack.pop() !== "([{<"[bidx]) {
        corrupted = true;
        break;
      }
    }

    if (!corrupted) {
      scores.push(
        stack
          .toReversed()
          .map((i) => "([{<".indexOf(i) + 1)
          .reduce((a, b) => 5 * a + b, 0),
      );
    }
  }
  scores.sort((a, b) => a - b);
  return scores[(scores.length - 1) / 2];
}

export default [part1, part2];
