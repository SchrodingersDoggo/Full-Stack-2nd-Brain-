import mongoose, {model, Schema} from "mongoose";
import dotenv from "dotenv";
dotenv.config({path: "C:/Users/user/Downloads/Brainly/src/.env"});
mongoose.connect(process.env.API_KEY!)

enum contentType{
    image = 'image',
    video = 'YouTube',
    article = 'article',
    audio = 'audio',
    twitter='twitter'
}

const UserSchema = new Schema({
    userName: {type: String, required:true},
    password: {type:String, required:true}
})

const ContentSchema = new Schema({
    link: {type:String, required:true},
    title: {type:String, required:true},
    type: {type:String, enum:contentType, required:false},
    // tag: {
    //     type: mongoose.Schema.Types.ObjectId,
    //     ref:"tag", required:true
    // },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref:"User", required:true
    }
})

const linkSchema = new Schema({
    hash:String,
    userId: {type:mongoose.Schema.Types.ObjectId, ref:"User", required:true}
})

export const linkModel = model("links",linkSchema);
export const UserModel = model("User",UserSchema);
export const ContentModel = model("content",ContentSchema);