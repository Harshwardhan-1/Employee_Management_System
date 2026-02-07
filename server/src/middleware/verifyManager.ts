import {Request,Response,NextFunction} from 'express';
const verifyManager=async(req:Request,res:Response,next:NextFunction)=>{
const user=(req as any).user;
if(!user || user.role!== 'MANAGER'){
    return res.status(403).json({
        message:"Access Denied",
    });
}
next();
}



export default verifyManager;