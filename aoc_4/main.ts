import { open } from "node:fs/promises";

function solution_two(barcode: string): number {
  let result = 0;

  const dictionary: Record<string, number> = {};
  const positions: { fst: string; snd: number }[] = [];
  let idx = 0;
  for (const char of barcode) {
    if (char !== "?") {
      dictionary[char] = dictionary[char] + 1 || 1;
    }
    positions.push({ fst: char, snd: idx });
    idx++;
  }
  const unique_chars = Object.keys(dictionary);
  let smallest_length = unique_chars.length;
  if (smallest_length < 2) {
    result += 1;
  } else {
    let done = false;
    while (!done) {
      let barcode_copy = Array.from(barcode);
      done = true;
      for (const pos of positions) {
        if (pos.fst === "?") continue;
        if (pos.snd < smallest_length) continue;
        const repeat_pos = pos.snd % smallest_length;
        if (
          barcode_copy[repeat_pos] !== "?" &&
          barcode_copy[repeat_pos] !== pos.fst
        ) {
          done = false;
          smallest_length++;
          break;
        }

        if (barcode_copy[repeat_pos] === "?") {
          barcode_copy[repeat_pos] = pos.fst;
        }
      }
    }
    result += smallest_length;
  }
  return result;
}

function solution_one(barcodes: string[]): number {
  let result = 0;
  for (const barcode of barcodes) {
    const dictionary: Record<string, number> = {};
    const positions: { fst: string; snd: number }[] = [];
    let idx = 0;
    for (const char of barcode) {
      if (char !== "?") {
        dictionary[char] = dictionary[char] + 1 || 1;
      }
      positions.push({ fst: char, snd: idx });
      idx++;
    }
    const unique_chars = Object.keys(dictionary);
    let smallest_length = unique_chars.length;
    if (smallest_length < 2) {
      result += 1;
    } else {
      let done = false;
      while (!done) {
        let barcode_copy = Array.from(barcode);
        done = true;
        for (const pos of positions) {
          if (pos.fst === "?") continue;
          if (pos.snd < smallest_length) continue;
          const repeat_pos = pos.snd % smallest_length;
          if (
            barcode_copy[repeat_pos] !== "?" &&
            barcode_copy[repeat_pos] !== pos.fst
          ) {
            done = false;
            smallest_length++;
            break;
          }

          if (barcode_copy[repeat_pos] === "?") {
            barcode_copy[repeat_pos] = pos.fst;
          }
        }
      }
      result += smallest_length;
    }
  }
  return result;
}
async function parse_input(file_path: string): string[] {
  const file_handle = await open(file_path, "r");
  const size = await file_handle.stat().then((stats) => stats.size);
  const buf = Buffer.alloc(size);
  try {
    await file_handle.read(buf, 0, null, 0);
  } finally {
    await file_handle.close();
  }
  return buf
    .toString("ascii")
    .split(/\r?\n/)
    .filter((s) => s);
}

async function main(): void {
  const barcodes = await parse_input("input.txt");
  console.log("Problem one: ", solution_one(barcodes));
  console.log("Problem two: ", solution_two(barcodes.join("")));
}

main();
