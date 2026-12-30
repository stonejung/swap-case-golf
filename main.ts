import fs from "node:fs";

const input = process.env.MAKEFUN_INPUT_DIR || "/input";
const output = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = fs.readdirSync(input)[0];
const bytes = fs.readFileSync(`${input}/${name}`);

for (let i = 0; i < bytes.length; i++) {
  const letter = bytes[i] | 32;
  if (letter > 96 && letter < 123) bytes[i] ^= 32;
}

fs.writeFileSync(`${output}/${name.replace(".in", ".out")}`, bytes);
