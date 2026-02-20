import http from "http";

const server = http.createServer((req,res) =>{
    if(req.url==='/about'){
        res.statusCode = 200;
        res.end("This is about request");
    }else if(req.url==='/services'){
        res.end("this is the service pag");
    }else if(req.url==='/content'){
        res.end("<h1>this is not the homepage</h1>")
    }
})
       
const port = 3000;

server.listen(port, () => {
    console.log(`Server has been started on port ${port}`);
});