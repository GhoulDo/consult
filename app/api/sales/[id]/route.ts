/**
 * API: Endpoint individual de Suscripción
 * GET: Obtener suscripción por ID
 * PUT: Actualizar suscripción (requiere JEFE/ADMIN)
 * DELETE: Cancelar suscripción (requiere ADMIN)
 */

import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth/auth.config';
import { SalesService } from '@/lib/api/sales';

export async function GET(
  _request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
    }

    const subscription = await SalesService.getSubscriptionById(params.id);

    return NextResponse.json({
      success: true,
      data: subscription,
    });
  } catch (error) {
    console.error('Error en GET /api/sales/[id]:', error);
    const errorMessage =
      error instanceof Error ? error.message : 'Error desconocido';

    if (errorMessage.includes('no encontrada')) {
      return NextResponse.json(
        { error: errorMessage },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { error: errorMessage },
      { status: 400 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
    }

    // Verificar permisos (solo JEFE/ADMIN)
    if (session.user?.role !== 'JEFE' && session.user?.role !== 'ADMIN') {
      return NextResponse.json(
        { error: 'No tienes permiso para actualizar suscripciones' },
        { status: 403 }
      );
    }

    const body = await request.json();

    const subscription = await SalesService.updateSubscription(params.id, {
      planName: body.planName,
      price: body.price ? parseFloat(body.price) : undefined,
      billingCycle: body.billingCycle,
      endDate: body.endDate ? new Date(body.endDate) : undefined,
      autoRenewal: body.autoRenewal,
    });

    return NextResponse.json({
      success: true,
      message: 'Suscripción actualizada exitosamente',
      data: subscription,
    });
  } catch (error) {
    console.error('Error en PUT /api/sales/[id]:', error);
    const errorMessage =
      error instanceof Error ? error.message : 'Error desconocido';

    if (errorMessage.includes('no encontrada')) {
      return NextResponse.json(
        { error: errorMessage },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { error: errorMessage },
      { status: 400 }
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
    }

    // Verificar permisos (solo ADMIN)
    if (session.user?.role !== 'ADMIN') {
      return NextResponse.json(
        { error: 'No tienes permiso para cancelar suscripciones' },
        { status: 403 }
      );
    }

    const subscription = await SalesService.cancelSubscription(params.id);

    return NextResponse.json({
      success: true,
      message: 'Suscripción cancelada exitosamente',
      data: subscription,
    });
  } catch (error) {
    console.error('Error en DELETE /api/sales/[id]:', error);
    const errorMessage =
      error instanceof Error ? error.message : 'Error desconocido';

    if (errorMessage.includes('no encontrada')) {
      return NextResponse.json(
        { error: errorMessage },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { error: errorMessage },
      { status: 400 }
    );
  }
}
