import { open } from "node:fs/promises";

// ts enums
const Waypoint = {
  r: 0,
  o: 1,
  y: 2,
  g: 3,
  b: 4,
  v: 5,
} as const;

// problem requires sorting, because we know we start on read
// this sorts in the right order.
const Waypoint_Priority: Record<string, number> = {
  r: 0,
  v: 1,
  b: 2,
  g: 3,
  y: 4,
  o: 5,
};

// string to waypoint
const Waypoint_String: Record<string, Waypoint> = {
  r: Waypoint.r,
  o: Waypoint.o,
  y: Waypoint.y,
  g: Waypoint.g,
  b: Waypoint.b,
  v: Waypoint.v,
};

function solution_one(program: string[]): number {
  let result: number = 0;
  let position: Waypoint = Waypoint.r;
  for (const instruction of program) {
    const new_position = Waypoint_String[instruction];
    const distance = new_position - position;
    if (distance <= 0) {
      result += distance + 6;
    } else {
      result += distance;
    }
    position = new_position;
  }
  return result;
}

function solution_two(program: string[]): number {
  let result: number = 0;
  let position: Waypoint = Waypoint.r;
  program.sort((a, b) => Waypoint_Priority[a] - Waypoint_Priority[b]);
  for (const instruction of program) {
    const new_position = Waypoint_String[instruction];
    const distance = new_position - position;
    if (distance <= 0) {
      result += distance + 6;
    } else {
      result += distance;
    }
    position = new_position;
  }
  return result;
}

async function parse_input(file_path: string): Promise<string[]> {
  const file_handle = await open(file_path, "r");
  const file_size_bytes = await file_handle.stat().then((stats) => stats.size);
  let buf = Buffer.alloc(file_size_bytes);
  try {
    const bytes_read = await file_handle.read(buf, 0, file_size_bytes, null);
    if (bytes_read === 0) throw new Error("Failed to read from file");
    file_handle.close();
  } catch (error) {
    file_handle.close();
    throw error;
  }
  let result = Array.from(buf.toString("ascii").trim());
  return result;
}
async function main(): Promise<void> {
  const program = await parse_input("input.txt");
  console.log("Problem One: ", solution_one(program));
  console.log("Problem Two: ", solution_two(program));
}

main();
