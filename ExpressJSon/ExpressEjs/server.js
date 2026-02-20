import express from "express";
import path from "path";
const app = express();
const port = 5000;
app.use(express.static(path.join(path.resolve(),"public")));


app.get('/', (req, res) => {
    const name = "raj sharma"
   const products = [
    { title: "Parle G", price: "5Rs" },
    { title: "Dairy milk", price: "5Rs" },
    { title: "TEa", price: "5Rs" }
];

res.render('index.ejs', { name, products });

});

app.listen(port, () => {
    console.log(`server is running on port ${port}`);
});
