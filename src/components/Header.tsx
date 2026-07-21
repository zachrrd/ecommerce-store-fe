import { buttonVariants } from "@/components/ui/button";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white">
      <div className="container mx-auto flex h-16 item-center justify-between px-4 md:px-8 ">
        <div className="flex items-center gap-8">
          <Link
            to="/"
            className="text-xl font-bold tracking-tight text-gray-900"
          >
            Store.
          </Link>

          <nav className="hidden md:flex gap-6">
            <Link
              to="/"
              className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors"
            >
              Home
            </Link>
            <Link
              to="/products"
              className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors"
            >
              Products
            </Link>
          </nav>
        </div>

        <div className="flex items-center">
          <Link
            to="/cart"
            className={buttonVariants({
              variant: "outline",
              className: "font-medium",
            })}
          >
            Cart (0)
          </Link>
        </div>
      </div>
    </header>
  );
}
