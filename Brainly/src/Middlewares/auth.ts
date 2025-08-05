import express, {Request, Response, NextFunction  } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import { JWT_PASSWORD } from "../config";
const app = express();

export function auth( req: Request, res: Response, next:NextFunction){
    const authHeader = req.headers.authorization;
    if(!authHeader||!authHeader.startsWith("Bearer ")){
        res.status(404).json({message:"something went wrong"});
    }
    if(!authHeader||!JWT_PASSWORD){
        return
    }
    const token = authHeader?.split(" ")[1];

    try{
        const decoded =jwt.verify(token, JWT_PASSWORD);
        if(decoded){
            if(typeof decoded==="string"){
                res.status(403).json({
                    message:"you are not logged in"
                })
                return;
            }
        }
        req.userId=(decoded as JwtPayload).id;
        next();
    }catch(err){
        res.status(404).json({message:"something went wrong "});
    }
}