import express  , {Request , Response} from "express";
import cookieParser from "cookie-parser";
import cors from 'cors';
import mongoose from 'mongoose';
const app = express();
app.use(express.json());
app.use(express.urlencoded({extended:true}));
import dotenv from 'dotenv';
dotenv.config();
app.use(cors({
  origin:process.env.FRONTEND_URL,
  credentials:true,
}));
app.use(cookieParser());
import addUserRoutes from "./Routes/userRoutes";
app.get("/"  , (req : Request, res : Response)=>{
  res.send("hii harsh here");
})
mongoose.connect(process.env.MONGO_URL!)
.then(()=>console.log('mongoDBconnected'))
.catch(err=>console.log(err));


app.use('/api/user',addUserRoutes);
const PORT=3000;
app.listen(PORT,()=>{ 
  console.log(`Server is listening to http://localhost:${PORT}`);
})

export default app; 