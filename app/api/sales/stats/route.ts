/**
 * API: Estadísticas de Ventas
 * GET: Obtener estadísticas generales de ventas
 */

import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth/auth.config';
import { SalesService } from '@/lib/api/sales';

export async function GET(_request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
    }

    // Verificar permisos (solo JEFE/ADMIN)
    if (
      session.user?.role !== 'JEFE' &&
      session.user?.role !== 'ADMIN' &&
      session.user?.role !== 'ASISTENTE'
    ) {
      return NextResponse.json(
        { error: 'No tienes permiso para ver estadísticas' },
        { status: 403 }
      );
    }

    const stats = await SalesService.getSalesStats();
    const monthlyRevenue = await SalesService.getMonthlyRevenue(12);

    return NextResponse.json({
      success: true,
      data: {
        stats,
        monthlyRevenue,
      },
    });
  } catch (error) {
    console.error('Error en GET /api/sales/stats:', error);
    return NextResponse.json(
      { error: 'Error al obtener estadísticas' },
      { status: 500 }
    );
  }
}
