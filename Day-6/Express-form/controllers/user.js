import {User} from "../model/User.js";
export const registerUser = async(req,res)=>{
   try{
         let user = await User.create(req.body);
         res.json({
            message:"Ticket booking successful",
            status:true,
            user:user,
         });
   }
   catch(error){
        console.log(error.message);
        res.status(400).json({
            message:"Booking failed",
            status:false,
            error:error.message
        });
   }
};