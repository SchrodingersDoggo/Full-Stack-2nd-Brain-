import { useRef } from "react";
import { Button } from "../components/Button";
import { Input } from "../components/input";
import axios from "axios";
import { BACKEND_URL } from "../config";
import { useNavigate } from "react-router-dom";

export function Signup(){
    const usernameRef = useRef<HTMLInputElement>(null);
    const passwordRef = useRef<HTMLInputElement>(null);
    const navigate = useNavigate();

    async function signup(){
        const userName = usernameRef.current?.value;
        const password = passwordRef.current?.value;

        //sending date from frontend to backend
        await axios.post(BACKEND_URL + "/api/v1/signup", {
            userName:userName,
            password
        })
        alert("You have signed up!")
        //This will automatically navigate the user to the signin page once the signup is completed.
        navigate("/signin");
    }

    return <div className="h-screen w-screen bg-gray-200 flex justify-center items-center">
        <div className="bg-white rounded-xl min-w-48 p-8">
            {/* using refence to get the value from the input box */}
            <Input reference={usernameRef} placeholder="Username"/>
            <Input reference={passwordRef} placeholder="password"/>
            <div className="flex justify-center pt-4">
                <Button onClick={signup} text="Submit" variant="primary" fullWidth={true}/>
            </div>

        </div>
    </div>
}