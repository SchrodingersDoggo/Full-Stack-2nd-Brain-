import { PlusIcon } from "../assets/icons/PlusIcon";
import { ShareIcon } from "../assets/icons/ShareIcon";

interface cardProps {
    title?: string;
    link?:string;
    type?: "twitter"|"YouTube";
}

export function Card({title, link, type}:cardProps){
    return <div>
        <div className="p-4 bg-white rounded-md shadow-md outline-slate-200 max-w-72 border-gray-100 border">
            <div className="flex justify-between">
                <div className="flex items-center text-md">
                    <div className="text-gray-500 pr-2">
                        <ShareIcon/>
                    </div>
                    {title}
                </div>
                <div className="flex items-cente gap-4">
                    <div className="text-gray-500">
                        <PlusIcon/>
                    </div>
                    <div className="text-gray-500">
                        <a href={link} target = "_blank">
                            <ShareIcon/> 
                        </a>
                    </div>
                </div>
            </div>
            <div className="pt-4">
                {type==="YouTube" && <iframe className="w-full"  src={link?.replace("watch","embed").replace("?v=","/")} title="YouTube video player"  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe> }
                
                {type==="twitter" && <blockquote className="twitter-tweet min-h-48 min-w-42">
                    <a href={link?.replace("x.com","twitter.com")}></a>
                </blockquote>}
            </div>
        </div>
    </div>
}