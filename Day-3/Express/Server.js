import express from "express";

const app = express();
app.get('/',(req,res)=>{
    res.send("Hello this is express");
})
app.get('/about',(req,res)=>{
    res.send("Hello this is about");
})
app.get('/user/:id',(req,res)=>{
    const userid=req.params.id;
    res.send(`User id ${userid}`);
})
/*app.get('/contact',(req,res)=>{
    res.sendFile(`User id ${userid}`);
})*/
const port = 3000;

app.listen(port,()=>{
    console.log(`Server e is running on port ${port}`);
});