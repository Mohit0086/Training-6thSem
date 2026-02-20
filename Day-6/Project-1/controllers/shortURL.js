import shortid from "shortid";
import { Url } from "../model/Url.js"; 

export const shortURL = async (req,res)=>{
    let longURL = req.body.longURL;
    let shortCode = shortid.generate();
    let shortURL = `http://localhost:3000/${shortCode}`;

    let newUrl = new Url({shortCode,longURL});
     
    await newUrl.save();
    res.render("index.ejs",{shortURL});
};

export const originalURL = async (req,res) => {
    let shortCode = req.params.code;  // Fixed: was 'shortcode'
    const originalUrl = await Url.findOne({shortCode});
    res.redirect(originalUrl.longURL);  // Fixed: was 'originalURL' instead of 'originalUrl'
};