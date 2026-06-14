import Link from 'next/link';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-gradient-to-b from-blue-50 to-white">
      <div className="text-center max-w-4xl mx-auto">
        <h1 className="text-5xl font-bold text-gray-800 mb-6">Poissons Exquis</h1>
        <p className="text-xl text-gray-600 mb-8 leading-relaxed">
          Découvrez une sélection exquise de poissons frais et savoureux, directement de l'océan à votre table. Chaque pièce est soigneusement choisie pour garantir une qualité et une fraîcheur inégalées.
        </p>
        <div className="mt-10">
          <Link
            href="/poissons"
            className="inline-block px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition-colors duration-300"
          >
            Explorer nos poissons
          </Link>
        </div>
      </div>
    </main>
  );
}