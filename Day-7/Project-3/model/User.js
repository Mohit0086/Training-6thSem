import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name:{type:String},
    email:{type:String},
    mobile:{type:String},
    password:{type:String},
    profile:{type:String},
    createdAt:{type:Date,default:Date.now()},
});

export const User = mongoose.model("user",userSchema);