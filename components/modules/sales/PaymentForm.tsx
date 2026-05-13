/**
 * Componente: Formulario de Pago
 */

'use client';

import { useState } from 'react';

interface PaymentFormProps {
  subscriptionId: string;
  subscriptionAmount: number;
  subscriptionCurrency: string;
  onSubmit: (data: any) => Promise<void>;
  onCancel: () => void;
  isLoading?: boolean;
}

export function PaymentForm({
  subscriptionId,
  subscriptionAmount,
  subscriptionCurrency,
  onSubmit,
  onCancel,
  isLoading = false,
}: PaymentFormProps) {
  const [formData, setFormData] = useState({
    amount: subscriptionAmount,
    method: 'TRANSFERENCIA',
    description: '',
    dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
      .toISOString()
      .split('T')[0],
    reference: '',
  });
  const [error, setError] = useState('');

  const paymentMethods = [
    { id: 'EFECTIVO', name: 'Efectivo' },
    { id: 'TRANSFERENCIA', name: 'Transferencia Bancaria' },
    { id: 'TARJETA', name: 'Tarjeta de Crédito' },
    { id: 'STRIPE', name: 'Pasarela Online (Stripe)' },
  ];

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validaciones
    if (!formData.amount || parseFloat(formData.amount as any) <= 0) {
      setError('El monto debe ser mayor a 0');
      return;
    }

    if (!formData.method) {
      setError('Debe seleccionar un método de pago');
      return;
    }

    try {
      await onSubmit({
        ...formData,
        subscriptionId,
        amount: parseFloat(formData.amount as any),
      });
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

      {/* Monto */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Monto ({subscriptionCurrency}) *
        </label>
        <input
          type="number"
          name="amount"
          value={formData.amount}
          onChange={handleChange}
          step="0.01"
          min="0"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <p className="text-xs text-gray-500 mt-1">
          Monto sugerido: {subscriptionAmount} {subscriptionCurrency}
        </p>
      </div>

      {/* Método de Pago */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Método de Pago *
        </label>
        <select
          name="method"
          value={formData.method}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {paymentMethods.map((method) => (
            <option key={method.id} value={method.id}>
              {method.name}
            </option>
          ))}
        </select>
      </div>

      {/* Referencia */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Referencia (No. de transferencia, cheque, etc.)
        </label>
        <input
          type="text"
          name="reference"
          value={formData.reference}
          onChange={handleChange}
          placeholder="Ej: TRF-2026-05-123456"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Fecha de Vencimiento */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Fecha de Vencimiento
        </label>
        <input
          type="date"
          name="dueDate"
          value={formData.dueDate}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Descripción */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Descripción o Notas
        </label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows={3}
          placeholder="Detalles adicionales del pago..."
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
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
          className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 font-medium transition-colors disabled:bg-green-300"
        >
          {isLoading ? 'Registrando...' : 'Registrar Pago'}
        </button>
      </div>
    </form>
  );
}
