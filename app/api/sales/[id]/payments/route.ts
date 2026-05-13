/**
 * API: Endpoint de Pagos de Suscripción
 * GET: Obtener todos los pagos de una suscripción
 * POST: Crear nuevo pago (requiere JEFE/ADMIN)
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

    const payments = await SalesService.getPayments(params.id);

    return NextResponse.json({
      success: true,
      data: payments,
    });
  } catch (error) {
    console.error('Error en GET /api/sales/[id]/payments:', error);
    return NextResponse.json(
      { error: 'Error al obtener pagos' },
      { status: 500 }
    );
  }
}

export async function POST(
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
        { error: 'No tienes permiso para crear pagos' },
        { status: 403 }
      );
    }

    const body = await request.json();

    // Validar datos requeridos
    if (!body.amount || !body.method) {
      return NextResponse.json(
        { error: 'Monto y método de pago son requeridos' },
        { status: 400 }
      );
    }

    const payment = await SalesService.createPayment({
      subscriptionId: params.id,
      amount: parseFloat(body.amount),
      currency: body.currency || 'USD',
      method: body.method,
      description: body.description,
      dueDate: body.dueDate ? new Date(body.dueDate) : undefined,
      reference: body.reference,
    });

    return NextResponse.json(
      {
        success: true,
        message: 'Pago creado exitosamente',
        data: payment,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error en POST /api/sales/[id]/payments:', error);
    const errorMessage =
      error instanceof Error ? error.message : 'Error desconocido';
    return NextResponse.json(
      { error: errorMessage },
      { status: 400 }
    );
  }
}
