import { ReactNode } from "react";
import { Metadata } from "next";
import { IoRocket } from "react-icons/io5";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Rick and Morty - Next.js",
  description: "Explora el multiverso de Rick and Morty",
};

interface RickAndMortyLayoutProps {
  children: ReactNode;
}

export default function RickAndMortyLayout({ children }: RickAndMortyLayoutProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-600 to-blue-900">
      <nav className="bg-black bg-opacity-30 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link
            href="/rickandmorty"
            className="text-white text-2xl font-bold hover:text-green-300 transition"
          >
            <IoRocket size={30} className="inline-block" /> Rick & Morty Portal
          </Link>
          <div className="flex gap-4">
            <Link
              href="/rickandmorty"
              className="text-white hover:text-green-300 transition px-3 py-2 rounded"
            >
              Personajes
            </Link>
            <Link
              href="/rickandmorty/search"
              className="text-white hover:text-green-300 transition px-3 py-2 rounded"
            >
              Búsqueda
            </Link>
            <Link
              href="/pokemon"
              className="text-white hover:text-purple-300 transition px-3 py-2 rounded"
            >
              Pokédex
            </Link>
          </div>
        </div>
      </nav>
      {children}
    </div>
  );
}