/**
 * Página: Gestión de Ventas y Suscripciones
 * Módulo 3
 */

'use client';

import { useEffect, useState, useCallback } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { SalesTable } from '@/components/modules/sales/SalesTable';
import { SubscriptionForm } from '@/components/modules/sales/SubscriptionForm';
import { SubscriptionDetails } from '@/components/modules/sales/SubscriptionDetails';
import { Modal } from '@/components/common/Modal';

interface Client {
  id: string;
  name: string;
}

interface Subscription {
  id: string;
  clientId: string;
  planName: string;
  price: number;
  currency: string;
  status: string;
  billingCycle: string;
  autoRenewal: boolean;
  startDate: Date;
  endDate?: Date;
  renewalDate: Date;
  client: {
    id: string;
    name: string;
    email: string;
    company: string;
  };
  payments: Array<{
    id: string;
    amount: number;
    currency: string;
    method: string;
    status: string;
    reference?: string;
    description?: string;
    dueDate?: Date;
    paidDate?: Date;
    createdAt: Date;
  }>;
}

interface SalesStats {
  totalSubscriptions: number;
  activeSubscriptions: number;
  cancelledSubscriptions: number;
  totalRevenue: number;
  pendingPayments: number;
  averageContractValue: number;
}

export default function SalesPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [stats, setStats] = useState<SalesStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showFormModal, setShowFormModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedSubscription, setSelectedSubscription] =
    useState<Subscription | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [billingCycleFilter, setBillingCycleFilter] = useState('');

  const hasPermission =
    session?.user?.role === 'JEFE' || session?.user?.role === 'ADMIN';

  // Verificar autenticación
  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    }
  }, [status, router]);

  // Cargar clientes
  const fetchClients = useCallback(async () => {
    try {
      const response = await fetch('/api/clients?isActive=true');
      if (!response.ok) throw new Error('Error al cargar clientes');
      const data = await response.json();
      setClients(data.data);
    } catch (err) {
      console.error('Error loading clients:', err);
    }
  }, []);

  // Cargar suscripciones
  const fetchSubscriptions = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const params = new URLSearchParams();
      if (searchTerm) params.append('search', searchTerm);
      if (statusFilter) params.append('status', statusFilter);
      if (billingCycleFilter) params.append('billingCycle', billingCycleFilter);

      const response = await fetch(`/api/sales?${params.toString()}`);
      if (!response.ok) throw new Error('Error al cargar suscripciones');

      const data = await response.json();
      setSubscriptions(data.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error desconocido');
    } finally {
      setLoading(false);
    }
  }, [searchTerm, statusFilter, billingCycleFilter]);

  // Cargar estadísticas
  const fetchStats = useCallback(async () => {
    try {
      const response = await fetch('/api/sales/stats');
      if (!response.ok) throw new Error('Error al cargar estadísticas');
      const data = await response.json();
      setStats(data.data.stats);
    } catch (err) {
      console.error('Error loading stats:', err);
    }
  }, []);

  // Efecto inicial
  useEffect(() => {
    if (hasPermission || session) {
      fetchClients();
      const debounceTimer = setTimeout(() => {
        fetchSubscriptions();
        fetchStats();
      }, 300);

      return () => clearTimeout(debounceTimer);
    }
  }, [
    searchTerm,
    statusFilter,
    billingCycleFilter,
    session?.user?.role,
    fetchClients,
    fetchSubscriptions,
    fetchStats,
    hasPermission,
    session,
  ]);

  const handleCreateClick = () => {
    setSelectedSubscription(null);
    setShowFormModal(true);
  };

  const handleViewClick = async (subscriptionId: string) => {
    try {
      const response = await fetch(`/api/sales/${subscriptionId}`);
      if (!response.ok) throw new Error('Error al cargar suscripción');

      const data = await response.json();
      setSelectedSubscription(data.data);
      setShowDetailsModal(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al cargar suscripción');
    }
  };

  const handleEditClick = (subscription: Subscription) => {
    if (!hasPermission) {
      setError('No tienes permiso para editar suscripciones');
      return;
    }
    setSelectedSubscription(subscription);
    setShowFormModal(true);
  };

  const handleCancelClick = async (subscriptionId: string) => {
    try {
      const response = await fetch(`/api/sales/${subscriptionId}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Error al cancelar suscripción');
      }

      await fetchSubscriptions();
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al cancelar suscripción');
    }
  };

  const handleFormSubmit = async (data: any) => {
    try {
      if (selectedSubscription) {
        // Actualizar
        const response = await fetch(`/api/sales/${selectedSubscription.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || 'Error al actualizar suscripción');
        }
      } else {
        // Crear
        const response = await fetch('/api/sales', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || 'Error al crear suscripción');
        }
      }

      await fetchSubscriptions();
      setShowFormModal(false);
      setSelectedSubscription(null);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error desconocido');
    }
  };

  const handleAddPayment = async (data: any) => {
    try {
      const response = await fetch(`/api/sales/${data.subscriptionId}/payments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Error al registrar pago');
      }

      // Recargar detalles
      if (selectedSubscription) {
        await handleViewClick(selectedSubscription.id);
      }
      await fetchSubscriptions();
      await fetchStats();
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al registrar pago');
    }
  };

  const handleMarkAsPaid = async (paymentId: string) => {
    try {
      const response = await fetch(`/api/payments/${paymentId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: 'COMPLETADO',
          paidDate: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Error al actualizar pago');
      }

      // Recargar detalles
      if (selectedSubscription) {
        await handleViewClick(selectedSubscription.id);
      }
      await fetchSubscriptions();
      await fetchStats();
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al actualizar pago');
    }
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
          <h1 className="text-3xl font-bold text-gray-900">Ventas y Suscripciones</h1>
          <p className="text-gray-600 mt-1">
            Gestiona suscripciones, pagos e ingresos
          </p>
        </div>
        {hasPermission && (
          <button
            onClick={handleCreateClick}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-medium transition-colors"
          >
            + Nueva Suscripción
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

      {/* Estadísticas */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-gray-600 text-sm font-medium">Total Suscripciones</p>
            <p className="text-3xl font-bold text-gray-900 mt-2">
              {stats.totalSubscriptions}
            </p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-gray-600 text-sm font-medium">Activas</p>
            <p className="text-3xl font-bold text-green-600 mt-2">
              {stats.activeSubscriptions}
            </p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-gray-600 text-sm font-medium">Ingresos Totales</p>
            <p className="text-3xl font-bold text-blue-600 mt-2">
              ${stats.totalRevenue.toFixed(2)}
            </p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-gray-600 text-sm font-medium">Pagos Pendientes</p>
            <p className="text-3xl font-bold text-yellow-600 mt-2">
              {stats.pendingPayments}
            </p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-gray-600 text-sm font-medium">Valor Promedio</p>
            <p className="text-3xl font-bold text-purple-600 mt-2">
              ${stats.averageContractValue.toFixed(0)}
            </p>
          </div>
        </div>
      )}

      {/* Filtros */}
      <div className="bg-white rounded-lg shadow p-4 space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Buscar
            </label>
            <input
              type="text"
              placeholder="Plan, cliente..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Estado
            </label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Todos</option>
              <option value="ACTIVA">Activas</option>
              <option value="CANCELADA">Canceladas</option>
              <option value="PAUSADA">Pausadas</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Ciclo
            </label>
            <select
              value={billingCycleFilter}
              onChange={(e) => setBillingCycleFilter(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Todos</option>
              <option value="MENSUAL">Mensual</option>
              <option value="TRIMESTRAL">Trimestral</option>
              <option value="ANUAL">Anual</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              &nbsp;
            </label>
            <button
              onClick={() => {
                setSearchTerm('');
                setStatusFilter('');
                setBillingCycleFilter('');
              }}
              className="w-full px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 font-medium transition-colors"
            >
              Limpiar
            </button>
          </div>
        </div>
      </div>

      {/* Tabla de Suscripciones */}
      <div className="bg-white rounded-lg shadow p-6">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="text-gray-500">Cargando suscripciones...</div>
          </div>
        ) : (
          <>
            <div className="mb-4 text-sm text-gray-600">
              Total: <strong>{subscriptions.length}</strong>
            </div>
            <SalesTable
              subscriptions={subscriptions}
              onView={handleViewClick}
              onEdit={handleEditClick}
              onCancel={handleCancelClick}
              isLoading={loading}
            />
          </>
        )}
      </div>

      {/* Modal de Formulario */}
      <Modal
        isOpen={showFormModal}
        title={selectedSubscription ? 'Editar Suscripción' : 'Nueva Suscripción'}
        onClose={() => {
          setShowFormModal(false);
          setSelectedSubscription(null);
        }}
        size="lg"
      >
        <SubscriptionForm
          subscription={selectedSubscription || undefined}
          clients={clients}
          onSubmit={handleFormSubmit}
          onCancel={() => {
            setShowFormModal(false);
            setSelectedSubscription(null);
          }}
          isLoading={loading}
        />
      </Modal>

      {/* Modal de Detalles */}
      <Modal
        isOpen={showDetailsModal}
        title="Detalles de Suscripción"
        onClose={() => setShowDetailsModal(false)}
        size="lg"
      >
        {selectedSubscription && (
          <SubscriptionDetails
            subscription={selectedSubscription}
            onAddPayment={handleAddPayment}
            onMarkAsPaid={handleMarkAsPaid}
            onClose={() => setShowDetailsModal(false)}
            isLoading={loading}
          />
        )}
      </Modal>
    </div>
  );
}
