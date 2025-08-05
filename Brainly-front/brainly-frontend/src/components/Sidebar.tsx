import { Logo } from "../assets/icons/logo";
import { TwitterIcon } from "../assets/icons/TwitterIcon";
import { YoutubeIcon } from "../assets/icons/YouTubeIcon";
import { SidebarItem } from "./SidebarItems";

export function Sidebar(){
    return <div className="h-screen w-72 border-r bg-white fixed left-0 top-0 pl-4 ">
        <div className="flex text-2xl items-center pt-2">
            <div className="pr-2 text-purple-900">
                <Logo/>
            </div>
            Brainly
        </div>
        <div className="pt-4 pl-4">
            <SidebarItem icons={<TwitterIcon/>} text="Twitter"/>
            <SidebarItem icons={<YoutubeIcon/>} text="YouTube"/>
        </div>
    </div>
}