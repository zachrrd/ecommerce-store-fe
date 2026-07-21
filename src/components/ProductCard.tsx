import { Link } from "react-router-dom";
import { buttonVariants } from "@/components/ui/button";

interface ProductCardProps {
  id: number;
  name: string;
  price: number;
  description: string;
  image: string;
}

export default function ProductCard({ id, name, price, image }: ProductCardProps) {
  return (
    <div className="group overflow-hidden rounded-xl border border-gray-100 bg-white p-4 shadow-sm transition-all hover:shadow-md">
      <div className="aspect-square overflow-hidden rounded-lg bg-gray-50">
        <img 
          src={image} 
          alt={name} 
          className="h-full w-full object-cover object-center" 
        />
      </div>
      <div className="mt-4 flex flex-col gap-2">
        <h3 className="text-lg font-semibold text-gray-900">{name}</h3>
        {/* Format angka ke Rupiah */}
        <p className="text-gray-500">Rp {price.toLocaleString('id-ID')}</p>
        
        {/* Tombol navigasi ShadCN menuju dynamic route */}
        <Link 
          to={`/products/${id}`} 
          className={buttonVariants({ variant: "default", className: "mt-2 w-full" })}
        >
          View Details
        </Link>
      </div>
    </div>
  );
}