import os from "os";

console.log(`platfrome name: ${os.platform()}`);
console.log(`host name: ${os.hostname()}`);
console.log(`Release Date: ${os.release()}`);
console.log(`CPU Architecture: ${os.arch()}`);
console.log(`os version: ${os.version()}`);

// free space

const totallMemory = (os.totalmem() / (1024 * 1024 * 1024)).toFixed(2);
const freeMemory = (os.freemem() / (1024 * 1024 * 1024)).toFixed(2);

console.log(`totall memory ${totallMemory}`);
console.log(`free memory ${freeMemory}`);

// user infromation
const userInfo = os.userInfo();
console.log(`user information ${userInfo.username}`);
