'use client';

import { signOut } from 'next-auth/react';

export default function Header({ user }: any) {
  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
      <div>
        <h2 className="text-xl font-semibold text-gray-900">Bienvenido</h2>
        <p className="text-sm text-gray-600">{user?.email}</p>
      </div>

      <div className="flex items-center space-x-4">
        <button className="p-2 hover:bg-gray-100 rounded-full">
          🔔
        </button>
        <button className="p-2 hover:bg-gray-100 rounded-full">
          ⚙️
        </button>
        <button
          onClick={() => signOut()}
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg"
        >
          Cerrar Sesión
        </button>
      </div>
    </header>
  );
}
