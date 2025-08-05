import type { ReactElement } from "react";

interface ButtonProps {
    variant: "primary" | "secondary";
    text: string;
    startIcon?: ReactElement;
    onClick?: ()=>void;
    fullWidth?:boolean;
}

const variantClass = {
    "primary":"bg-purple-600 text-white rounded-",
    "secondary":"bg-purple-300 text-purple-900"
}

const defaultstyle = "px-4 py-2 rounded-md font-light flex items-center mx-2 cursor-pointer";

export function Button({variant, text, startIcon, onClick,fullWidth}:ButtonProps){

    return <button onClick={onClick} className={variantClass[variant]+" "+defaultstyle + `${fullWidth? " w-full flex justify-center":""}`}>
        <div className="pr-1">
            {startIcon}
        </div>
        {text}
    </button>
}