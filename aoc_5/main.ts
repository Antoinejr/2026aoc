import { open } from "node:fs/promises";
import { Buffer } from "node:buffer";

interface Button {
  apply(value: number): number;
}

class Value_Button implements Button {
  value: number;
  constructor(value: number) {
    this.value = value;
  }
  append(value: number): string {
    return `${value}${this.value}`;
  }
  apply(value: number): number {
    const new_value_str = this.append(value);
    const new_value_num = isNaN(Number(new_value_str))
      ? this.value
      : Number(new_value_str);
    if (new_value_str.length > 4) return value;
    return value === 0 ? this.value : new_value_num;
  }
}

class Mult_Button implements Button {
  value: number;
  constructor(value: number) {
    this.value = value;
  }
  apply(value: number): number {
    const new_value = value * this.value;
    if (String(new_value).length > 4) return value;
    return new_value;
  }
}

class Div_Button implements Button {
  value: number;
  constructor(value: number) {
    this.value = value;
  }
  apply(value: number): number {
    const new_value = Math.floor(value / this.value);
    if (String(new_value).length > 4) return value;
    return new_value;
  }
}

class Trans_Button implements Button {
  input: number;
  output: number;
  constructor(input: number, output: number) {
    this.input = input;
    this.output = output;
  }
  apply(value: number): number {
    return Number(
      Array.from(String(value))
        .map((n) => (Number(n) === this.input ? String(this.output) : n))
        .join(""),
    );
  }
}

class Octal_Button implements Button {
  constructor() {}
  apply(value: number): number {
    const new_value = value.toString(8);
    if (new_value.length > 4) return value;
    return Number(new_value);
  }
}

class Bksp_Button {
  constructor() {}
  del(value: string): number {
    return value.length === 1 ? 0 : Number(value.slice(0, value.length - 1));
  }
  apply(value: number): number {
    return value === 0 ? 0 : this.del(value.toString(10));
  }
}

function is_number(value: string): boolean {
  return !isNaN(Number(value));
}

async function parse_input(file_path: string): Promise<Button[]> {
  const file_handle = await open(file_path, "r");
  const file_size = await file_handle.stat().then((stats: any) => stats.size);
  const buf = Buffer.alloc(file_size);
  try {
    await file_handle.read(buf, 0, null, 0);
  } finally {
    file_handle.close();
  }
  return buf
    .toString("ascii")
    .trim()
    .split(" ")
    .map((token: string) => {
      const closing_square = token.indexOf("]");
      switch (true) {
        case is_number(token.slice(1, 2)): {
          const input_end_idx = token.indexOf("-");
          const output_start_idx = token.indexOf(">") + 1;
          return input_end_idx === -1
            ? new Value_Button(Number(token.slice(1, closing_square)))
            : new Trans_Button(
                Number(token.slice(1, input_end_idx)),
                Number(token.slice(output_start_idx, closing_square)),
              );
        }
        case token.slice(1, 2) === "b": {
          return new Bksp_Button();
        }
        case token.slice(1, 2) === "o": {
          return new Octal_Button();
        }
        case token.slice(1, 2) === "*": {
          const value = Number(token.slice(2, closing_square));
          return new Mult_Button(value);
        }
        case token.slice(1, 2) === "/": {
          const value = Number(token.slice(2, closing_square));
          return new Div_Button(value);
        }
        default:
          throw new Error(`Parsing error unknown token ${token}`);
      }
    });
}

function solution_two(buttons: Button[]): number {
  const result: Set<number> = new Set();
  const solve = (value: number): void => {
    if (result.has(value)) {
      return;
    } else {
      result.add(value);
    }

    for (const button of buttons) {
      const new_value = button.apply(value);
      solve(new_value);
    }
  };
  solve(0);
  return [...result].reduce((acc, val) => acc + val, 0);
}

function solution_one(buttons: Button[]): number {
  const result: Set<number> = new Set<number>();
  const solve = (value: number, length: number): void => {
    if (result.has(value)) {
      return;
    } else {
      result.add(value);
    }

    if (length === 3) return;

    for (const button of buttons) {
      const new_value = button.apply(value);
      solve(new_value, length + 1);
    }
  };
  solve(0, 0);
  return [...result].reduce((acc, val) => acc + val, 0);
}

async function main() {
  const buttons = await parse_input("input.txt");
  console.log(solution_one(buttons));
  console.log(solution_two(buttons));
}

main();
