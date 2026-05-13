/**
 * Componente: Tabla de Usuarios
 * Muestra lista de usuarios con opciones de editar y eliminar
 */

'use client';

import { useState } from 'react';
import { User, UserRole } from '@prisma/client';

interface UsersTableProps {
  users: (Omit<User, 'password'> & {
    id: string;
    email: string;
    name: string;
    role: UserRole;
    phone?: string;
    department?: string;
    isActive: boolean;
    createdAt: Date;
  })[];
  onEdit: (user: any) => void;
  onDelete: (userId: string) => void;
  isLoading?: boolean;
}

const getRoleLabel = (role: UserRole): string => {
  const labels: Record<UserRole, string> = {
    JEFE: 'Jefe',
    SECRETARIA: 'Secretaria',
    ASISTENTE: 'Asistente',
    DOMICILIARIO: 'Domiciliario',
    ADMIN: 'Administrador',
  };
  return labels[role];
};

const getRoleColor = (role: UserRole): string => {
  const colors: Record<UserRole, string> = {
    JEFE: 'bg-red-100 text-red-800',
    SECRETARIA: 'bg-blue-100 text-blue-800',
    ASISTENTE: 'bg-green-100 text-green-800',
    DOMICILIARIO: 'bg-yellow-100 text-yellow-800',
    ADMIN: 'bg-purple-100 text-purple-800',
  };
  return colors[role];
};

export function UsersTable({
  users,
  onEdit,
  onDelete,
  isLoading = false,
}: UsersTableProps) {
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleDelete = async (userId: string) => {
    if (!confirm('¿Estás seguro de que deseas eliminar este usuario?')) {
      return;
    }

    setDeletingId(userId);
    try {
      await onDelete(userId);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm text-left text-gray-700">
        <thead className="bg-gray-100 border-b-2 border-gray-300">
          <tr>
            <th className="px-6 py-3 font-semibold">Nombre</th>
            <th className="px-6 py-3 font-semibold">Email</th>
            <th className="px-6 py-3 font-semibold">Rol</th>
            <th className="px-6 py-3 font-semibold">Departamento</th>
            <th className="px-6 py-3 font-semibold">Teléfono</th>
            <th className="px-6 py-3 font-semibold">Estado</th>
            <th className="px-6 py-3 font-semibold text-center">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {users.length === 0 ? (
            <tr>
              <td colSpan={7} className="px-6 py-8 text-center text-gray-500">
                No hay usuarios disponibles
              </td>
            </tr>
          ) : (
            users.map((user) => (
              <tr
                key={user.id}
                className="border-b hover:bg-gray-50 transition-colors"
              >
                <td className="px-6 py-4 font-medium">{user.name}</td>
                <td className="px-6 py-4">{user.email}</td>
                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${getRoleColor(
                      user.role
                    )}`}
                  >
                    {getRoleLabel(user.role)}
                  </span>
                </td>
                <td className="px-6 py-4">{user.department || '-'}</td>
                <td className="px-6 py-4">{user.phone || '-'}</td>
                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      user.isActive
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                    }`}
                  >
                    {user.isActive ? 'Activo' : 'Inactivo'}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex justify-center gap-2">
                    <button
                      onClick={() => onEdit(user)}
                      disabled={isLoading}
                      className="px-3 py-1 bg-blue-500 text-white text-xs rounded hover:bg-blue-600 disabled:opacity-50 transition-colors"
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => handleDelete(user.id)}
                      disabled={isLoading || deletingId === user.id}
                      className="px-3 py-1 bg-red-500 text-white text-xs rounded hover:bg-red-600 disabled:opacity-50 transition-colors"
                    >
                      {deletingId === user.id ? 'Eliminando...' : 'Eliminar'}
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
