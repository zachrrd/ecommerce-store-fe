import { useAuth } from "@/hooks/useAuth";
import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";

// PRIVATE ROUTE
// Komponen pelindung yang bertindak sebagai "satpam" untuk halaman Dashboard.
export default function PrivateRoute({children} : {children: ReactNode}) {
    // Mengecek apakah user memiliki token aktif dari Context.
    const {token} = useAuth();

    // Jika tidak ada token (belum login), tendang user ke halaman /login.
    // Menggunakan 'replace' agar user tidak bisa kembali dengan tombol back browser.
    if (!token) return <Navigate to="/login" replace/>

    // Jika token valid, render halaman yang dituju (misalnya Dashboard).
    return <>{children}</>
}