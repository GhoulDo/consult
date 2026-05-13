/**
 * API Route: GET /api/users/[id] - Obtener usuario específico
 * API Route: PUT /api/users/[id] - Actualizar usuario
 * API Route: DELETE /api/users/[id] - Eliminar usuario
 */

import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth/auth.config';
import { UserService } from '@/lib/api/users';

/**
 * GET /api/users/[id]
 * Obtener usuario específico
 */
export async function GET(_request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);

    // Validar autenticación
    if (!session) {
      return NextResponse.json(
        { error: 'No autenticado' },
        { status: 401 }
      );
    }

    // Validar permisos (solo JEFE, ADMIN o el usuario mismo)
    const isAdmin = session.user.role === 'ADMIN' || session.user.role === 'JEFE';
    const isOwner = session.user.id === params.id;

    if (!isAdmin && !isOwner) {
      return NextResponse.json(
        { error: 'No tienes permiso para acceder a este usuario' },
        { status: 403 }
      );
    }

    // Obtener usuario
    const user = await UserService.getUserById(params.id);

    return NextResponse.json({
      success: true,
      data: user,
    });
  } catch (error: any) {
    console.error('Error fetching user:', error);

    if (error.message?.includes('no encontrado')) {
      return NextResponse.json(
        { error: 'Usuario no encontrado' },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { error: 'Error al obtener usuario' },
      { status: 500 }
    );
  }
}

/**
 * PUT /api/users/[id]
 * Actualizar usuario
 * Solo ADMIN puede cambiar rol
 */
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);

    // Validar autenticación
    if (!session) {
      return NextResponse.json(
        { error: 'No autenticado' },
        { status: 401 }
      );
    }

    // Validar permisos
    const isAdmin = session.user.role === 'ADMIN';
    const isOwner = session.user.id === params.id;

    if (!isAdmin && !isOwner) {
      return NextResponse.json(
        { error: 'No tienes permiso para actualizar este usuario' },
        { status: 403 }
      );
    }

    // Si no es admin, no puede cambiar el rol
    const body = await request.json();
    if (!isAdmin && body.role) {
      return NextResponse.json(
        { error: 'Solo los administradores pueden cambiar el rol' },
        { status: 403 }
      );
    }

    // Actualizar usuario
    const user = await UserService.updateUser(params.id, body);

    return NextResponse.json({
      success: true,
      message: 'Usuario actualizado exitosamente',
      data: user,
    });
  } catch (error: any) {
    console.error('Error updating user:', error);

    if (error.message?.includes('no encontrado')) {
      return NextResponse.json(
        { error: 'Usuario no encontrado' },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { error: 'Error al actualizar usuario' },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/users/[id]
 * Eliminar usuario
 * Solo ADMIN
 */
export async function DELETE(
  _request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);

    // Validar autenticación
    if (!session) {
      return NextResponse.json(
        { error: 'No autenticado' },
        { status: 401 }
      );
    }

    // Validar permisos (solo ADMIN)
    if (session.user.role !== 'ADMIN') {
      return NextResponse.json(
        { error: 'Solo los administradores pueden eliminar usuarios' },
        { status: 403 }
      );
    }

    // No permitir auto-eliminarse
    if (session.user.id === params.id) {
      return NextResponse.json(
        { error: 'No puedes eliminarte a ti mismo' },
        { status: 400 }
      );
    }

    // Eliminar usuario
    const result = await UserService.deleteUser(params.id);

    return NextResponse.json({
      success: true,
      message: result.message,
    });
  } catch (error: any) {
    console.error('Error deleting user:', error);

    if (error.message?.includes('no encontrado')) {
      return NextResponse.json(
        { error: 'Usuario no encontrado' },
        { status: 404 }
      );
    }

    if (error.message?.includes('último administrador')) {
      return NextResponse.json(
        { error: error.message },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: 'Error al eliminar usuario' },
      { status: 500 }
    );
  }
}


