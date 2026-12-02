import { Heap } from "/externals.js";

function parse(input) {
  const letters = [];
  for (const char of input) {
    const idx = "ABCD".indexOf(char);
    if (idx !== -1) letters.push(idx);
  }
  return letters;
}

function hash(x, roomLength) {
  // The hash is actually lossy but no one cares!
  let b = 0;
  for (let i = 0; i < 7 + roomLength * 4; i++) {
    b = (b * 5 + x[i]) & -1;
  }
  return b;
}

const modifier = [1, 10, 100, 1000];

function getNext(current, roomLength) {
  // For each person in current, we attempt to generates moves
  const moves = [];
  top: for (let i = 0; i < 7 + roomLength * 4; i++) {
    const idx = current[i];
    if (idx === 4) continue;
    if (i < 7) {
      // Must move into a room
      const targetBase = 7 + idx * roomLength;

      // The room must be correct
      let tidx = targetBase + roomLength;
      for (let j = targetBase; j < targetBase + roomLength; j++) {
        if (current[j] !== 4) {
          tidx = j;
          break;
        }
      }
      if (tidx === targetBase) continue;
      // Check that the rest is correct
      for (let j = tidx; j < targetBase + roomLength; j++) {
        if (current[j] !== idx) continue top;
      }
      const mod = tidx - targetBase - 1;

      // Attempt to move to mod
      let cost = 0;
      if (i <= 1 + idx) {
        // Moving right
        const leftIdx = 1 + idx;
        for (let j = i + 1; j <= leftIdx; j++)
          if (current[j] !== 4) continue top;
        // We're safe to move, just eval cost
        cost = 2 * (leftIdx - i) + (i === 0 ? -1 : 0);
      } else {
        // Moving left
        const rightIdx = 2 + idx;
        for (let j = rightIdx; j <= i - 1; j++)
          if (current[j] !== 4) continue top;
        cost = 2 * (i - rightIdx) + (i === 6 ? -1 : 0);
      }

      const total = (cost + 2 + mod) * modifier[idx];
      const next = current.slice();
      next[i] = 4;
      next[targetBase + mod] = idx;
      moves.push([total, next]);
    } else {
      // Hmm...?
      const targetBase = 7 + idx * roomLength;

      if (i >= targetBase && i < targetBase + roomLength) {
        let allCorrect = true;
        for (let j = i + 1; j < targetBase + roomLength; j++) {
          if (current[j] !== idx) allCorrect = false;
        }
        if (allCorrect) continue;
      }

      // Can we move out?
      const base = ((i - 7) & ~(roomLength - 1)) + 7;
      for (let j = base; j < i; j++) {
        // Can't move up
        if (current[j] !== 4) continue top;
      }

      // Move out, somehow
      // Just move to hallway, since the next turn will move to room if that is the best choice
      // The shift is cheating (it only works for 2 and 4) but I was lazy
      const left = ((i - 7) >> (roomLength / 2)) + 1;
      const baseLeave = 2 + ((i - 7) & (roomLength - 1));

      let tidx = left + 1;
      let inc = 0;
      while (tidx < 7 && current[tidx] === 4) {
        // Valid to move right
        const next = current.slice();
        next[i] = 4;
        next[tidx] = idx;
        const cost = (baseLeave + inc) * modifier[idx];
        moves.push([cost, next]);

        tidx++;
        if (tidx === 6) inc++;
        else inc += 2;
      }

      tidx = left;
      inc = 0;
      while (tidx >= 0 && current[tidx] === 4) {
        // Valid to move left
        const next = current.slice();
        next[i] = 4;
        next[tidx] = idx;
        const cost = (baseLeave + inc) * modifier[idx];
        moves.push([cost, next]);

        tidx--;
        if (tidx === 0) inc++;
        else inc += 2;
      }
    }
  }
  return moves;
}

function solve(map, roomLength) {
  const target = Array(7).fill(4);
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < roomLength; j++) target.push(i);
  const heap = new Heap((a, b) => a[0] - b[0]);
  const costs = new Map();
  heap.push([0, map]);
  costs.set(hash(map, roomLength), 0);

  while (heap.length > 0) {
    const [cost, el] = heap.pop();
    if (el.every((i, j) => i === target[j])) return cost;

    for (const [ncost, nel] of getNext(el, roomLength)) {
      const tcost = cost + ncost;
      const h = hash(nel, roomLength);
      if (!costs.has(h) || tcost < costs.get(h)) {
        heap.push([tcost, nel]);
        costs.set(h, tcost);
      }
    }
  }
}

function part1(input) {
  const letters = parse(input);
  const map = Array(15).fill(4);
  for (const [i, letter] of letters.entries())
    map[7 + 2 * (i % 4) + (i >= 4 ? 1 : 0)] = letter;
  return solve(map, 2);
}

function part2(input) {
  const letters = parse(input);
  const map = Array(23).fill(4);
  for (const [i, letter] of letters.entries())
    map[7 + 4 * (i % 4) + (i >= 4 ? 3 : 0)] = letter;
  map[8] = 3;
  map[9] = 3;
  map[12] = 2;
  map[13] = 1;
  map[16] = 1;
  map[17] = 0;
  map[20] = 0;
  map[21] = 2;
  return solve(map, 4);
}

export default [part1, part2];
