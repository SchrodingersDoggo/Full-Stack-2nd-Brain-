import { useRef } from "react";
import { Button } from "../components/Button";
import { Input } from "../components/input";
import axios from "axios";
import { BACKEND_URL } from "../config";
import { useNavigate } from "react-router-dom";

export function Signin(){
    const usernameRef = useRef<HTMLInputElement>(null);
    const passwordRef = useRef<HTMLInputElement>(null);
    const navigate = useNavigate();

    async function signin(){
        const userName = usernameRef.current?.value;
        const password = passwordRef.current?.value;
        const response =  await axios.post(BACKEND_URL + "/api/v1/signin", {
            userName:userName,
            password
        })
        // extracts jwt token from response and save it to local storage
        const jwt = response.data.token;
        localStorage.setItem("token",jwt);
        navigate("/dashboard");
    }

    return <div className="h-screen w-screen bg-gray-200 flex justify-center items-center">
        <div className="bg-white rounded-xl min-w-48 p-8">
            <Input reference={usernameRef} placeholder="Username"/>
            <Input reference={passwordRef} placeholder="password"/>
            <div className="flex justify-center pt-4">
                <Button onClick={signin} text="Signin" variant="primary" fullWidth={true}/>
            </div>

        </div>
    </div>
}