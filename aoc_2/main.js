import { open } from "node:fs/promises";
var Waypoint;
(function (Waypoint) {
    Waypoint[Waypoint["r"] = 0] = "r";
    Waypoint[Waypoint["o"] = 1] = "o";
    Waypoint[Waypoint["y"] = 2] = "y";
    Waypoint[Waypoint["g"] = 3] = "g";
    Waypoint[Waypoint["b"] = 4] = "b";
    Waypoint[Waypoint["v"] = 5] = "v";
})(Waypoint || (Waypoint = {}));
const Waypoint_String = {
    r: Waypoint.r,
    o: Waypoint.o,
    y: Waypoint.y,
    g: Waypoint.g,
    b: Waypoint.b,
    v: Waypoint.v,
};
function solution_one(program) {
    let result = 0;
    let position = Waypoint.r;
    for (const instruction of program) {
        const new_position = Waypoint_String[instruction];
        const distance = new_position - position;
        if (distance === 0) {
            result += 6;
        }
        else {
            result += distance;
        }
        position = new_position;
    }
    return result;
}
async function parse_input(file_path) {
    const file_handle = await open(file_path, "r");
    const file_size_bytes = await file_handle.stat().then((stats) => stats.size);
    let buf = Buffer.alloc(file_size_bytes + 1);
    const bytes_read = await file_handle.read(buf, 0, file_size_bytes, null);
    {
        file_handle.close();
    }
    if (bytes_read === 0)
        throw new Error("Failed to read from file");
    let result = Array.from(buf.toString("ascii"));
    return result;
}
async function main() {
    const program = await parse_input("input.txt");
    console.log(solution_one(program));
}
main();
