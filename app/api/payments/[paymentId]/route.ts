/**
 * API: Endpoint individual de Pago
 * GET: Obtener pago por ID
 * PUT: Actualizar estado/datos de pago (requiere JEFE/ADMIN)
 * DELETE: No implementado (los pagos no se pueden eliminar)
 */

import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth/auth.config';
import { SalesService } from '@/lib/api/sales';

export async function GET(
  _request: NextRequest,
  { params }: { params: { paymentId: string } }
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
    }

    const payment = await SalesService.getPaymentById(params.paymentId);

    return NextResponse.json({
      success: true,
      data: payment,
    });
  } catch (error) {
    console.error('Error en GET /api/payments/[paymentId]:', error);
    const errorMessage =
      error instanceof Error ? error.message : 'Error desconocido';

    if (errorMessage.includes('no encontrado')) {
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
  { params }: { params: { paymentId: string } }
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
    }

    // Verificar permisos (solo JEFE/ADMIN)
    if (session.user?.role !== 'JEFE' && session.user?.role !== 'ADMIN') {
      return NextResponse.json(
        { error: 'No tienes permiso para actualizar pagos' },
        { status: 403 }
      );
    }

    const body = await request.json();

    const payment = await SalesService.updatePayment(params.paymentId, {
      amount: body.amount ? parseFloat(body.amount) : undefined,
      status: body.status,
      paidDate: body.paidDate ? new Date(body.paidDate) : undefined,
      reference: body.reference,
      receiptUrl: body.receiptUrl,
      notes: body.notes,
    });

    return NextResponse.json({
      success: true,
      message: 'Pago actualizado exitosamente',
      data: payment,
    });
  } catch (error) {
    console.error('Error en PUT /api/payments/[paymentId]:', error);
    const errorMessage =
      error instanceof Error ? error.message : 'Error desconocido';

    if (errorMessage.includes('no encontrado')) {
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
