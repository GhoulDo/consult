/**
 * Servicio de clientes - Funciones auxiliares para operaciones CRUD
 */

import { prisma } from '@/lib/db/prisma';
// import { SuscriptionStatus } from '@prisma/client';

export interface CreateClientInput {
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
}

export interface UpdateClientInput {
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  address?: string;
  city?: string;
  country?: string;
  industry?: string;
  taxId?: string;
  contactPerson?: string;
  notes?: string;
  isActive?: boolean;
}

export class ClientService {
  /**
   * Crear un nuevo cliente
   */
  static async createClient(input: CreateClientInput) {
    // Validaciones
    if (!input.email || !input.company || !input.name) {
      throw new Error('Nombre, email y empresa son requeridos');
    }

    // Validar formato de email
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email)) {
      throw new Error('Email inválido');
    }

    // Verificar que el email no exista
    const existingClient = await prisma.client.findUnique({
      where: { email: input.email },
    });

    if (existingClient) {
      throw new Error('El email ya está registrado');
    }

    // Crear cliente
    return await prisma.client.create({
      data: {
        name: input.name,
        email: input.email,
        phone: input.phone,
        company: input.company,
        address: input.address,
        city: input.city,
        country: input.country,
        industry: input.industry,
        taxId: input.taxId,
        contactPerson: input.contactPerson,
        notes: input.notes,
        isActive: true,
      },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        company: true,
        city: true,
        country: true,
        industry: true,
        isActive: true,
        createdAt: true,
      },
    });
  }

  /**
   * Obtener todos los clientes
   */
  static async getClients(filters?: {
    isActive?: boolean;
    search?: string;
    industry?: string;
  }) {
    const where: any = {};

    if (filters?.isActive !== undefined) {
      where.isActive = filters.isActive;
    }

    if (filters?.industry) {
      where.industry = filters.industry;
    }

    if (filters?.search) {
      where.OR = [
        { email: { contains: filters.search, mode: 'insensitive' } },
        { name: { contains: filters.search, mode: 'insensitive' } },
        { company: { contains: filters.search, mode: 'insensitive' } },
      ];
    }

    return await prisma.client.findMany({
      where,
      include: {
        subscriptions: {
          select: {
            id: true,
            status: true,
            startDate: true,
            endDate: true,
          },
          orderBy: { startDate: 'desc' },
          take: 1,
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  /**
   * Obtener un cliente por ID
   */
  static async getClientById(id: string) {
    const client = await prisma.client.findUnique({
      where: { id },
      include: {
        subscriptions: {
          orderBy: { startDate: 'desc' },
        },
      },
    });

    if (!client) {
      throw new Error('Cliente no encontrado');
    }

    return client;
  }

  /**
   * Actualizar un cliente
   */
  static async updateClient(id: string, input: UpdateClientInput) {
    const client = await prisma.client.findUnique({ where: { id } });

    if (!client) {
      throw new Error('Cliente no encontrado');
    }

    // Si se cambia el email, verificar que no exista
    if (input.email && input.email !== client.email) {
      const existingClient = await prisma.client.findUnique({
        where: { email: input.email },
      });

      if (existingClient) {
        throw new Error('El email ya está registrado');
      }
    }

    return await prisma.client.update({
      where: { id },
      data: {
        name: input.name,
        email: input.email,
        phone: input.phone,
        company: input.company,
        address: input.address,
        city: input.city,
        country: input.country,
        industry: input.industry,
        taxId: input.taxId,
        contactPerson: input.contactPerson,
        notes: input.notes,
        isActive: input.isActive,
      },
      include: {
        subscriptions: {
          select: {
            id: true,
            status: true,
            startDate: true,
            endDate: true,
          },
          orderBy: { startDate: 'desc' },
          take: 1,
        },
      },
    });
  }

  /**
   * Eliminar un cliente
   */
  static async deleteClient(id: string) {
    const client = await prisma.client.findUnique({ where: { id } });

    if (!client) {
      throw new Error('Cliente no encontrado');
    }

    await prisma.client.delete({ where: { id } });

    return { success: true, message: 'Cliente eliminado correctamente' };
  }

  /**
   * Crear suscripción para cliente
   */
  static async createSubscription(
    clientId: string,
    data: {
      startDate: Date;
      endDate: Date;
      planName: string;
      price: number;
      billingCycle?: string;
    }
  ) {
    const client = await prisma.client.findUnique({
      where: { id: clientId },
    });

    if (!client) {
      throw new Error('Cliente no encontrado');
    }

    return await prisma.subscription.create({
      data: {
        clientId,
        startDate: data.startDate,
        endDate: data.endDate,
        planName: data.planName,
        price: data.price,
        billingCycle: data.billingCycle || 'MENSUAL',
        status: 'ACTIVA',
      },
    });
  }

  /**
   * Obtener historial de suscripciones
   */
  static async getSubscriptionHistory(clientId: string) {
    const client = await prisma.client.findUnique({
      where: { id: clientId },
    });

    if (!client) {
      throw new Error('Cliente no encontrado');
    }

    return await prisma.subscription.findMany({
      where: { clientId },
      orderBy: { startDate: 'desc' },
    });
  }

  /**
   * Obtener clientes activos
   */
  static async getActiveClients() {
    return await prisma.client.findMany({
      where: { isActive: true },
      select: {
        id: true,
        name: true,
        email: true,
        company: true,
      },
      orderBy: { name: 'asc' },
    });
  }

  /**
   * Obtener estadísticas de clientes
   */
  static async getClientStats() {
    const total = await prisma.client.count();
    const active = await prisma.client.count({
      where: { isActive: true },
    });
    const withSubscription = await prisma.client.count({
      where: {
        subscriptions: {
          some: {},
        },
      },
    });

    return {
      total,
      active,
      inactive: total - active,
      withSubscription,
    };
  }
}
