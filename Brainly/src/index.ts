declare global {
    namespace Express {
        export interface Request {
            userId?:string
        }
    }
}

import express, {Request, Response} from "express";
import dotenv from "dotenv";
dotenv.config({path: "C:/Users/user/Downloads/Brainly/src/.env"});
import mongoose from "mongoose";
import { ContentModel, linkModel, UserModel } from "./db";
import bcrypt from "bcrypt";
import { JWT_PASSWORD } from "./config";
import jwt from "jsonwebtoken";
import { auth } from "./Middlewares/auth";
import { random } from "./utils";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cors());

app.post("/api/v1/signup",async (req:Request, res:Response):Promise<void>=>{
    //TODO: make zod validation as well 
    try{
        const userName =req.body.userName;
        const password = req.body.password;
        const hashedPassword = await bcrypt.hash(password,10);
        const user = await UserModel.findOne({userName});
        if(user){
            res.status(403).json({maessag:"user already exist"})
            return 
        }
        await UserModel.create({
            userName:userName,
            password:hashedPassword
        })
        res.status(200).json({message:"user signed up"});
    }catch(err){

        res.status(500).json({message:"server error"});
    }
    
})

app.post("/api/v1/signin", async (req:Request, res:Response):Promise<void>=>{
    const userName = req.body.userName;
    const password = req.body.password;
    const user = await UserModel.findOne({userName});
    if(!user){
        res.status(403).json({message:"wrong credentials"});
        return
    }
    const matchedPassword = await bcrypt.compare(password, user.password);
    if(!JWT_PASSWORD){
        return
    }
    if(matchedPassword){
        const token = jwt.sign({id: user._id},JWT_PASSWORD);
        res.json({token:token})
    }else{
        res.status(500).json({message:"internal server error"})
    }
})

app.post("/api/v1/contentype",auth, (req:Request, res:Response)=>{
    const {title,link,type}=req.body;
    
    const user = ContentModel.create({
        title,
        link,
        type,
        userId: req.userId
    })

    res.json({message:"content added"});
})

app.get("/api/v1/contentype",auth,async (req:Request, res:Response)=>{
    try{
        const userId = req.userId;
        const content = await ContentModel.find({
            userId:userId
        }).populate("userId", "userName");
        res.json({content})
    }catch(err){
        res.status(404).json({message:"something went wrong, or content not found"})
    }
})


app.post("/api/v1/delete", auth, async (req:Request, res:Response)=>{
    const contentId = req.body.contentId;
    const deleteContent = await ContentModel.deleteMany({
        contentId,
        userId:req.userId
    })
    if(deleteContent){
        res.status(200).json({message:"content deleted"})
    }
})

app.post("/api/v1/brain/share",auth, async (req:Request,res:Response)=>{
    const share = req.body.share;
    if(share){
        const existingLink = await linkModel.findOne({
            userId:req.userId
        })
        if(existingLink){
            res.json({
                hash:existingLink.hash
            })
            return;
        }
        const hash = random(10);
         await linkModel.create({
            userId:req.userId,
            hash:hash
        })
        res.json({message:"/share/"+hash})
    }else{
        await linkModel.deleteOne({
            userId:req.userId
        });
        res.json({message:"link deleted"})
    }
    res.json({
        message:"updated shared link"
    })
})

app.get("/api/v1/brain/:sharelink",async (req:Request, res:Response)=>{
    const hash = req.params.sharelink;

    const link =  await linkModel.findOne({
        hash:hash
    })

    if(!link){
        res.status(411).json({
            message:"sorry incorrect input "
        })
        return;
    }

    const content = await ContentModel.find({
        userId:link.userId 
    })
    
    const user = await UserModel.findOne({
        _id:link.userId
    })

    if(!user){
        res.status(411).json({
            message: "user not found, error should ideally not happen"
        })
        return;
    }
    res.json({
        username: user.userName,
        content:content
    })
})


const PORT = process.env.PORT;

async function main(){
    await mongoose.connect("mongodb://localhost:27017/brainly");
    app.listen(PORT);
    console.log("app is running");
}

main();

