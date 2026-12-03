import { open } from "node:fs/promises";

type Grid_Layout = {
  data: boolean[];
  height: number;
  width: number;
};

function solution_one(grid: Grid_Layout): number {
  let result = 0;
  let row = 0;
  for (; row < grid.height; row++) {
    let col = 0;
    for (; col < grid.width; col++) {
      const cell = row * grid.width + col;
      if (grid.data[cell]) {
        let diag_row = row + 1;
        let diag_col = col + 1;
        while (diag_row < grid.height && diag_col < grid.width) {
          const diag_cell = diag_row * grid.width + diag_col;
          if (grid.data[diag_cell]) {
            const top_right = row * grid.width + diag_col;
            const bottom_left = diag_row * grid.width + col;
            if (grid.data[top_right] && grid.data[bottom_left]) result++;
          }
          diag_row++;
          diag_col++;
        }
      }
    }
  }
  return result;
}

function solution_two(grid: Grid_Layout): number {
  let result = 0;
  let row = 0;
  for (; row < grid.height; row++) {
    let col = 0;
    for (; col < grid.width; col++) {
      let diag_row = row + 1;
      let diag_col = col + 1;
      while (diag_row < grid.height && diag_col < grid.width) {
        const max_rotation_amount = diag_col - col;
        for (let deg = 0; deg < max_rotation_amount; deg++) {
          const cell = row * grid.width + (deg + col);
          const diag_cell = diag_row * grid.width + (diag_col - deg);
          const top_right = (row + deg) * grid.width + diag_col;
          const bottom_left = (diag_row - deg) * grid.width + col;
          if (
            grid.data[cell] &&
            grid.data[diag_cell] &&
            grid.data[top_right] &&
            grid.data[bottom_left]
          )
            result++;
        }
        diag_row++;
        diag_col++;
      }
    }
  }
  return result;
}
async function parse_input(file_path: string): Promise<Grid_Layout> {
  const file_handle = await open(file_path, "r");
  const size = await file_handle.stat().then((stats) => stats.size);
  const buf = Buffer.alloc(size);
  try {
    await file_handle.read(buf, 0, null, 0);
    await file_handle.close();
  } catch (error) {
    await file_handle.close();
    throw error;
  }
  const char_array = Array.from(buf.toString("ascii"));
  let result: Grid_Layout = {};
  let data: boolean[] = [];
  let width: number | null = null;
  let height: number = 0;
  let last_char: string | null = null;

  for (let i = 0; i < char_array.length; i++) {
    const char = char_array[i];
    switch (char) {
      case "#":
        {
          data.push(true);
        }
        break;
      case ".":
        {
          data.push(false);
        }
        break;
      default:
    }
    if (last_char === "\r" && char === "\n") {
      if (width === null) {
        width = i - 1;
      }
      height++;
    } else if (char === "\n") {
      if (width === null) {
        width = i;
      }
      height++;
    }
    last_char = char;
  }
  result.data = data;
  result.width = width;
  result.height = height;
  return result;
}

async function main(): void {
  const grid = await parse_input("input.txt");
  console.log("Problem One: ", solution_one(grid));
  console.log("Problem Two: ", solution_two(grid));
}

main();
