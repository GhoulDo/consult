/**
 * Página: Gestión de Clientes
 * Módulo 2 - Clientes
 */

'use client';

import { useEffect, useState, useCallback } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { ClientsTable } from '@/components/modules/clients/ClientsTable';
import { ClientForm } from '@/components/modules/clients/ClientForm';
import { ClientDetails } from '@/components/modules/clients/ClientDetails';
import { Modal } from '@/components/common/Modal';

interface Client {
  id: string;
  name: string;
  email: string;
  phone?: string;
  company: string;
  address?: string;
  city?: string;
  country?: string;
  industry?: string;
  taxId?: string;
  contactPerson?: string;
  notes?: string;
  isActive: boolean;
  createdAt: Date;
  subscriptions: Array<{
    id: string;
    status: string;
    startDate: Date;
    endDate: Date;
    planName: string;
  }>;
}

export default function ClientsPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showFormModal, setShowFormModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [industryFilter, setIndustryFilter] = useState('');

  const hasPermission = session?.user?.role === 'JEFE' || session?.user?.role === 'ADMIN';

  // Verificar autenticación
  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    }
  }, [status, router]);

  // Cargar clientes
  const fetchClients = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const params = new URLSearchParams();
      if (searchTerm) params.append('search', searchTerm);
      if (industryFilter) params.append('industry', industryFilter);

      const response = await fetch(`/api/clients?${params.toString()}`);

      if (!response.ok) {
        throw new Error('Error al cargar clientes');
      }

      const data = await response.json();
      setClients(data.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error desconocido');
    } finally {
      setLoading(false);
    }
  }, [searchTerm, industryFilter]);

  useEffect(() => {
    if (hasPermission || session) {
      const debounceTimer = setTimeout(() => {
        fetchClients();
      }, 300);

      return () => clearTimeout(debounceTimer);
    }
  }, [searchTerm, industryFilter, session?.user?.role, hasPermission, fetchClients, session]);

  const handleCreateClick = () => {
    setSelectedClient(null);
    setShowFormModal(true);
  };

  const handleViewClick = async (clientId: string) => {
    try {
      const response = await fetch(`/api/clients/${clientId}`);
      if (!response.ok) throw new Error('Error al cargar cliente');

      const data = await response.json();
      setSelectedClient(data.data);
      setShowDetailsModal(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al cargar cliente');
    }
  };

  const handleEditClick = (client: Client) => {
    if (!hasPermission) {
      setError('No tienes permiso para editar clientes');
      return;
    }
    setSelectedClient(client);
    setShowFormModal(true);
  };

  const handleDeleteClick = async (clientId: string) => {
    try {
      const response = await fetch(`/api/clients/${clientId}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Error al eliminar cliente');
      }

      await fetchClients();
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al eliminar cliente');
    }
  };

  const handleFormSubmit = async (data: any) => {
    try {
      if (selectedClient) {
        // Actualizar cliente
        const response = await fetch(`/api/clients/${selectedClient.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || 'Error al actualizar cliente');
        }
      } else {
        // Crear nuevo cliente
        const response = await fetch('/api/clients', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || 'Error al crear cliente');
        }
      }

      await fetchClients();
      setShowFormModal(false);
      setSelectedClient(null);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error desconocido');
    }
  };

  const handleCloseFormModal = () => {
    setShowFormModal(false);
    setSelectedClient(null);
  };

  if (status === 'loading') {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-gray-500">Cargando...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Gestión de Clientes
          </h1>
          <p className="text-gray-600 mt-1">
            Administra la información de tus clientes y suscripciones
          </p>
        </div>
        {hasPermission && (
          <button
            onClick={handleCreateClick}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-medium transition-colors"
          >
            + Crear Cliente
          </button>
        )}
      </div>

      {/* Error Alert */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">
          {error}
          <button
            onClick={() => setError(null)}
            className="ml-2 underline hover:no-underline"
          >
            Cerrar
          </button>
        </div>
      )}

      {/* Filtros */}
      <div className="bg-white rounded-lg shadow p-4 space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Buscar
            </label>
            <input
              type="text"
              placeholder="Por nombre, email o empresa..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Industria
            </label>
            <select
              value={industryFilter}
              onChange={(e) => setIndustryFilter(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Todas las industrias</option>
              <option value="Tecnología">Tecnología</option>
              <option value="Finanzas">Finanzas</option>
              <option value="Retail">Retail</option>
              <option value="Manufactura">Manufactura</option>
              <option value="Salud">Salud</option>
              <option value="Educación">Educación</option>
              <option value="Construcción">Construcción</option>
              <option value="Transporte">Transporte</option>
              <option value="Otro">Otro</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              &nbsp;
            </label>
            <button
              onClick={() => {
                setSearchTerm('');
                setIndustryFilter('');
              }}
              className="w-full px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 font-medium transition-colors"
            >
              Limpiar Filtros
            </button>
          </div>
        </div>
      </div>

      {/* Tabla de Clientes */}
      <div className="bg-white rounded-lg shadow p-6">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="text-gray-500">Cargando clientes...</div>
          </div>
        ) : (
          <>
            <div className="mb-4 text-sm text-gray-600">
              Total de clientes: <strong>{clients.length}</strong>
            </div>
            <ClientsTable
              clients={clients}
              onView={handleViewClick}
              onEdit={handleEditClick}
              onDelete={handleDeleteClick}
              isLoading={loading}
            />
          </>
        )}
      </div>

      {/* Modal de Formulario */}
      <Modal
        isOpen={showFormModal}
        title={selectedClient ? 'Editar Cliente' : 'Crear Nuevo Cliente'}
        onClose={handleCloseFormModal}
        size="lg"
      >
        <ClientForm
          client={selectedClient || undefined}
          onSubmit={handleFormSubmit}
          onCancel={handleCloseFormModal}
          isLoading={loading}
        />
      </Modal>

      {/* Modal de Detalles */}
      <Modal
        isOpen={showDetailsModal}
        title="Detalles del Cliente"
        onClose={() => setShowDetailsModal(false)}
        size="lg"
      >
        {selectedClient && (
          <ClientDetails
            client={{
              ...selectedClient,
              subscriptions: selectedClient.subscriptions || [],
            }}
            onClose={() => setShowDetailsModal(false)}
            onCreateSubscription={(_clientId) => {
              // TODO: Implementar creación de suscripción
            }}
          />
        )}
      </Modal>
    </div>
  );
}
