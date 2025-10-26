'use client';

import { useState, useEffect } from 'react';
import { Character, CharacterResponse, SearchFilters } from '@/types/rickandmorty';
import { IoSearch, IoFilter } from 'react-icons/io5';
import Image from 'next/image';
import Link from 'next/link';

const statusColors = {
  'Alive': 'bg-green-500',
  'Dead': 'bg-red-500',
  'unknown': 'bg-gray-500'
};

export default function SearchPage() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState<SearchFilters>({
    name: '',
    status: '',
    species: '',
    type: '',
    gender: ''
  });

  // CSR - Búsqueda en tiempo real
  useEffect(() => {
    const searchCharacters = async () => {
      setLoading(true);
      setError(null);

      try {
        // Construir URL de búsqueda
        const params = new URLSearchParams();
        Object.entries(filters).forEach(([key, value]) => {
          if (value && value.trim()) {
            params.append(key, value.trim());
          }
        });

        const url = `https://rickandmortyapi.com/api/character${params.toString() ? `?${params.toString()}` : ''}`;
        
        const res = await fetch(url);
        
        if (!res.ok) {
          if (res.status === 404) {
            setCharacters([]);
            setError('No se encontraron personajes con esos criterios');
          } else {
            throw new Error('Error en la búsqueda');
          }
        } else {
          const data: CharacterResponse = await res.json();
          setCharacters(data.results);
        }
      } catch (err) {
        setError('Error al buscar personajes');
        setCharacters([]);
      } finally {
        setLoading(false);
      }
    };

    // Debounce para evitar muchas peticiones
    const timeoutId = setTimeout(searchCharacters, 300);
    return () => clearTimeout(timeoutId);
  }, [filters]);

  const handleFilterChange = (key: keyof SearchFilters, value: string) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-white text-center mb-8 drop-shadow-lg">
          <IoSearch size={40} className="inline-block" /> Búsqueda de Personajes
        </h1>
        <p className="text-white text-center mb-8 opacity-90">
          Búsqueda en tiempo real (CSR - Client Side Rendering)
        </p>

        {/* Filtros de búsqueda */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
            <IoFilter className="mr-2" /> Filtros de Búsqueda
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nombre
              </label>
              <input
                type="text"
                value={filters.name || ''}
                onChange={(e) => handleFilterChange('name', e.target.value)}
                placeholder="Ej: Rick, Morty..."
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Estado
              </label>
              <select
                value={filters.status || ''}
                onChange={(e) => handleFilterChange('status', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="">Todos</option>
                <option value="alive">Vivo</option>
                <option value="dead">Muerto</option>
                <option value="unknown">Desconocido</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Especie
              </label>
              <input
                type="text"
                value={filters.species || ''}
                onChange={(e) => handleFilterChange('species', e.target.value)}
                placeholder="Ej: Human, Alien..."
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tipo
              </label>
              <input
                type="text"
                value={filters.type || ''}
                onChange={(e) => handleFilterChange('type', e.target.value)}
                placeholder="Ej: Genetic experiment..."
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Género
              </label>
              <select
                value={filters.gender || ''}
                onChange={(e) => handleFilterChange('gender', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="">Todos</option>
                <option value="female">Femenino</option>
                <option value="male">Masculino</option>
                <option value="genderless">Sin género</option>
                <option value="unknown">Desconocido</option>
              </select>
            </div>
          </div>
        </div>

        {/* Resultados */}
        {loading && (
          <div className="text-center text-white text-xl">
            Buscando personajes...
          </div>
        )}

        {error && (
          <div className="text-center text-red-300 text-xl bg-red-900 bg-opacity-50 rounded-lg p-4">
            {error}
          </div>
        )}

        {!loading && !error && characters.length > 0 && (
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
                      priority={false}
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
        )}

        {!loading && !error && characters.length === 0 && (
          <div className="text-center text-white text-xl">
            No se encontraron personajes. Intenta con otros filtros.
          </div>
        )}
      </div>
    </div>
  );
}