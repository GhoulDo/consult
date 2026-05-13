/**
 * API Route: GET /api/clients/[id] - Obtener cliente específico
 * API Route: PUT /api/clients/[id] - Actualizar cliente
 * API Route: DELETE /api/clients/[id] - Eliminar cliente
 */

import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth/auth.config';
import { ClientService } from '@/lib/api/clients';

/**
 * GET /api/clients/[id]
 * Obtener cliente específico con historial de suscripciones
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

    // Obtener cliente
    const client = await ClientService.getClientById(params.id);

    return NextResponse.json({
      success: true,
      data: client,
    });
  } catch (error: any) {
    console.error('Error fetching client:', error);

    if (error.message?.includes('no encontrado')) {
      return NextResponse.json(
        { error: 'Cliente no encontrado' },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { error: 'Error al obtener cliente' },
      { status: 500 }
    );
  }
}

/**
 * PUT /api/clients/[id]
 * Actualizar cliente
 * Solo JEFE y ADMIN
 */
export async function PUT(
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
        { error: 'No tienes permiso para actualizar clientes' },
        { status: 403 }
      );
    }

    const body = await request.json();

    // Actualizar cliente
    const client = await ClientService.updateClient(params.id, body);

    return NextResponse.json({
      success: true,
      message: 'Cliente actualizado exitosamente',
      data: client,
    });
  } catch (error: any) {
    console.error('Error updating client:', error);

    if (error.message?.includes('no encontrado')) {
      return NextResponse.json(
        { error: 'Cliente no encontrado' },
        { status: 404 }
      );
    }

    if (error.message?.includes('ya está registrado')) {
      return NextResponse.json(
        { error: error.message },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: 'Error al actualizar cliente' },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/clients/[id]
 * Eliminar cliente
 * Solo ADMIN
 */
export async function DELETE(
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

    // Validar permisos
    if (session.user.role !== 'ADMIN') {
      return NextResponse.json(
        { error: 'Solo los administradores pueden eliminar clientes' },
        { status: 403 }
      );
    }

    // Eliminar cliente
    const result = await ClientService.deleteClient(params.id);

    return NextResponse.json({
      success: true,
      message: result.message,
    });
  } catch (error: any) {
    console.error('Error deleting client:', error);

    if (error.message?.includes('no encontrado')) {
      return NextResponse.json(
        { error: 'Cliente no encontrado' },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { error: 'Error al eliminar cliente' },
      { status: 500 }
    );
  }
}
