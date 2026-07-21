import { Link } from "react-router-dom";
import { buttonVariants } from "@/components/ui/button";

export default function Cart() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 text-center">
      <h1 className="text-3xl font-bold tracking-tight text-gray-900">Your Cart is Empty</h1>
      <p className="text-gray-500">Sepertinya kamu belum memasukkan barang apapun.</p>
      <Link to="/products" className={buttonVariants({ variant: "outline", className: "mt-4" })}>
        Continue Shopping
      </Link>
    </div>
  );
}