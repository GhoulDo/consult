/**
 * Servicio de Ventas y Suscripciones
 * Gestiona suscripciones y pagos con integración Stripe
 */

import { prisma } from '@/lib/db/prisma';

export interface CreateSubscriptionInput {
  clientId: string;
  planName: string; // BÁSICO, PROFESIONAL, EMPRESARIAL
  price: number;
  currency?: string;
  billingCycle: string; // MENSUAL, TRIMESTRAL, ANUAL
  startDate?: Date;
  endDate?: Date;
  autoRenewal?: boolean;
}

export interface CreatePaymentInput {
  subscriptionId: string;
  amount: number;
  currency?: string;
  method: string; // EFECTIVO, TRANSFERENCIA, TARJETA, STRIPE
  description?: string;
  dueDate?: Date;
  reference?: string;
}

export interface UpdatePaymentInput {
  amount?: number;
  status?: string; // PENDIENTE, COMPLETADO, FALLIDO, CANCELADO
  paidDate?: Date;
  reference?: string;
  receiptUrl?: string;
  notes?: string;
}

export class SalesService {
  /**
   * Crear nueva suscripción
   */
  static async createSubscription(input: CreateSubscriptionInput) {
    // Validaciones
    if (!input.clientId || !input.planName || !input.price || !input.billingCycle) {
      throw new Error('ClienteID, nombre del plan, precio y ciclo de facturación son requeridos');
    }

    if (input.price <= 0) {
      throw new Error('El precio debe ser mayor a 0');
    }

    // Verificar que el cliente existe
    const client = await prisma.client.findUnique({
      where: { id: input.clientId },
    });

    if (!client) {
      throw new Error('Cliente no encontrado');
    }

    // Calcular fecha de renovación basada en ciclo de facturación
    const startDate = input.startDate || new Date();
    let renewalDate = new Date(startDate);

    switch (input.billingCycle) {
      case 'MENSUAL':
        renewalDate.setMonth(renewalDate.getMonth() + 1);
        break;
      case 'TRIMESTRAL':
        renewalDate.setMonth(renewalDate.getMonth() + 3);
        break;
      case 'ANUAL':
        renewalDate.setFullYear(renewalDate.getFullYear() + 1);
        break;
    }

    return await prisma.subscription.create({
      data: {
        clientId: input.clientId,
        planName: input.planName,
        price: input.price,
        currency: input.currency || 'USD',
        billingCycle: input.billingCycle,
        startDate,
        endDate: input.endDate,
        renewalDate,
        autoRenewal: input.autoRenewal !== false,
        status: 'ACTIVA',
      },
      include: {
        client: {
          select: {
            id: true,
            name: true,
            email: true,
            company: true,
          },
        },
      },
    });
  }

  /**
   * Obtener todas las suscripciones con filtros
   */
  static async getSubscriptions(filters?: {
    clientId?: string;
    status?: string;
    billingCycle?: string;
    search?: string;
  }) {
    return await prisma.subscription.findMany({
      where: {
        ...(filters?.clientId && { clientId: filters.clientId }),
        ...(filters?.status && { status: filters.status as any }),
        ...(filters?.billingCycle && { billingCycle: filters.billingCycle }),
        ...(filters?.search && {
          OR: [
            { planName: { contains: filters.search, mode: 'insensitive' } },
            { client: { name: { contains: filters.search, mode: 'insensitive' } } },
            { client: { email: { contains: filters.search, mode: 'insensitive' } } },
          ],
        }),
      },
      include: {
        client: {
          select: {
            id: true,
            name: true,
            email: true,
            company: true,
          },
        },
        payments: {
          select: {
            id: true,
            amount: true,
            status: true,
            paidDate: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  /**
   * Obtener suscripción por ID
   */
  static async getSubscriptionById(id: string) {
    const subscription = await prisma.subscription.findUnique({
      where: { id },
      include: {
        client: true,
        payments: {
          orderBy: { createdAt: 'desc' },
        },
      },
    });

    if (!subscription) {
      throw new Error('Suscripción no encontrada');
    }

    return subscription;
  }

  /**
   * Actualizar suscripción
   */
  static async updateSubscription(id: string, data: Partial<CreateSubscriptionInput>) {
    const subscription = await this.getSubscriptionById(id);

    // Validar que la suscripción existe
    if (!subscription) {
      throw new Error('Suscripción no encontrada');
    }

    return await prisma.subscription.update({
      where: { id },
      data: {
        ...(data.planName && { planName: data.planName }),
        ...(data.price && { price: data.price }),
        ...(data.billingCycle && { billingCycle: data.billingCycle }),
        ...(data.endDate && { endDate: data.endDate }),
        ...(data.autoRenewal !== undefined && { autoRenewal: data.autoRenewal }),
      },
      include: {
        client: true,
        payments: true,
      },
    });
  }

  /**
   * Cancelar suscripción
   */
  static async cancelSubscription(id: string) {
    const subscription = await this.getSubscriptionById(id);

    if (subscription.status === 'CANCELADA') {
      throw new Error('Esta suscripción ya está cancelada');
    }

    return await prisma.subscription.update({
      where: { id },
      data: {
        status: 'CANCELADA',
        endDate: new Date(),
        autoRenewal: false,
      },
    });
  }

  /**
   * Crear pago
   */
  static async createPayment(input: CreatePaymentInput) {
    // Validaciones
    if (!input.subscriptionId || !input.amount || !input.method) {
      throw new Error('Suscripción, monto y método de pago son requeridos');
    }

    if (input.amount <= 0) {
      throw new Error('El monto debe ser mayor a 0');
    }

    // Verificar que la suscripción existe
    const subscription = await prisma.subscription.findUnique({
      where: { id: input.subscriptionId },
    });

    if (!subscription) {
      throw new Error('Suscripción no encontrada');
    }

    return await prisma.payment.create({
      data: {
        subscriptionId: input.subscriptionId,
        amount: input.amount,
        currency: input.currency || 'USD',
        method: input.method as any,
        description: input.description || `Pago de ${subscription.planName}`,
        dueDate: input.dueDate,
        reference: input.reference,
        status: 'PENDIENTE',
      },
      include: {
        subscription: {
          include: {
            client: {
              select: {
                id: true,
                name: true,
                email: true,
              },
            },
          },
        },
      },
    });
  }

  /**
   * Obtener pagos de una suscripción
   */
  static async getPayments(subscriptionId: string) {
    return await prisma.payment.findMany({
      where: { subscriptionId },
      orderBy: { createdAt: 'desc' },
      include: {
        subscription: {
          include: {
            client: {
              select: {
                id: true,
                name: true,
                email: true,
              },
            },
          },
        },
      },
    });
  }

  /**
   * Obtener pago por ID
   */
  static async getPaymentById(id: string) {
    const payment = await prisma.payment.findUnique({
      where: { id },
      include: {
        subscription: {
          include: {
            client: true,
          },
        },
      },
    });

    if (!payment) {
      throw new Error('Pago no encontrado');
    }

    return payment;
  }

  /**
   * Actualizar estado de pago
   */
  static async updatePayment(id: string, data: UpdatePaymentInput) {
    const payment = await this.getPaymentById(id);

    if (!payment) {
      throw new Error('Pago no encontrado');
    }

    return await prisma.payment.update({
      where: { id },
      data: {
        ...(data.amount && { amount: data.amount }),
        ...(data.status && { status: data.status as any }),
        ...(data.paidDate && { paidDate: data.paidDate }),
        ...(data.reference && { reference: data.reference }),
        ...(data.receiptUrl && { receiptUrl: data.receiptUrl }),
        ...(data.notes && { notes: data.notes }),
      },
      include: {
        subscription: {
          include: {
            client: true,
          },
        },
      },
    });
  }

  /**
   * Marcar pago como completado
   */
  static async completePayment(id: string, reference?: string) {
    return await this.updatePayment(id, {
      status: 'COMPLETADO',
      paidDate: new Date(),
      reference: reference,
    });
  }

  /**
   * Obtener estadísticas de ventas
   */
  static async getSalesStats() {
    const subscriptions = await prisma.subscription.findMany({
      include: {
        payments: true,
      },
    });

    const totalRevenue = subscriptions.reduce((sum, sub) => {
      const completedPayments = sub.payments
        .filter((p) => p.status === 'COMPLETADO')
        .reduce((s, p) => s + p.amount, 0);
      return sum + completedPayments;
    }, 0);

    const activeSubscriptions = subscriptions.filter(
      (s) => s.status === 'ACTIVA'
    ).length;

    const cancelledSubscriptions = subscriptions.filter(
      (s) => s.status === 'CANCELADA'
    ).length;

    const pendingPayments = await prisma.payment.count({
      where: { status: 'PENDIENTE' },
    });

    return {
      totalSubscriptions: subscriptions.length,
      activeSubscriptions,
      cancelledSubscriptions,
      totalRevenue,
      pendingPayments,
      averageContractValue:
        activeSubscriptions > 0 ? totalRevenue / activeSubscriptions : 0,
    };
  }

  /**
   * Obtener ingresos por mes
   */
  static async getMonthlyRevenue(months: number = 12) {
    const today = new Date();
    const startDate = new Date();
    startDate.setMonth(startDate.getMonth() - months);

    const payments = await prisma.payment.findMany({
      where: {
        status: 'COMPLETADO',
        paidDate: {
          gte: startDate,
          lte: today,
        },
      },
      select: {
        amount: true,
        paidDate: true,
      },
    });

    // Agrupar por mes
    const monthlyData: Record<string, number> = {};

    payments.forEach((payment) => {
      if (payment.paidDate) {
        const month = payment.paidDate.toISOString().slice(0, 7); // YYYY-MM
        monthlyData[month] = (monthlyData[month] || 0) + payment.amount;
      }
    });

    return monthlyData;
  }
}
