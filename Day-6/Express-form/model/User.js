import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  sname:{type:String,required:true},
  senroll:{type:String,required:true},
  semail:{type:String,required:true},
  smobileno:{type:String,required:true},
  coachtype:{type:String,required:true},
  createdAt:{ 
    type:Date,
    default: Date.now,
},
});

export const User = mongoose.model("user",userSchema);