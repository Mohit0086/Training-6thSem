import mongoose from "mongoose";

const urlSchema = new mongoose.Schema({
   shortCode:{type:String},
   longURL:{type:String},
});

export const Url = mongoose.model('url',urlSchema);