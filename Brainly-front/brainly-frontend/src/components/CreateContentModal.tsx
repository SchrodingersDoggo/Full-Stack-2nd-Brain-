import { useRef, useState } from "react";
import { CrossIcon } from "../assets/icons/CrossIcon";
import { Button } from "./Button";
import { Input } from "./input";
import axios from "axios";
import { BACKEND_URL } from "../config";

interface modalprop {
    open:boolean;
    OnClose:any;
}

enum ContentType {
    YouTube = "YouTube",
    Twitter = "twitter"
}

export function CreateComponentModal({open, OnClose}:modalprop){
    const titleRef = useRef<HTMLInputElement>(null);
    const linkRef = useRef<HTMLInputElement>(null);
    const [type, setType]=useState(ContentType.YouTube)
    async function addcontent(){
        const title = titleRef.current?.value;
        const link = linkRef.current?.value;
        await axios.post(`${BACKEND_URL}/api/v1/contentype`,{
            link,
            title,
            type
        }, {
            //It extracts the token from local storage and adds it to the headers with "Bearer "; without "Bearer ", the authentication middleware won't let the request proceed.
            headers:{
                "Authorization":"Bearer "+localStorage.getItem("token")
            }
        })
    }


    return <div>
        {open && <div>
            
             <div className="w-screen h-screen bg-slate-500 fixed top-0 left-0 opacity-60 flex justify-center">
            
            </div>
            <div className="w-screen h-screen fixed top-0 left-0 flex justify-center">
                <div className="flex flex-col justify-center">
                    <span className="bg-white opacity-100 p-4 rounded-sm">
                        <div className="flex justify-end ">
                            <div onClick={OnClose}>
                                <CrossIcon/>
                            </div>
                        </div>
                        <div>
                            <Input reference={titleRef} placeholder={"Text"}/>
                            <Input reference={linkRef} placeholder={"link"}/>
                        </div>
                        <div>
                            <h1>Type</h1>
                            <div className="flex gap-1 p-4">
                                <Button text="YouTube" variant={type===ContentType.YouTube ? "primary":"secondary"} onClick={()=>{setType(ContentType.YouTube)}}/>
                                <Button text="Twitter" variant={type===ContentType.Twitter ? "primary":"secondary"} onClick={()=>{setType(ContentType.Twitter)}}/>
                            </div>
                        </div>
                        <div className="flex justify-center ">
                            <Button onClick={addcontent} text="Submit" variant="primary"/>
                        </div>
                    </span>
                </div>
            </div>
            
        </div>}
    </div>
    
}

 