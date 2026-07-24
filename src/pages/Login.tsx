import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/hooks/useAuth";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
    const {login} = useAuth();
    const navigate = useNavigate();
    const [ username, setUsername ] = useState("");
    const [ password, setPassword ] = useState("");
    const [ errorMsg, setErrorMsg ] = useState("");

    // SIMULASI LOGIN (Requirement 3)
    // Dilakukan pengecekan statis. Jika cocok, jalankan fungsi login dari AuthContext
    // lalu arahkan user ke halaman Products.
    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        if (username === "admin" && password === "admin") {
            login("token_abc") // Set mock token
            navigate("/products")
        } else {
            setErrorMsg("username atau password salah!")
        }
    }

    return (
        <div className="flex items-center justify-center min-h-screen p-4">
            <form onSubmit={handleLogin} className="w-full max-w-sm bg-white dark:bg-zinc-900 p-6  rounded shadow space-y-4">
                <h1 className="text-2xl font-bold text-center">Login</h1>
                <div>
                    <Label htmlFor="username">Username</Label>
                    <Input
                        id="username"
                        type="text"
                        placeholder="username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                        className="mt-2"
                    />
                </div>
                <div className="">
                    <Label htmlFor="password">Password</Label>
                    <Input
                        id="password"
                        type="password"
                        placeholder="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        className="mt-2"
                    />
                </div>
                {errorMsg && (
                    <p className="text-red-500 text-sm">{errorMsg}</p>
                )}
                <Button type="submit" className="w-full">Login</Button>
            </form>
        </div>
    )
}