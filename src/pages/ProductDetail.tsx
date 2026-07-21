import { useParams, Link } from "react-router-dom";
import { buttonVariants } from "@/components/ui/button";
import { dummyProducts } from "./Products"; // Import data tiruan dari file Products

export default function ProductDetail() {
  const { id } = useParams(); // Mengambil ID dari URL (/products/1)
  
  // Mencari produk yang ID-nya cocok dengan parameter URL
  const product = dummyProducts.find((p) => p.id === Number(id));

  // Handling jika produk tidak ditemukan
  if (!product) {
    return (
      <div className="flex h-[50vh] flex-col items-center justify-center gap-4">
        <h1 className="text-2xl font-bold text-gray-900">Product Not Found</h1>
        <Link to="/products" className={buttonVariants({ variant: "outline" })}>
          Back to Products
        </Link>
      </div>
    );
  }

  // Tampilan detail produk
  return (
    <div className="mx-auto max-w-4xl overflow-hidden rounded-xl border border-gray-100 bg-white p-6 shadow-sm md:p-8">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <div className="aspect-square overflow-hidden rounded-lg bg-gray-50">
          <img 
            src={product.image} 
            alt={product.name} 
            className="h-full w-full object-cover object-center" 
          />
        </div>
        <div className="flex flex-col justify-center gap-4">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">{product.name}</h1>
          <p className="text-2xl font-medium text-gray-700">
            Rp {product.price.toLocaleString('id-ID')}
          </p>
          <p className="text-gray-500 leading-relaxed">{product.description}</p>
          
          <div className="mt-6">

            <Link 
              to="/cart" 
              className={buttonVariants({ variant: "default", size: "lg", className: "w-full md:w-auto" })}
            >
              Add to Cart
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}