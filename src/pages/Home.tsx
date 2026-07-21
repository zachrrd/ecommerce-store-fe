import { Link } from "react-router-dom";
import { buttonVariants } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <h1 className="mb-4 text-4xl font-extrabold tracking-tight text-gray-900 md:text-5xl">
        Welcome to Store.
      </h1>
      <p className="mb-8 max-w-lg text-lg text-gray-500">
        Temukan koleksi estetik dengan desain yang bersih, potongan rapi, dan estetika yang tenang.
      </p>
      <Link to="/products" className={buttonVariants({ size: "lg" })}>
        Shop Collection
      </Link>
    </div>
  );
}