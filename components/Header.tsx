"use client";

import Link from "next/link";
import { useCart } from "../context/CartContext";

export default function Header() {
  const { getItemCount } = useCart();
  
  return (
    <header className="bg-gray-800 text-white p-4">
      <nav className="container mx-auto flex justify-between items-center">
        <div className="text-xl font-bold">
          <Link href="/">Poissons Exquis</Link>
        </div>
        <div className="flex space-x-4">
          <Link href="/" className="hover:text-gray-300">Accueil</Link>
          <Link href="/poissons" className="hover:text-gray-300">Poissons</Link>
          <Link href="/panier" className="hover:text-gray-300 flex items-center">
            Panier
            {getItemCount() > 0 && (
              <span className="ml-1 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                {getItemCount()}
              </span>
            )}
          </Link>
        </div>
      </nav>
    </header>
  );
}
