import mongoose from "mongoose";

const cartSchema = new mongoose.Schema({
   user:     {type:mongoose.Schema.Types.ObjectId, required:true},
   items:[{
      product:  {type:mongoose.Schema.Types.ObjectId},
      quantity: {type:Number, default:1},
   }],
   createdAt:{type:Date, default:Date.now()},
});

export const Cart = mongoose.model('cart', cartSchema);