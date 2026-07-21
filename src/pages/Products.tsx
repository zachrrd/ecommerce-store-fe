import ProductCard from "@/components/ProductCard";

// Export interface agar bisa digunakan di file lain
export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  image: string;
}

// Export dummy data agar ProductDetail bisa membacanya nanti
export const dummyProducts: Product[] = [
  { 
    id: 1, 
    name: "Minimalist Boxy Hoodie", 
    price: 350000, 
    description: "Hoodie berpotongan boxy dengan warna solid yang kalem. Cocok untuk layer harian tanpa terlihat berlebihan.", 
    image: "https://placehold.co/400x400?text=Boxy+Hoodie" 
  },
  { 
    id: 2, 
    name: "Classic White Sneakers", 
    price: 550000, 
    description: "Sneakers putih bersih tanpa logo mencolok. Desain tak lekang oleh waktu yang pas untuk segala aktivitas.", 
    image: "https://placehold.co/400x400?text=White+Sneakers" 
  },
  { 
    id: 3, 
    name: "Canvas Tote Bag", 
    price: 120000, 
    description: "Tas kanvas tebal dengan desain simpel dan ruang penyimpanan yang luas untuk barang bawaan esensialmu.", 
    image: "https://placehold.co/400x400?text=Tote+Bag" 
  },
];

export default function Products() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight text-gray-900">All Products</h1>
      
      {/* Grid Layout */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {dummyProducts.map((product) => (
          <ProductCard 
            key={product.id} 
            id={product.id}
            name={product.name}
            price={product.price}
            description={product.description}
            image={product.image}
          />
        ))}
      </div>
    </div>
  );
}