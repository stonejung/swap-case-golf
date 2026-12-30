import fs from "node:fs";
const { MAKEFUN_INPUT_DIR: dir = "/input", MAKEFUN_OUTPUT_DIR: out = "/output" } = process.env;
const [file] = fs.readdirSync(dir);
const data = fs.readFileSync(dir + "/" + file);
for (const i in data) {
  const code = data[i] | 32;
  if (code > 96 && code < 123) data[i] ^= 32;
}
fs.writeFileSync(out + "/" + file.replace(/in$/, "out"), data);
