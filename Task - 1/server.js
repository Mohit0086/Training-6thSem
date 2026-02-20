import express from "express";
import path from "path";

const app = express();
const port = 5000;

app.use(express.static(path.join(path.resolve(), "public")));
app.set("views", path.join(path.resolve(), "views"));
app.set("view engine", "ejs");

app.get('/', (req, res) => res.render('index'));
app.get('/home', (req, res) => res.render('home'));
app.get('/about', (req, res) => res.render('about'));
app.get('/service', (req, res) => res.render('service'));
app.get('/contact', (req, res) => res.render('contact'));

app.listen(port, () => {
    console.log(`server is running on port ${port}`);
});
