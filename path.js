import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const file = "pathTest.txt";
const content = "this file just make for test path module in node js";
const encoding = "utf-8";

fs.writeFileSync(path.join(__dirname, file), content, encoding);

const getTheFile = path.basename("/pathTest.txt");
console.log(getTheFile);

console.log("Node js", __dirname);
