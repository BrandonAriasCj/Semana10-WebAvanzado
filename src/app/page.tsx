import Link from 'next/link';
import { IoGameController, IoRocket } from 'react-icons/io5';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-purple-900 flex items-center justify-center">
      <div className="text-center text-white p-8 max-w-4xl">
        <h1 className="text-6xl font-bold mb-4 drop-shadow-lg">
          Next.js Lab Portal
        </h1>
        <p className="text-xl mb-12 opacity-90">
          Explora aplicaciones con SSG, ISR y CSR
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Pokemon Card */}
          <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-8 hover:bg-opacity-20 transition">
            <IoGameController size={80} className="mx-auto mb-4 text-yellow-300" />
            <h2 className="text-3xl font-bold mb-4">Pokédex</h2>
            <p className="text-lg mb-6 opacity-90">
              Explora el mundo Pokémon con SSG e ISR
            </p>
            <Link
              href="/pokemon"
              className="inline-block bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-3 px-6 rounded-full transition transform hover:scale-105 shadow-lg"
            >
              Explorar Pokédex
            </Link>
          </div>

          {/* Rick and Morty Card */}
          <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-8 hover:bg-opacity-20 transition">
            <IoRocket size={80} className="mx-auto mb-4 text-green-300" />
            <h2 className="text-3xl font-bold mb-4">Rick & Morty</h2>
            <p className="text-lg mb-6 opacity-90">
              Explora el multiverso con SSG, ISR y CSR
            </p>
            <Link
              href="/rickandmorty"
              className="inline-block bg-green-400 hover:bg-green-500 text-black font-bold py-3 px-6 rounded-full transition transform hover:scale-105 shadow-lg"
            >
              Explorar Portal
            </Link>
          </div>
        </div>

        <div className="mt-12 text-sm opacity-75">
          <p>Tecnologías: Next.js 16 • TypeScript • Tailwind CSS • React Icons</p>
        </div>
      </div>
    </div>
  );
}