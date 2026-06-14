"use client";

import { useCart } from "@/context/CartContext";
import { poissons } from "@/data/poissons";

export default function PoissonsPage() {
  const { addToCart } = useCart();

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-center mb-12 text-gray-800">Nos Poissons Frais</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {poissons.map((poisson: any) => (
          <div key={poisson.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
            <div className="relative h-64 bg-gray-100">
              <img
                src={poisson.image}
                alt={poisson.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = "/fish-placeholder.jpg";
                }}
              />
            </div>
            <div className="p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-2">{poisson.name}</h2>
              <p className="text-gray-600 mb-4">{poisson.description}</p>
              <div className="flex justify-between items-center mb-4">
                <span className="text-lg font-bold text-blue-600">{poisson.price.toFixed(2)} €</span>
              </div>
              <button
                onClick={() => addToCart({ ...poisson, quantity: 1 })}
                className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
              >
                Ajouter au panier
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
