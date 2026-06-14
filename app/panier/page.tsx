"use client";

import { useCart } from '@/context/CartContext';
import Link from 'next/link';

export default function PanierPage() {
  const { items, removeFromCart, updateQuantity, getTotal } = useCart();

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-8">Votre Panier</h1>
        {items.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-lg text-gray-600">Votre panier est vide.</p>
            <Link
              href="/poissons"
              className="mt-4 inline-block bg-indigo-600 text-white px-6 py-2 rounded-md hover:bg-indigo-700 transition"
            >
              Continuer vos achats
            </Link>
          </div>
        ) : (
          <div className="bg-white shadow-md rounded-lg overflow-hidden">
            <ul className="divide-y divide-gray-200">
              {items.map((item) => (
                <li key={item.id} className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded-md mr-4"
                      />
                      <div>
                        <h3 className="text-lg font-medium text-gray-900">{item.name}</h3>
                        <p className="text-gray-600">Prix unitaire: {item.price} €</p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <div className="flex items-center border rounded-md px-2 py-1 mr-4">
                        <button
                          onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                          className="text-gray-500 hover:text-gray-700 focus:outline-none"
                        >
                          <span className="sr-only">Diminuer la quantité</span>
                          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                          </svg>
                        </button>
                        <span className="mx-2 text-gray-700">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="text-gray-500 hover:text-gray-700 focus:outline-none"
                        >
                          <span className="sr-only">Augmenter la quantité</span>
                          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                          </svg>
                        </button>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-red-500 hover:text-red-700 focus:outline-none"
                      >
                        <span className="sr-only">Supprimer</span>
                        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </div>
                  <div className="mt-2 text-right">
                    <p className="text-gray-900 font-medium">
                      Total: {(item.price * item.quantity).toFixed(2)} €
                    </p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="bg-gray-50 p-6 border-t border-gray-200">
              <div className="flex justify-between items-center">
                <p className="text-xl font-bold text-gray-900">Total:</p>
                <p className="text-xl font-bold text-gray-900">{getTotal().toFixed(2)} €</p>
              </div>
              <div className="mt-4 flex justify-between items-center">
                <Link
                  href="/poissons"
                  className="text-indigo-600 hover:text-indigo-900"
                >
                  Continuer vos achats
                </Link>
                <button
                  onClick={() => {
                    if (window.confirm('Êtes-vous sûr de vouloir vider le panier ?')) {
                      items.forEach((item) => removeFromCart(item.id));
                    }
                  }}
                  className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition"
                >
                  Vider le panier
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}