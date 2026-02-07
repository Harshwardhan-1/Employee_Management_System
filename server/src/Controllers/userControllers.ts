import {Request,Response} from 'express';
import { checkNameValidator } from '../validators/checkNameValidator';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { userModel } from '../models/userAddModel';






export const addUser=async(req:Request,res:Response)=>{
const {name,gmail,password}=req.body;
if(!name || !gmail || !password){
    return res.status(400).json({
        message:"provide proper detail",
    })
}
const checkIt=checkNameValidator({name,password});
if(checkIt.message=== 'name should be atleast 3 character'){
    return res.status(400).json({
        message:"name must be atleast 3 characters",
    });
}else if(checkIt.message=== 'password must be atleast 3 characters'){
    return res.status(400).json({
        message:"password must be atleast of 3 characters",
    });  
}
const findIt=await userModel.findOne({gmail});
if(findIt){
    return res.status(400).json({
        message:"gmail already exist with this account",
    });
}
bcrypt.genSalt(12, function(err, salt) {
    bcrypt.hash(password, salt,async function(err, hash) {
       const createIt=await userModel.create({
        name,
        gmail,
        password:hash,
        role:"EMPLOYEE",
       });
       let token=jwt.sign({userId:createIt._id,name:createIt.name,gmail:createIt.gmail,role:createIt.role},process.env.JWT_SECRET!);
       res.cookie("token",token,{
        httpOnly:true,
        secure:true,
        sameSite:"lax",
       });
       return res.status(200).json({
        message:"successfully created",
        data:createIt,
       })
    });
});
}









export const oldUser=async(req:Request,res:Response)=>{
    const {gmail,password}=req.body;
    if(!gmail || !password){
        return res.status(400).json({
            message:"provide proper detail",
        });
    }
    const oldUser=await userModel.findOne({gmail});
    if(!oldUser){
        return res.status(400).json({
            message:"gmail not found",
        });
    }
    bcrypt.compare(password, oldUser.password, function(err, result) {
  if(!result){
    return res.status(400).json({
        message:"password does not match",
    });
  }
  });
  let token=jwt.sign({userId:oldUser._id,name:oldUser.name,gmail:oldUser.gmail,role:oldUser.role},process.env.JWT_SECRET!);
  res.cookie("token",token,{
    httpOnly:true,
    secure:false,
    sameSite:"lax",
});
return res.status(200).json({
    message:"successfully checked",
    data:oldUser,
})
}







export const checkRole=async(req:Request,res:Response)=>{
const user=(req as any).user;
const gmail=user.gmail;
const checkIt=await userModel.findOne({gmail});
if(!checkIt){
    return res.status(400).json({
        message:"gmail not found",
    });
}
return res.status(200).json({
    message:"successfull",
    data:checkIt,
})
}