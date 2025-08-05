import type { ReactElement } from "react"

interface itemprops {
    text: string;
    icons: ReactElement;
}

export function SidebarItem({text,icons}:itemprops){
    return <div className="flex items-center text-gray-700 py-2 cursor-pointer hover:bg-gray-200 rounded-md max-w-48 transition-all duration-200">
        <div className="pr-2 ">
            {icons} 
        </div>
        <div>
            {text}
        </div>
    </div>
}