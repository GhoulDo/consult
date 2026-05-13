/**
 * Componente: Detalles de Suscripción
 */

'use client';

import { useState } from 'react';
import { PaymentHistory } from './PaymentHistory';
import { PaymentForm } from './PaymentForm';

interface SubscriptionDetailsProps {
  subscription: {
    id: string;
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
  };
  onAddPayment: (data: any) => Promise<void>;
  onMarkAsPaid: (paymentId: string) => Promise<void>;
  onClose: () => void;
  isLoading?: boolean;
}

export function SubscriptionDetails({
  subscription,
  onAddPayment,
  onMarkAsPaid,
  onClose,
  isLoading = false,
}: SubscriptionDetailsProps) {
  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const [activeTab, setActiveTab] = useState<'info' | 'payments'>('info');

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const formatCurrency = (amount: number, currency: string) => {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: currency,
    }).format(amount);
  };

  const completedPayments = subscription.payments.filter(
    (p) => p.status === 'COMPLETADO'
  );
  const totalCollected = completedPayments.reduce(
    (sum, p) => sum + p.amount,
    0
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            {subscription.planName}
          </h2>
          <p className="text-gray-600 text-sm mt-1">{subscription.client.name}</p>
        </div>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-gray-600 text-2xl"
        >
          ×
        </button>
      </div>

      {/* Estado */}
      <div className="bg-gray-50 rounded-lg p-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs font-medium text-gray-500 mb-1">Estado</p>
            <span
              className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                subscription.status === 'ACTIVA'
                  ? 'bg-green-100 text-green-800'
                  : 'bg-red-100 text-red-800'
              }`}
            >
              {subscription.status}
            </span>
          </div>
          <div>
            <p className="text-xs font-medium text-gray-500 mb-1">Precio Mensual</p>
            <p className="text-lg font-bold text-gray-900">
              {formatCurrency(subscription.price, subscription.currency)}
            </p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <div className="flex gap-4">
          <button
            onClick={() => setActiveTab('info')}
            className={`px-4 py-2 border-b-2 font-medium transition ${
              activeTab === 'info'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            Información
          </button>
          <button
            onClick={() => setActiveTab('payments')}
            className={`px-4 py-2 border-b-2 font-medium transition ${
              activeTab === 'payments'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            Pagos ({subscription.payments.length})
          </button>
        </div>
      </div>

      {/* Contenido */}
      {activeTab === 'info' ? (
        <div className="grid grid-cols-2 gap-6">
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-4">
              Información de la Suscripción
            </h3>
            <dl className="space-y-3">
              <div>
                <dt className="text-xs font-medium text-gray-500">Plan</dt>
                <dd className="text-gray-900 mt-1">{subscription.planName}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-gray-500">Ciclo</dt>
                <dd className="text-gray-900 mt-1">{subscription.billingCycle}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-gray-500">Precio</dt>
                <dd className="text-gray-900 mt-1 font-semibold">
                  {formatCurrency(subscription.price, subscription.currency)}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-gray-500">Auto-renovación</dt>
                <dd className="text-gray-900 mt-1">
                  {subscription.autoRenewal ? '✓ Habilitada' : '✗ Deshabilitada'}
                </dd>
              </div>
            </dl>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-4">
              Fechas Importantes
            </h3>
            <dl className="space-y-3">
              <div>
                <dt className="text-xs font-medium text-gray-500">Inicio</dt>
                <dd className="text-gray-900 mt-1">
                  {formatDate(subscription.startDate)}
                </dd>
              </div>
              {subscription.endDate && (
                <div>
                  <dt className="text-xs font-medium text-gray-500">Fin</dt>
                  <dd className="text-gray-900 mt-1">
                    {formatDate(subscription.endDate)}
                  </dd>
                </div>
              )}
              <div>
                <dt className="text-xs font-medium text-gray-500">Próxima Renovación</dt>
                <dd className="text-gray-900 mt-1">
                  {formatDate(subscription.renewalDate)}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-gray-500">Email del Cliente</dt>
                <dd className="text-gray-900 mt-1">{subscription.client.email}</dd>
              </div>
            </dl>
          </div>

          <div className="col-span-2">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">
              Resumen de Pagos
            </h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-blue-50 rounded-lg p-4">
                <p className="text-xs text-blue-600 font-medium">Total Pagos</p>
                <p className="text-xl font-bold text-blue-900 mt-1">
                  {subscription.payments.length}
                </p>
              </div>
              <div className="bg-green-50 rounded-lg p-4">
                <p className="text-xs text-green-600 font-medium">Completados</p>
                <p className="text-xl font-bold text-green-900 mt-1">
                  {completedPayments.length}
                </p>
              </div>
              <div className="bg-purple-50 rounded-lg p-4">
                <p className="text-xs text-purple-600 font-medium">Ingresos Totales</p>
                <p className="text-xl font-bold text-purple-900 mt-1">
                  {formatCurrency(totalCollected, subscription.currency)}
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-gray-900">Historial de Pagos</h3>
            <button
              onClick={() => setShowPaymentForm(!showPaymentForm)}
              disabled={isLoading}
              className="px-3 py-1 bg-green-500 text-white text-sm rounded hover:bg-green-600 transition-colors disabled:bg-green-300"
            >
              + Registrar Pago
            </button>
          </div>

          {showPaymentForm && (
            <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
              <PaymentForm
                subscriptionId={subscription.id}
                subscriptionAmount={subscription.price}
                subscriptionCurrency={subscription.currency}
                onSubmit={async (data) => {
                  await onAddPayment(data);
                  setShowPaymentForm(false);
                }}
                onCancel={() => setShowPaymentForm(false)}
                isLoading={isLoading}
              />
            </div>
          )}

          <PaymentHistory
            payments={subscription.payments}
            onMarkAsPaid={onMarkAsPaid}
            isLoading={isLoading}
          />
        </div>
      )}
    </div>
  );
}
