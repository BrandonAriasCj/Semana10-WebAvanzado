import Link from 'next/link';
import { IoSearchOutline } from 'react-icons/io5';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center p-8">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full text-center">
        <IoSearchOutline size={64} className="text-gray-400 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          Pokémon no encontrado
        </h2>
        <p className="text-gray-600 mb-6">
          El Pokémon que buscas no existe o no está disponible.
        </p>
        <Link
          href="/pokemon"
          className="inline-block bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-lg transition"
        >
          Volver al Pokédex
        </Link>
      </div>
    </div>
  );
}