/**
 * Componente: Formulario de Suscripción
 */

'use client';

import { useState } from 'react';

interface Subscription {
  id: string;
  clientId: string;
  planName: string;
  price: number;
  currency?: string;
  billingCycle: string;
  autoRenewal: boolean;
  startDate?: Date;
  endDate?: Date;
  renewalDate?: Date;
  status?: string;
  client?: {
    id: string;
    name: string;
    email: string;
    company: string;
  };
  payments?: Array<any>;
}

interface Client {
  id: string;
  name: string;
}

interface SubscriptionFormProps {
  subscription?: Subscription;
  clients: Client[];
  onSubmit: (data: any) => Promise<void>;
  onCancel: () => void;
  isLoading?: boolean;
}

export function SubscriptionForm({
  subscription,
  clients,
  onSubmit,
  onCancel,
  isLoading = false,
}: SubscriptionFormProps) {
  const [formData, setFormData] = useState({
    clientId: subscription?.clientId || '',
    planName: subscription?.planName || 'BÁSICO',
    price: subscription?.price || '',
    billingCycle: subscription?.billingCycle || 'MENSUAL',
    autoRenewal: subscription?.autoRenewal !== false,
  });
  const [error, setError] = useState('');

  const plans = [
    { id: 'BÁSICO', name: 'Plan Básico', basePrice: 99 },
    { id: 'PROFESIONAL', name: 'Plan Profesional', basePrice: 299 },
    { id: 'EMPRESARIAL', name: 'Plan Empresarial', basePrice: 999 },
  ];

  const handlePlanChange = (planName: string) => {
    setFormData((prev) => {
      const selectedPlan = plans.find((p) => p.id === planName);
      return {
        ...prev,
        planName,
        price: selectedPlan?.basePrice || '',
      };
    });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validaciones
    if (!formData.clientId) {
      setError('Debe seleccionar un cliente');
      return;
    }

    if (!formData.planName) {
      setError('Debe seleccionar un plan');
      return;
    }

    if (!formData.price || parseFloat(formData.price as any) <= 0) {
      setError('El precio debe ser mayor a 0');
      return;
    }

    try {
      await onSubmit(formData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error desconocido');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-red-700 text-sm">
          {error}
        </div>
      )}

      {/* Cliente */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Cliente *
        </label>
        <select
          name="clientId"
          value={formData.clientId}
          onChange={handleChange}
          disabled={!!subscription}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
        >
          <option value="">Seleccionar cliente...</option>
          {clients.map((client) => (
            <option key={client.id} value={client.id}>
              {client.name}
            </option>
          ))}
        </select>
      </div>

      {/* Plan */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Plan *
        </label>
        <select
          name="planName"
          value={formData.planName}
          onChange={(e) => {
            handlePlanChange(e.target.value);
          }}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {plans.map((plan) => (
            <option key={plan.id} value={plan.id}>
              {plan.name}
            </option>
          ))}
        </select>
      </div>

      {/* Precio */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Precio USD *
        </label>
        <input
          type="number"
          name="price"
          value={formData.price}
          onChange={handleChange}
          step="0.01"
          min="0"
          placeholder="99.99"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Ciclo de Facturación */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Ciclo de Facturación *
        </label>
        <select
          name="billingCycle"
          value={formData.billingCycle}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="MENSUAL">Mensual</option>
          <option value="TRIMESTRAL">Trimestral</option>
          <option value="ANUAL">Anual</option>
        </select>
      </div>

      {/* Auto-renovación */}
      <div className="flex items-center">
        <input
          type="checkbox"
          name="autoRenewal"
          checked={formData.autoRenewal}
          onChange={handleChange}
          className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
        />
        <label className="ml-2 block text-sm text-gray-700">
          Renovación automática
        </label>
      </div>

      {/* Botones */}
      <div className="flex gap-3 justify-end">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 font-medium transition-colors"
          disabled={isLoading}
        >
          Cancelar
        </button>
        <button
          type="submit"
          disabled={isLoading}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-medium transition-colors disabled:bg-blue-300"
        >
          {isLoading
            ? 'Guardando...'
            : subscription
              ? 'Actualizar'
              : 'Crear Suscripción'}
        </button>
      </div>
    </form>
  );
}
