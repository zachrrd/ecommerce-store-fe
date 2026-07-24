import React, { useState } from "react"
import { AuthContext } from "./authContext"

export function AuthProvider({children} : {children: React.ReactNode}) {
    
    // GLOBAL STATE UNTUK AUTH (Requirement 3)
    // Nilai awal token tidak kosong, melainkan mengambil dari localStorage.
    // Ini penting agar user tetap login meskipun halaman di-refresh.
    const [token, setToken] = useState <string | null>(() => localStorage.getItem("token"))

    // Fungsi login: Menerima token, menyimpannya ke local storage, lalu update state.
    const login = (token: string) => {
        localStorage.setItem("token", token)
        setToken(token)
    }

    // Fungsi logout: Membersihkan token dari sistem saat user keluar.
    const logout = () => {
        localStorage.removeItem("token")
        setToken(null)
    }

    return (
        // Membungkus seluruh aplikasi dengan Provider agar state dan fungsi
        // login/logout bisa diakses oleh komponen mana pun (seperti Header & Login form).
        <AuthContext.Provider value={{token, login, logout}}>
            {children}
        </AuthContext.Provider>
    )
}