/**
 * API Route: GET /api/clients - Obtener lista de clientes
 * API Route: POST /api/clients - Crear nuevo cliente
 */

import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth/auth.config';
import { ClientService } from '@/lib/api/clients';

/**
 * GET /api/clients
 * Obtener lista de clientes con filtros opcionales
 * Accesible a todos los usuarios autenticados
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

    // Obtener parámetros de búsqueda
    const searchParams = request.nextUrl.searchParams;
    const isActive = searchParams.get('isActive');
    const search = searchParams.get('search');
    const industry = searchParams.get('industry');

    // Obtener clientes
    const clients = await ClientService.getClients({
      isActive: isActive ? isActive === 'true' : undefined,
      search: search || undefined,
      industry: industry || undefined,
    });

    return NextResponse.json({
      success: true,
      data: clients,
      count: clients.length,
    });
  } catch (error) {
    console.error('Error fetching clients:', error);
    return NextResponse.json(
      { error: 'Error al obtener clientes' },
      { status: 500 }
    );
  }
}

/**
 * POST /api/clients
 * Crear nuevo cliente
 * Accesible a JEFE y ADMIN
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

    // Validar permisos
    if (session.user.role !== 'JEFE' && session.user.role !== 'ADMIN') {
      return NextResponse.json(
        { error: 'No tienes permiso para crear clientes' },
        { status: 403 }
      );
    }

    // Obtener datos del body
    const body = await request.json();

    // Validar datos requeridos
    if (!body.email || !body.company || !body.name) {
      return NextResponse.json(
        { error: 'Nombre, email y empresa son requeridos' },
        { status: 400 }
      );
    }

    // Crear cliente
    const client = await ClientService.createClient({
      name: body.name,
      email: body.email,
      phone: body.phone,
      company: body.company,
      address: body.address,
      city: body.city,
      country: body.country,
      industry: body.industry,
      taxId: body.taxId,
      contactPerson: body.contactPerson,
      notes: body.notes,
    });

    return NextResponse.json(
      {
        success: true,
        message: 'Cliente creado exitosamente',
        data: client,
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Error creating client:', error);

    // Errores de validación del servicio
    if (error.message?.includes('ya está registrado')) {
      return NextResponse.json(
        { error: error.message },
        { status: 400 }
      );
    }

    if (error.message?.includes('inválido')) {
      return NextResponse.json(
        { error: error.message },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: 'Error al crear cliente' },
      { status: 500 }
    );
  }
}
