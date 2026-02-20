import express from "express";

const app = express();

app.use(express.urlencoded({ extended: true }));

app.use(express.static("public"));

app.get('/',(req,res)=>{
    res.render("index.ejs");
});
app.post('/form-submit',(req,res)=>{
    let user = req.body;
  res.json({
    message:"form submitted successfully",
    success:true
  });
});


const port = 3000;

app.listen(port,()=>{
    console.log(`server is running on ${port}`);
});

