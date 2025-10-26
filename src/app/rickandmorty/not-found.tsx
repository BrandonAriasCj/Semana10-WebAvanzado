import Link from 'next/link';
import { IoSearchOutline } from 'react-icons/io5';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center p-8">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full text-center">
        <IoSearchOutline size={64} className="text-gray-400 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          Personaje no encontrado
        </h2>
        <p className="text-gray-600 mb-6">
          Este personaje no existe en ninguna dimensión conocida.
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            href="/rickandmorty"
            className="inline-block bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg transition"
          >
            Ver personajes
          </Link>
          <Link
            href="/rickandmorty/search"
            className="inline-block bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-lg transition"
          >
            Buscar
          </Link>
        </div>
      </div>
    </div>
  );
}