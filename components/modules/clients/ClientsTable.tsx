/**
 * Componente: Tabla de Clientes
 * Muestra lista de clientes con opciones de ver detalles, editar y eliminar
 */

'use client';

import { useState } from 'react';

interface ClientsTableProps {
  clients: Array<{
    id: string;
    name: string;
    email: string;
    company: string;
    phone?: string;
    city?: string;
    industry?: string;
    isActive: boolean;
    createdAt: Date;
    subscriptions?: Array<{
      status: string;
    }>;
  }>;
  onView: (clientId: string) => void;
  onEdit: (client: any) => void;
  onDelete: (clientId: string) => void;
  isLoading?: boolean;
}

const getSubscriptionStatusColor = (status?: string): string => {
  const colors: Record<string, string> = {
    ACTIVA: 'bg-green-100 text-green-800',
    PAUSADA: 'bg-yellow-100 text-yellow-800',
    CANCELADA: 'bg-red-100 text-red-800',
    VENCIDA: 'bg-gray-100 text-gray-800',
  };
  return colors[status || 'VENCIDA'] || 'bg-gray-100 text-gray-800';
};

export function ClientsTable({
  clients,
  onView,
  onEdit,
  onDelete,
  isLoading = false,
}: ClientsTableProps) {
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleDelete = async (clientId: string) => {
    if (!confirm('¿Estás seguro de que deseas eliminar este cliente?')) {
      return;
    }

    setDeletingId(clientId);
    try {
      await onDelete(clientId);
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
            <th className="px-6 py-3 font-semibold">Empresa</th>
            <th className="px-6 py-3 font-semibold">Teléfono</th>
            <th className="px-6 py-3 font-semibold">Ciudad</th>
            <th className="px-6 py-3 font-semibold">Suscripción</th>
            <th className="px-6 py-3 font-semibold">Estado</th>
            <th className="px-6 py-3 font-semibold text-center">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {clients.length === 0 ? (
            <tr>
              <td colSpan={8} className="px-6 py-8 text-center text-gray-500">
                No hay clientes disponibles
              </td>
            </tr>
          ) : (
            clients.map((client) => (
              <tr
                key={client.id}
                className="border-b hover:bg-gray-50 transition-colors"
              >
                <td className="px-6 py-4 font-medium">{client.name}</td>
                <td className="px-6 py-4">{client.email}</td>
                <td className="px-6 py-4">{client.company}</td>
                <td className="px-6 py-4">{client.phone || '-'}</td>
                <td className="px-6 py-4">{client.city || '-'}</td>
                <td className="px-6 py-4">
                  {client.subscriptions && client.subscriptions.length > 0 ? (
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${getSubscriptionStatusColor(
                        client.subscriptions[0].status
                      )}`}
                    >
                      {client.subscriptions[0].status}
                    </span>
                  ) : (
                    <span className="text-gray-500 text-xs">Sin suscripción</span>
                  )}
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      client.isActive
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                    }`}
                  >
                    {client.isActive ? 'Activo' : 'Inactivo'}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex justify-center gap-1">
                    <button
                      onClick={() => onView(client.id)}
                      disabled={isLoading}
                      className="px-2 py-1 bg-green-500 text-white text-xs rounded hover:bg-green-600 disabled:opacity-50 transition-colors"
                      title="Ver detalles"
                    >
                      👁️
                    </button>
                    <button
                      onClick={() => onEdit(client)}
                      disabled={isLoading}
                      className="px-2 py-1 bg-blue-500 text-white text-xs rounded hover:bg-blue-600 disabled:opacity-50 transition-colors"
                      title="Editar"
                    >
                      ✏️
                    </button>
                    <button
                      onClick={() => handleDelete(client.id)}
                      disabled={isLoading || deletingId === client.id}
                      className="px-2 py-1 bg-red-500 text-white text-xs rounded hover:bg-red-600 disabled:opacity-50 transition-colors"
                      title="Eliminar"
                    >
                      {deletingId === client.id ? '⏳' : '🗑️'}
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
