import crypto from "crypto";

// Create a SHA-256 hash of a string
const password = crypto.createHash("sha-256").update("fakePasss").digest("hex");

console.log(password);
// Create a sha512 hash of a string

const shs512 = crypto.createHash("sha512").update("fakePasss").digest("hex");

console.log(shs512);
