import code1 from "./code1";
import code2 from "./code2";
import { readFileSync } from "node:fs";

const WARMUP = 1000;
const RUNS = 10;
const method = code2[0];

const input = readFileSync("input.txt", { encoding: "utf8" }).trim();

const before = process.hrtime.bigint();
for (let i = 0; i < WARMUP; i++) method(input);
const after = process.hrtime.bigint();
const trials = Math.ceil(1e8 / (Number(after - before) / WARMUP));

const sols = [];
let temp = 0;
for (let j = 0; j < RUNS; j++) {
  const start = process.hrtime.bigint();
  for (let i = 0; i < trials; i++) sols.push(method(input));
  const after = process.hrtime.bigint();
  const time = Number(after - start) / trials;
  console.log("timing", time.toFixed(2), "ns");
  temp += time;
}
console.log("total timing", (temp / RUNS).toFixed(0), "ns");
console.log("trials", trials);
console.log(sols[Math.floor(sols.length * Math.random())]);
console.log();
