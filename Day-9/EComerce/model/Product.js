import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
   name:        {type:String, required:true},
   description: {type:String, required:true},
   price:       {type:Number, required:true},
   category:    {type:String, required:true},
   stock:       {type:Number, default:0},
   user:        {type:mongoose.Schema.Types.ObjectId},
   createdAt:   {type:Date, default:Date.now()},
});

export const Product = mongoose.model('product', productSchema);