/**
 * Componente: Detalles del Cliente
 * Muestra información completa del cliente y su historial de suscripciones
 */

'use client';

import { useState } from 'react';

interface ClientDetailsProps {
  client: {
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
  };
  onClose: () => void;
  onCreateSubscription: (clientId: string) => void;
}

export function ClientDetails({
  client,
  onClose,
  onCreateSubscription,
}: ClientDetailsProps) {
  const [activeTab, setActiveTab] = useState<'info' | 'subscriptions'>('info');

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const getStatusColor = (status: string): string => {
    const colors: Record<string, string> = {
      ACTIVA: 'text-green-600',
      PAUSADA: 'text-yellow-600',
      CANCELADA: 'text-red-600',
      VENCIDA: 'text-gray-600',
    };
    return colors[status] || 'text-gray-600';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">{client.name}</h2>
          <p className="text-gray-600 text-sm mt-1">{client.company}</p>
        </div>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-gray-600 text-2xl"
        >
          ×
        </button>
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
            onClick={() => setActiveTab('subscriptions')}
            className={`px-4 py-2 border-b-2 font-medium transition ${
              activeTab === 'subscriptions'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            Suscripciones ({client.subscriptions.length})
          </button>
        </div>
      </div>

      {/* Contenido */}
      {activeTab === 'info' ? (
        <div className="grid grid-cols-2 gap-6">
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-4">
              Información de Contacto
            </h3>
            <dl className="space-y-3">
              <div>
                <dt className="text-xs font-medium text-gray-500">Email</dt>
                <dd className="text-gray-900 mt-1">{client.email}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-gray-500">Teléfono</dt>
                <dd className="text-gray-900 mt-1">{client.phone || '-'}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-gray-500">
                  Persona de Contacto
                </dt>
                <dd className="text-gray-900 mt-1">
                  {client.contactPerson || '-'}
                </dd>
              </div>
            </dl>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-4">
              Información de Empresa
            </h3>
            <dl className="space-y-3">
              <div>
                <dt className="text-xs font-medium text-gray-500">Empresa</dt>
                <dd className="text-gray-900 mt-1">{client.company}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-gray-500">NIT/RUC</dt>
                <dd className="text-gray-900 mt-1">{client.taxId || '-'}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-gray-500">Industria</dt>
                <dd className="text-gray-900 mt-1">{client.industry || '-'}</dd>
              </div>
            </dl>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-4">
              Ubicación
            </h3>
            <dl className="space-y-3">
              <div>
                <dt className="text-xs font-medium text-gray-500">Dirección</dt>
                <dd className="text-gray-900 mt-1">{client.address || '-'}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-gray-500">Ciudad</dt>
                <dd className="text-gray-900 mt-1">{client.city || '-'}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-gray-500">País</dt>
                <dd className="text-gray-900 mt-1">{client.country || '-'}</dd>
              </div>
            </dl>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-4">
              Estado
            </h3>
            <dl className="space-y-3">
              <div>
                <dt className="text-xs font-medium text-gray-500">
                  Cliente Activo
                </dt>
                <dd className="mt-1">
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                      client.isActive
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                    }`}
                  >
                    {client.isActive ? 'Activo' : 'Inactivo'}
                  </span>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-gray-500">
                  Creado el
                </dt>
                <dd className="text-gray-900 mt-1">
                  {formatDate(client.createdAt)}
                </dd>
              </div>
            </dl>
          </div>

          {client.notes && (
            <div className="col-span-2">
              <h3 className="text-sm font-semibold text-gray-700 mb-2">Notas</h3>
              <p className="text-gray-600 text-sm whitespace-pre-wrap">
                {client.notes}
              </p>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-gray-900">
              Historial de Suscripciones
            </h3>
            <button
              onClick={() => onCreateSubscription(client.id)}
              className="px-3 py-1 bg-blue-500 text-white text-sm rounded hover:bg-blue-600 transition-colors"
            >
              + Nueva Suscripción
            </button>
          </div>

          {client.subscriptions.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <p>No hay suscripciones registradas</p>
            </div>
          ) : (
            <div className="space-y-3">
              {client.subscriptions.map((subscription) => (
                <div
                  key={subscription.id}
                  className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-medium text-gray-900">
                        {subscription.planName}
                      </p>
                      <p className="text-sm text-gray-600 mt-1">
                        {formatDate(subscription.startDate)} -{' '}
                        {formatDate(subscription.endDate)}
                      </p>
                    </div>
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-semibold bg-opacity-20 ${getStatusColor(
                        subscription.status
                      )}`}
                    >
                      {subscription.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
