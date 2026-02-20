import express, { response } from "express";
import mongoose from "mongoose";
import multer from "multer";
import path from "path";
import { v2 as cloudinary } from 'cloudinary';
import {User} from "./model/User.js";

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

const upload = multer({ storage: storage });

cloudinary.config({ 
        cloud_name: 'dsahqpr5t', 
        api_key: '494671364312353', 
        api_secret: 'ZJjbrz3YqEOH0-p9HkNrzXr7Eqs' // Click 'View API Keys' above to copy your API secret
    });


mongoose.connect("mongodb+srv://mohitchoudhary62006_db_user:ajcNGZ-R%255VK8R%40@cluster0.07pesog.mongodb.net/?appName=Cluster0",
    {dbName:"myapp"},
).then(()=>{
    console.log("Mongo is connected........");
}).catch((err)=>{
    console.log(err);
});

app.get('/',(req,res)=>{
    res.render("login.ejs");
});

app.post('/login', async(req,res)=>{
   const user = await User.findOne({email:req.body.email});
    if(!user){
        res.json({message:"user not found"});
    }
    else{
        if(user.password == req.body.password){
            res.render("profile.ejs",{user:user,status:true});
        }
        else{
            res.json({message:"user password not correct"});
        }
    }
});

app.post("/profile",(req,res)=>{
     
});

app.get('/signup',(req,res)=>{
    res.render("signup.ejs", {message: null});
});

app.post('/register', upload.single("profile"), async(req,res)=>{
  const uploadResult = await cloudinary.uploader.upload(req.file.path,{folder:"Gallery"});
  const register = await User.create({
    name: req.body.name,
    email:req.body.email,
    mobile:req.body.mobile,
    password:req.body.password,
    profile: uploadResult.secure_url,
  });
  res.render("signup.ejs", {message: "Registration successful"});
});
const port = 3000;

app.listen(port,()=>{
    console.log(`server is running on port ${port}`);
});