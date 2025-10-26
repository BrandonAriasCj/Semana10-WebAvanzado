'use client';

import { useEffect } from 'react';
import { IoWarning } from 'react-icons/io5';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center p-8">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full text-center">
        <IoWarning size={64} className="text-red-500 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          ¡Wubba Lubba Dub Dub!
        </h2>
        <p className="text-gray-600 mb-6">
          Algo salió mal en el multiverso. No pudimos cargar los datos.
        </p>
        <button
          onClick={() => reset()}
          className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg transition mr-4"
        >
          Intentar de nuevo
        </button>
      </div>
    </div>
  );
}