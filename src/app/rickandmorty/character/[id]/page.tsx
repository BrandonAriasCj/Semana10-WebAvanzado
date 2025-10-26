import Link from 'next/link';
import { Metadata } from 'next';
import { Character, CharacterResponse } from '@/types/rickandmorty';
import Image from 'next/image';
import { IoArrowBack, IoLocationOutline, IoPersonOutline, IoTimeOutline } from 'react-icons/io5';

interface CharacterPageProps {
  params: {
    id: string;
  };
}

async function getCharacter(id: string): Promise<Character> {
  const res = await fetch(`https://rickandmortyapi.com/api/character/${id}`, {
    next: { revalidate: 864000 } // Revalida cada 10 días (10 * 24 * 60 * 60 = 864000 segundos)
  });

  if (!res.ok) throw new Error('Personaje no encontrado');
  return res.json();
}

async function getAllCharacters(): Promise<Character[]> {
  let allCharacters: Character[] = [];
  let nextUrl = 'https://rickandmortyapi.com/api/character';

  while (nextUrl) {
    const res = await fetch(nextUrl);
    const data: CharacterResponse = await res.json();
    allCharacters = [...allCharacters, ...data.results];
    nextUrl = data.info.next || '';
  }

  return allCharacters;
}

export async function generateStaticParams() {
  // Genera los parámetros estáticos para todos los personajes
  const characters = await getAllCharacters();

  return characters.map((character) => ({
    id: character.id.toString(),
  }));
}

export async function generateMetadata({ params }: CharacterPageProps): Promise<Metadata> {
  const { id } = await params;
  const character = await getCharacter(id);

  return {
    title: `${character.name} - Rick and Morty Portal`,
    description: `Información detallada sobre ${character.name} de Rick and Morty`,
  };
}

const statusColors = {
  'Alive': 'bg-green-500',
  'Dead': 'bg-red-500',
  'unknown': 'bg-gray-500'
};

const genderColors = {
  'Male': 'bg-blue-500',
  'Female': 'bg-pink-500',
  'Genderless': 'bg-purple-500',
  'unknown': 'bg-gray-500'
};

export default async function CharacterDetail({ params }: CharacterPageProps) {
  const { id } = await params;
  const character = await getCharacter(id);

  return (
    <div className="p-8">
      <div className="max-w-4xl mx-auto">
        {/* Botón de regreso */}
        <Link
          href="/rickandmorty"
          className="inline-flex items-center text-white hover:text-green-300 transition mb-6"
        >
          <IoArrowBack className="mr-2" /> Volver a la lista
        </Link>

        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Header con imagen y info básica */}
          <div className="bg-gradient-to-r from-green-600 to-blue-600 p-8 text-white">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="relative">
                <Image
                  width={200}
                  height={200}
                  src={character.image}
                  alt={character.name}
                  className="w-48 h-48 rounded-full border-4 border-white shadow-lg"
                />
                <div className={`absolute -bottom-2 -right-2 ${statusColors[character.status]} text-white px-3 py-1 rounded-full text-sm font-semibold`}>
                  {character.status}
                </div>
              </div>

              <div className="text-center md:text-left">
                <h1 className="text-4xl font-bold mb-2">{character.name}</h1>
                <p className="text-xl opacity-90 mb-4">ID: #{character.id}</p>
                <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                  <span className={`${genderColors[character.gender]} px-3 py-1 rounded-full text-sm font-semibold`}>
                    {character.gender}
                  </span>
                  <span className="bg-white bg-opacity-20 px-3 py-1 rounded-full text-sm font-semibold">
                    {character.species}
                  </span>
                  {character.type && (
                    <span className="bg-white bg-opacity-20 px-3 py-1 rounded-full text-sm font-semibold">
                      {character.type}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Información detallada */}
          <div className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Información personal */}
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                  <IoPersonOutline className="mr-2 text-green-600" />
                  Información Personal
                </h2>
                <div className="space-y-3">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-600 font-semibold">Nombre</p>
                    <p className="text-lg text-gray-800">{character.name}</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-600 font-semibold">Estado</p>
                    <p className="text-lg text-gray-800">{character.status}</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-600 font-semibold">Especie</p>
                    <p className="text-lg text-gray-800">{character.species}</p>
                  </div>
                  {character.type && (
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-sm text-gray-600 font-semibold">Tipo</p>
                      <p className="text-lg text-gray-800">{character.type}</p>
                    </div>
                  )}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-600 font-semibold">Género</p>
                    <p className="text-lg text-gray-800">{character.gender}</p>
                  </div>
                </div>
              </div>

              {/* Ubicaciones */}
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                  <IoLocationOutline className="mr-2 text-blue-600" />
                  Ubicaciones
                </h2>
                <div className="space-y-3">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-600 font-semibold">Origen</p>
                    <p className="text-lg text-gray-800">{character.origin.name}</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-600 font-semibold">Última ubicación conocida</p>
                    <p className="text-lg text-gray-800">{character.location.name}</p>
                  </div>
                </div>

                {/* Información adicional */}
                <h2 className="text-2xl font-bold text-gray-800 mb-4 mt-8 flex items-center">
                  <IoTimeOutline className="mr-2 text-purple-600" />
                  Información Adicional
                </h2>
                <div className="space-y-3">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-600 font-semibold">Episodios</p>
                    <p className="text-lg text-gray-800">{character.episode.length} episodios</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-600 font-semibold">Fecha de creación</p>
                    <p className="text-lg text-gray-800">
                      {new Date(character.created).toLocaleDateString('es-ES', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-600 font-semibold">URL de la API</p>
                    <p className="text-sm text-blue-600 break-all">{character.url}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Episodios */}
            <div className="mt-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                Episodios ({character.episode.length})
              </h2>
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-2">
                  {character.episode.map((episodeUrl, index) => {
                    const episodeNumber = episodeUrl.split('/').pop();
                    return (
                      <span
                        key={index}
                        className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm font-semibold text-center"
                      >
                        Ep. {episodeNumber}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Footer con navegación */}
          <div className="bg-gray-50 p-6 flex flex-wrap gap-4 justify-center">
            <Link
              href="/rickandmorty"
              className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded transition"
            >
              Ver todos los personajes
            </Link>
            <Link
              href="/rickandmorty/search"
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded transition"
            >
              Buscar personajes
            </Link>
          </div>
        </div>

        {/* Nota sobre ISR */}
        <div className="mt-6 text-center">
          <p className="text-white opacity-75 text-sm">
            Esta página utiliza ISR (Incremental Static Regeneration) con revalidación cada 10 días
          </p>
        </div>
      </div>
    </div>
  );
}