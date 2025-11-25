import fs from "fs";

const fileName = "example.txt";
const content = "this content for file system";
const encoding = "utf-8";
const appendContent = "\n added append content here";

const writeFileFun = () => {
  try {
    const writeFile = fs.writeFileSync(fileName, content, encoding);
    console.log(writeFile);
  } catch (error) {
    console.log(error.message);
  }
};
writeFileFun();

const ReadFileFun = () => {
  try {
    const readFile = fs.readFileSync(fileName, encoding);
    console.log(`file readed ${readFile}`);
  } catch (error) {
    console.log(error.message);
  }
};

ReadFileFun();

const appendFileFun = () => {
  try {
    const appendFile = fs.appendFileSync(fileName, appendContent, encoding);
    console.log(appendFile);
  } catch (error) {
    console.log(error.message);
  }
};
appendFileFun();

const deleteFileFun = () => {
  try {
    const deleteFile = fs.unlinkSync(fileName);
    console.log(`deleted file ${deleteFile}`);
  } catch (error) {
    console.log(error.message);
  }
};
deleteFileFun();
