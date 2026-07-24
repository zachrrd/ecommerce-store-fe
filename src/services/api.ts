import axios from "axios";

// Memisahkan instance Axios di file tersendiri agar kode lebih bersih.
// Base URL langsung diarahkan ke endpoint FakeStore API yang diminta oleh tugas.
export const api = axios.create({
    baseURL: "https://fakestoreapi.com/"
})