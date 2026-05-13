/**
 * API Route: GET /api/users - Obtener lista de usuarios
 * API Route: POST /api/users - Crear nuevo usuario
 */

import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth/auth.config';
import { UserService } from '@/lib/api/users';
import { UserRole } from '@prisma/client';

/**
 * GET /api/users
 * Obtener lista de usuarios con filtros opcionales
 * Solo accesible por JEFE y ADMIN
 */
export async function GET(request: NextRequest) {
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
    if (session.user.role !== 'JEFE' && session.user.role !== 'ADMIN') {
      return NextResponse.json(
        { error: 'No tienes permiso para acceder a este recurso' },
        { status: 403 }
      );
    }

    // Obtener parámetros de búsqueda
    const searchParams = request.nextUrl.searchParams;
    const role = searchParams.get('role') as UserRole | null;
    const isActive = searchParams.get('isActive');
    const search = searchParams.get('search');

    // Obtener usuarios
    const users = await UserService.getUsers({
      role: role || undefined,
      isActive: isActive ? isActive === 'true' : undefined,
      search: search || undefined,
    });

    return NextResponse.json({
      success: true,
      data: users,
      count: users.length,
    });
  } catch (error) {
    console.error('Error fetching users:', error);
    return NextResponse.json(
      { error: 'Error al obtener usuarios' },
      { status: 500 }
    );
  }
}

/**
 * POST /api/users
 * Crear nuevo usuario
 * Solo accesible por ADMIN
 */
export async function POST(request: NextRequest) {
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
        { error: 'Solo los administradores pueden crear usuarios' },
        { status: 403 }
      );
    }

    // Obtener datos del body
    const body = await request.json();

    // Validar datos requeridos
    if (!body.email || !body.password || !body.name) {
      return NextResponse.json(
        { error: 'Email, password y name son requeridos' },
        { status: 400 }
      );
    }

    // Crear usuario
    const user = await UserService.createUser({
      email: body.email,
      password: body.password,
      name: body.name,
      role: body.role || 'ASISTENTE',
      phone: body.phone,
      department: body.department,
    });

    return NextResponse.json(
      {
        success: true,
        message: 'Usuario creado exitosamente',
        data: user,
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Error creating user:', error);

    // Errores de validación del servicio
    if (error.message?.includes('ya está registrado')) {
      return NextResponse.json(
        { error: error.message },
        { status: 400 }
      );
    }

    if (error.message?.includes('al menos 6 caracteres')) {
      return NextResponse.json(
        { error: error.message },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: 'Error al crear usuario' },
      { status: 500 }
    );
  }
}
