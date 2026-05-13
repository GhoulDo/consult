/**
 * Componente: Tabla de Suscripciones/Ventas
 */

'use client';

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

interface SalesTableProps {
  subscriptions: Subscription[];
  onView: (id: string) => void;
  onEdit: (subscription: Subscription) => void;
  onCancel: (id: string) => void;
  isLoading?: boolean;
}

export function SalesTable({
  subscriptions,
  onView,
  onEdit,
  onCancel,
  isLoading = false,
}: SalesTableProps) {
  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      ACTIVA: 'bg-green-100 text-green-800',
      PAUSADA: 'bg-yellow-100 text-yellow-800',
      CANCELADA: 'bg-red-100 text-red-800',
      VENCIDA: 'bg-gray-100 text-gray-800',
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getPaymentStatus = (payments: any[]) => {
    const completed = payments.filter((p) => p.status === 'COMPLETADO').length;
    const total = payments.length;
    return total > 0 ? `${completed}/${total}` : 'Sin pagos';
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  if (isLoading) {
    return (
      <div className="text-center py-8">
        <div className="text-gray-500">Cargando suscripciones...</div>
      </div>
    );
  }

  if (subscriptions.length === 0) {
    return (
      <div className="text-center py-8">
        <div className="text-gray-500">No hay suscripciones registradas</div>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead className="bg-gray-100 border-b border-gray-200">
          <tr>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
              Plan
            </th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
              Cliente
            </th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
              Monto
            </th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
              Ciclo
            </th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
              Estado
            </th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
              Pagos
            </th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
              Renovación
            </th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
              Acciones
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {subscriptions.map((sub) => (
            <tr key={sub.id} className="hover:bg-gray-50 transition">
              <td className="px-6 py-4">
                <div>
                  <p className="font-medium text-gray-900">{sub.planName}</p>
                  <p className="text-xs text-gray-500">{sub.id.slice(0, 8)}</p>
                </div>
              </td>
              <td className="px-6 py-4">
                <div>
                  <p className="font-medium text-gray-900">{sub.client.name}</p>
                  <p className="text-xs text-gray-500">{sub.client.email}</p>
                </div>
              </td>
              <td className="px-6 py-4">
                <p className="font-semibold text-gray-900">
                  {new Intl.NumberFormat('es-ES', {
                    style: 'currency',
                    currency: sub.currency,
                  }).format(sub.price)}
                </p>
              </td>
              <td className="px-6 py-4">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                  {sub.billingCycle}
                </span>
              </td>
              <td className="px-6 py-4">
                <span
                  className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                    sub.status
                  )}`}
                >
                  {sub.status}
                </span>
              </td>
              <td className="px-6 py-4">
                <span className="text-sm text-gray-600">
                  {getPaymentStatus(sub.payments)}
                </span>
              </td>
              <td className="px-6 py-4">
                <p className="text-sm text-gray-900">
                  {formatDate(sub.renewalDate)}
                </p>
              </td>
              <td className="px-6 py-4">
                <div className="flex gap-2">
                  <button
                    onClick={() => onView(sub.id)}
                    className="px-2 py-1 text-blue-600 hover:text-blue-800 text-sm"
                    title="Ver detalles"
                  >
                    👁️
                  </button>
                  <button
                    onClick={() => onEdit(sub)}
                    className="px-2 py-1 text-green-600 hover:text-green-800 text-sm"
                    title="Editar"
                  >
                    ✏️
                  </button>
                  {sub.status === 'ACTIVA' && (
                    <button
                      onClick={() => {
                        if (
                          window.confirm(
                            '¿Está seguro de que desea cancelar esta suscripción?'
                          )
                        ) {
                          onCancel(sub.id);
                        }
                      }}
                      className="px-2 py-1 text-red-600 hover:text-red-800 text-sm"
                      title="Cancelar"
                    >
                      ❌
                    </button>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
