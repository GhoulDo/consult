/**
 * Componente: Historial de Pagos
 */

'use client';

interface Payment {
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
}

interface PaymentHistoryProps {
  payments: Payment[];
  onMarkAsPaid: (paymentId: string) => void;
  onEdit?: (payment: Payment) => void;
  isLoading?: boolean;
}

export function PaymentHistory({
  payments,
  onMarkAsPaid,
  onEdit,
  isLoading = false,
}: PaymentHistoryProps) {
  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      COMPLETADO: 'bg-green-100 text-green-800',
      PENDIENTE: 'bg-yellow-100 text-yellow-800',
      FALLIDO: 'bg-red-100 text-red-800',
      CANCELADO: 'bg-gray-100 text-gray-800',
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getMethodColor = (method: string) => {
    const colors: Record<string, string> = {
      EFECTIVO: 'text-green-600',
      TRANSFERENCIA: 'text-blue-600',
      TARJETA: 'text-purple-600',
      STRIPE: 'text-indigo-600',
    };
    return colors[method] || 'text-gray-600';
  };

  const formatDate = (date: Date | undefined) => {
    if (!date) return '-';
    return new Date(date).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const formatCurrency = (amount: number, currency: string) => {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: currency,
    }).format(amount);
  };

  if (payments.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        <p>No hay pagos registrados</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {payments.map((payment) => (
        <div
          key={payment.id}
          className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition"
        >
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <span
                  className={`inline-block text-sm font-medium ${getMethodColor(
                    payment.method
                  )}`}
                >
                  {payment.method}
                </span>
                <span
                  className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(
                    payment.status
                  )}`}
                >
                  {payment.status}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-600 text-xs">Monto</p>
                  <p className="font-semibold text-gray-900">
                    {formatCurrency(payment.amount, payment.currency)}
                  </p>
                </div>
                <div>
                  <p className="text-gray-600 text-xs">Referencia</p>
                  <p className="text-gray-900">
                    {payment.reference || 'N/A'}
                  </p>
                </div>
                <div>
                  <p className="text-gray-600 text-xs">Fecha Vencimiento</p>
                  <p className="text-gray-900">{formatDate(payment.dueDate)}</p>
                </div>
                <div>
                  <p className="text-gray-600 text-xs">Fecha Pago</p>
                  <p className="text-gray-900">{formatDate(payment.paidDate)}</p>
                </div>
              </div>

              {payment.description && (
                <p className="text-xs text-gray-600 mt-2">
                  <strong>Nota:</strong> {payment.description}
                </p>
              )}
            </div>

            <div className="flex gap-2 ml-4">
              {payment.status === 'PENDIENTE' && (
                <button
                  onClick={() => onMarkAsPaid(payment.id)}
                  disabled={isLoading}
                  className="px-3 py-1 bg-green-500 text-white text-sm rounded hover:bg-green-600 transition-colors disabled:bg-green-300"
                  title="Marcar como pagado"
                >
                  ✓
                </button>
              )}
              {onEdit && (
                <button
                  onClick={() => onEdit(payment)}
                  disabled={isLoading}
                  className="px-3 py-1 bg-blue-500 text-white text-sm rounded hover:bg-blue-600 transition-colors disabled:bg-blue-300"
                  title="Editar"
                >
                  ✏️
                </button>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
