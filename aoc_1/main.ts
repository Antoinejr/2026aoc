import { open } from "node:fs/promises";

function solution_one(things: number[]): number {
  const thing_count = new Map<number, number>();
  for (const id of things) {
    const new_thing_count = (thing_count.get(id) ?? 0) + 1;
    thing_count.set(id, new_thing_count);
  }
  const sorted_number_array = [...thing_count.entries()].sort(
    (a, b) => b[1] - a[1],
  );
  return (
    sorted_number_array[0][0] *
    sorted_number_array[1][0] *
    sorted_number_array[2][0]
  );
}

function solution_two(things: number[]): number {
  const thing_count = new Map<number, number>();
  for (const id of things) {
    const new_thing_count = (thing_count.get(id) ?? 0) + 1;
    thing_count.set(id, new_thing_count);
  }
  const sorted_number_array = [...thing_count.entries()].sort(
    (a, b) => a[1] - b[1],
  );
  return (
    sorted_number_array[0][0] *
    sorted_number_array[1][0] *
    sorted_number_array[2][0]
  );
}

async function parse_file(file_path: string): Promise<number[]> {
  let result: number[] = [];
  const file_handle = await open(file_path, "r");
  try {
    for await (const line of file_handle.readLines()) {
      const maybe_number = Number(line);
      if (!isNaN(maybe_number)) {
        result.push(Number(line));
      } else {
        const message = `Parsing Error: Failed to parse input:${line} resulted in ${maybe_number}`;
        console.error(message);
        throw Error(message);
      }
    }
    file_handle(close);
  } catch (error) {
    file_handle(close);
    throw error;
  }
  return result;
}

async function main(): Promise<void> {
  const number_array = await parse_file("input.txt");
  console.log("Problem One: ", solution_one(number_array));
  console.log("Problem Two: ", solution_two(number_array));
}

main();
