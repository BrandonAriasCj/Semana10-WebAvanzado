import Link from "next/link";
import { CharacterResponse } from "@/types/rickandmorty";
import { IoPersonOutline } from "react-icons/io5";
import Image from "next/image";

async function getCharacters(): Promise<CharacterResponse> {
  // SSG - Forzamos el caché sin revalidación para generar páginas estáticas
  const res = await fetch("https://rickandmortyapi.com/api/character", {
    cache: 'force-cache' // Fuerza el caché para SSG
  });

  if (!res.ok) throw new Error("Error al cargar personajes");

  return res.json();
}

const statusColors = {
  'Alive': 'bg-green-500',
  'Dead': 'bg-red-500',
  'unknown': 'bg-gray-500'
};

export default async function CharactersList() {
  const data = await getCharacters();
  const characters = data.results;

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-white text-center mb-4 drop-shadow-lg">
          <IoPersonOutline size={40} className="inline-block" /> Personajes de Rick & Morty
        </h1>
        <p className="text-white text-center mb-8 opacity-90">
          Lista completa de personajes (SSG - Static Site Generation)
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {characters.map((character) => (
            <Link
              key={character.id}
              href={`/rickandmorty/character/${character.id}`}
              className="transform transition hover:scale-105"
            >
              <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl cursor-pointer">
                <div className="relative">
                  <Image
                    width={300}
                    height={300}
                    src={character.image}
                    alt={character.name}
                    className="w-full h-64 object-cover"
                    priority={false} // Lazy loading
                  />
                  <div className={`absolute top-2 right-2 ${statusColors[character.status]} text-white px-2 py-1 rounded-full text-xs font-semibold`}>
                    {character.status}
                  </div>
                </div>
                
                <div className="p-4">
                  <h2 className="text-xl font-bold text-gray-800 mb-2">
                    {character.name}
                  </h2>
                  <p className="text-gray-600 text-sm mb-1">
                    <strong>Especie:</strong> {character.species}
                  </p>
                  <p className="text-gray-600 text-sm mb-1">
                    <strong>Género:</strong> {character.gender}
                  </p>
                  <p className="text-gray-600 text-sm">
                    <strong>Origen:</strong> {character.origin.name}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-white opacity-75 text-sm">
            Total de personajes: {data.info.count} | Páginas: {data.info.pages}
          </p>
        </div>
      </div>
    </div>
  );
}