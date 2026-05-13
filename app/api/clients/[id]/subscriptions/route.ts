/**
 * API Route: GET /api/clients/[id]/subscriptions - Obtener historial de suscripciones
 * API Route: POST /api/clients/[id]/subscriptions - Crear nueva suscripción
 */

import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth/auth.config';
import { ClientService } from '@/lib/api/clients';

/**
 * GET /api/clients/[id]/subscriptions
 * Obtener historial de suscripciones del cliente
 */
export async function GET(
  _request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json(
        { error: 'No autenticado' },
        { status: 401 }
      );
    }

    const subscriptions = await ClientService.getSubscriptionHistory(params.id);

    return NextResponse.json({
      success: true,
      data: subscriptions,
      count: subscriptions.length,
    });
  } catch (error: any) {
    console.error('Error fetching subscriptions:', error);

    if (error.message?.includes('no encontrado')) {
      return NextResponse.json(
        { error: 'Cliente no encontrado' },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { error: 'Error al obtener suscripciones' },
      { status: 500 }
    );
  }
}

/**
 * POST /api/clients/[id]/subscriptions
 * Crear nueva suscripción
 * Solo JEFE y ADMIN
 */
export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json(
        { error: 'No autenticado' },
        { status: 401 }
      );
    }

    // Validar permisos
    if (session.user.role !== 'JEFE' && session.user.role !== 'ADMIN') {
      return NextResponse.json(
        { error: 'No tienes permiso para crear suscripciones' },
        { status: 403 }
      );
    }

    const body = await request.json();

    // Validar datos
    if (!body.startDate || !body.endDate || !body.planName || !body.price) {
      return NextResponse.json(
        { error: 'Fecha inicio, fecha fin, plan y precio son requeridos' },
        { status: 400 }
      );
    }

    // Crear suscripción
    const subscription = await ClientService.createSubscription(params.id, {
      startDate: new Date(body.startDate),
      endDate: new Date(body.endDate),
      planName: body.planName,
      price: parseFloat(body.price),
      billingCycle: body.billingCycle || 'MENSUAL',
    });

    return NextResponse.json(
      {
        success: true,
        message: 'Suscripción creada exitosamente',
        data: subscription,
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Error creating subscription:', error);

    if (error.message?.includes('no encontrado')) {
      return NextResponse.json(
        { error: 'Cliente no encontrado' },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { error: 'Error al crear suscripción' },
      { status: 500 }
    );
  }
}
