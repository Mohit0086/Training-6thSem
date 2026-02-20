import express from "express";
import path from "path";

const app = express();

app.get("/", (req, res) => {
    const dir = path.resolve();
    const url = path.join(dir, "index.html");
    res.sendFile(url);
});

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});