import fs from "fs";

//fs.writeFileSync("node.txt","this is new content");
//fs.appendFileSync("node.txt","Node append file sync");
//fs.renameSync("node.txt","info.txt");
//const data = fs.readFileSync('node.txt','utf-8');
//console.log(data);
//fs.unlinkSync("info.txt");
//fs.mkdirSync("new-folder");
//fs.rmdirSync("new-folder");


const files = fs.readdirSync(".");
console.log(files);
