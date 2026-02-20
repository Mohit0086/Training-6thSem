import path from "path";


const basename = path.basename("user/websit/rahul.txt");
console.log(basename);

const ext = path.extname("abc.png");

const p = path.join(__dirname,"view","index.html");
console.log(p);

if(ext == ".jpg"){
    console.log("allowed");
}else{
    console.log("not allowed");
}