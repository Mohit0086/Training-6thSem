import express from "express";
import mongoose from "mongoose";
import {Image} from "./model/image.js";
import multer from "multer";
import path from "path";
import { v2 as cloudinary } from 'cloudinary';

const app = express();
app.use(express.static("public"));
app.use(express.urlencoded({extended:true}));


const storage = multer.diskStorage({
  destination: "./public/upload",
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + path.extname(file.originalname);
    cb(null, file.fieldname + '-' + uniqueSuffix)
  },
});

const upload = multer({ storage: storage })

cloudinary.config({ 
        cloud_name: 'dsahqpr5t', 
        api_key: '494671364312353', 
        api_secret: 'ZJjbrz3YqEOH0-p9HkNrzXr7Eqs' // Click 'View API Keys' above to copy your API secret
    });

mongoose.connect("mongodb+srv://mohitchoudhary62006_db_user:ajcNGZ-R%255VK8R%40@cluster0.07pesog.mongodb.net/?appName=Cluster0",
    {dbName:"Image-upload"},
).then(()=>{
    console.log("Mongo is connected........");
}).catch((err)=>{
    console.log(err);
});

app.get('/',(req,res)=>{
    res.render("index.ejs",{url:null});
});

app.post('/upload', upload.single("image"),async(req,res)=>{
  const uploadResult = await cloudinary.uploader.upload(req.file.path,{folder:"Gallery"});
  const Upload = await Image.create({filename: uploadResult.secure_url});
  res.render("index.ejs", {url: Upload.filename});
});

const port = 3000;

app.listen(port,()=>{
    console.log(`server is running on port ${port}`);
});