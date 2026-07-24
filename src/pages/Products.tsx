import { useEffect, useState } from "react";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { api } from "@/services/api";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

type ProductType = {
  id: number;
  title: string;
  description: string;
}

export default function Products() {
  const [products, setProducts] = useState<ProductType[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState<ProductType | null>(null)

  // FETCH DATA DARI API (Requirement 2)
  // Menggunakan useEffect untuk memanggil data saat komponen pertama kali di-render.
  // Proses asynchronous dibungkus dengan try-catch agar error handling lebih aman.
  useEffect(() => {
    const fecthData = async () => {
      try {
        const res = await api.get("/products")
        setProducts(res.data)
      } catch (error) {
        console.error("Gagal fetch data products!", error);
      } finally {
        // Apapun yang terjadi (sukses/gagal), loading dimatikan agar UI bisa merender
        setLoading(false)
      }
    }
    fecthData()
  }, [])

  return (
    <div className="p-4">
      <h1 className="text-4xl font-bold mb-4">Products</h1>
      {loading ? (
        <p className="text-card">Loading...</p>
      ):(
      
      // GRID LAYOUT & SHADCN UI (Requirement 1)
      // Menggunakan class Tailwind 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3' 
      // untuk memastikan katalog produk tetap responsif di berbagai device.
      <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-4">
        {products.map((product) => (
          
          // Komponen Card dan Dialog ini di-import dari ShadCN UI.
          // Memberikan tampilan yang clean dan estetik secara instan.
          <Dialog key={product.id}>
            <DialogTrigger>
              <Card
                onClick={() => setSelectedProduct(product)}
                className="cursor-pointer hover:shadow-md transition"
              >
                <CardHeader>
                  <CardTitle>{product.title}</CardTitle>
                  <CardDescription className="truncate">{product.description}</CardDescription>
                </CardHeader>
              </Card>
            </DialogTrigger>
            <DialogContent>
            <DialogHeader>
            <DialogTitle>{selectedProduct?.title}</DialogTitle>
            <DialogDescription>{selectedProduct?.description}</DialogDescription>
            </DialogHeader>
            </DialogContent>
          </Dialog>
        ))}
      </ul>
      )}
    </div>
  );
}