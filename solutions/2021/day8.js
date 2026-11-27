function parse(input) {
  return input.split("\n").map((i) => {
    const [l, r] = i.split(" | ").map((j) => j.split(" "));
    return [l.map((j) => new Set(j)), r.map((j) => j.split(""))];
  });
}

function part1(input) {
  const nums = parse(input);
  let inst = 0;
  for (const [, latter] of nums) {
    for (const item of latter) {
      if ([2, 3, 4, 7].includes(item.length)) inst++;
    }
  }
  return inst;
}

function unwrap(set) {
  return set[Symbol.iterator]().next().value;
}

const all = new Set("abcdefg");
function solve(mapping) {
  // Figure out left
  const [quest, res] = mapping;
  const one = quest.find((i) => i.size === 2);
  const four = quest.find((i) => i.size === 4);
  const seven = quest.find((i) => i.size === 3);
  const a = unwrap(seven.difference(one));
  const cf = one;
  const bd = four.difference(one);
  const cde = new Set(
    quest.filter((i) => i.size === 6).map((i) => unwrap(all.difference(i))),
  );
  const ce = quest
    .map((i) => all.difference(i))
    .find((i) => i.size === 2 && i.intersection(cde).size === 2);
  const d = unwrap(cde.difference(ce));
  const b = unwrap(bd.difference(new Set(d)));
  const c = unwrap(ce.intersection(cf));
  const e = unwrap(ce.difference(new Set(c)));
  const f = unwrap(cf.difference(new Set(c)));
  const g = unwrap(all.difference(new Set([a, b, c, d, e, f])));
  const r = {
    [a]: "a",
    [b]: "b",
    [c]: "c",
    [d]: "d",
    [e]: "e",
    [f]: "f",
    [g]: "g",
  };
  return res.reduce(
    (a, i, j) =>
      getNum(
        i
          .map((j) => r[j])
          .sort()
          .join(""),
      ) *
        10 ** (3 - j) +
      a,
    0,
  );
}

function getNum(item) {
  return [
    "abcefg",
    "cf",
    "acdeg",
    "acdfg",
    "bcdf",
    "abdfg",
    "abdefg",
    "acf",
    "abcdefg",
    "abcdfg",
  ].indexOf(item);
}

function part2(input) {
  const nums = parse(input);
  return nums.reduce((a, b) => a + solve(b), 0);
}

export default [part1, part2];
