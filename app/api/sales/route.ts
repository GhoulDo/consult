/**
 * API: Endpoint de Suscripciones
 * GET: Obtener todas las suscripciones (filtrable)
 * POST: Crear nueva suscripción (requiere JEFE/ADMIN)
 */

import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth/auth.config';
import { SalesService } from '@/lib/api/sales';

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
    }

    // Obtener parámetros de búsqueda/filtros
    const searchParams = request.nextUrl.searchParams;
    const search = searchParams.get('search') || '';
    const status = searchParams.get('status') || '';
    const billingCycle = searchParams.get('billingCycle') || '';
    const clientId = searchParams.get('clientId') || '';

    const subscriptions = await SalesService.getSubscriptions({
      search: search || undefined,
      status: status || undefined,
      billingCycle: billingCycle || undefined,
      clientId: clientId || undefined,
    });

    return NextResponse.json({
      success: true,
      data: subscriptions,
    });
  } catch (error) {
    console.error('Error en GET /api/sales:', error);
    return NextResponse.json(
      { error: 'Error al obtener suscripciones' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
    }

    // Verificar permisos (solo JEFE/ADMIN)
    if (session.user?.role !== 'JEFE' && session.user?.role !== 'ADMIN') {
      return NextResponse.json(
        { error: 'No tienes permiso para crear suscripciones' },
        { status: 403 }
      );
    }

    const body = await request.json();

    // Validar datos requeridos
    if (!body.clientId || !body.planName || !body.price || !body.billingCycle) {
      return NextResponse.json(
        {
          error: 'ClienteID, nombre del plan, precio y ciclo de facturación son requeridos',
        },
        { status: 400 }
      );
    }

    const subscription = await SalesService.createSubscription({
      clientId: body.clientId,
      planName: body.planName,
      price: parseFloat(body.price),
      currency: body.currency || 'USD',
      billingCycle: body.billingCycle,
      startDate: body.startDate ? new Date(body.startDate) : undefined,
      endDate: body.endDate ? new Date(body.endDate) : undefined,
      autoRenewal: body.autoRenewal !== false,
    });

    return NextResponse.json(
      {
        success: true,
        message: 'Suscripción creada exitosamente',
        data: subscription,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error en POST /api/sales:', error);
    const errorMessage =
      error instanceof Error ? error.message : 'Error desconocido';
    return NextResponse.json(
      { error: errorMessage },
      { status: 400 }
    );
  }
}
