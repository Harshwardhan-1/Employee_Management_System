import {Request,Response,NextFunction} from 'express';
import jwt from 'jsonwebtoken';
const verifyToken=async(req:Request,res:Response,next:NextFunction)=>{
    const token=req .cookies?.token;
    if(!token){
        return res.status(403).json({
            message:"cookie not found",
        });
    }
    const data=jwt.verify(token,process.env.JWT_SECRET!);
    (req as any).user=data;
    next();
}



export default verifyToken;