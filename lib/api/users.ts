/**
 * Servicio de usuarios - Funciones auxiliares para operaciones CRUD
 */

import { prisma } from '@/lib/db/prisma';
import bcrypt from 'bcryptjs';
import { UserRole } from '@prisma/client';

export interface CreateUserInput {
  email: string;
  password: string;
  name: string;
  role?: UserRole;
  phone?: string;
  department?: string;
}

export interface UpdateUserInput {
  name?: string;
  phone?: string;
  department?: string;
  role?: UserRole;
  isActive?: boolean;
}

export class UserService {
  /**
   * Crear un nuevo usuario con contraseña hasheada
   */
  static async createUser(input: CreateUserInput) {
    // Validaciones
    if (!input.email || !input.password || !input.name) {
      throw new Error('Email, password y name son requeridos');
    }

    if (input.password.length < 6) {
      throw new Error('La contraseña debe tener al menos 6 caracteres');
    }

    // Verificar que el email no exista
    const existingUser = await prisma.user.findUnique({
      where: { email: input.email },
    });

    if (existingUser) {
      throw new Error('El email ya está registrado');
    }

    // Hashear la contraseña
    const hashedPassword = await bcrypt.hash(input.password, 10);

    // Crear usuario
    return await prisma.user.create({
      data: {
        email: input.email,
        password: hashedPassword,
        name: input.name,
        role: input.role || 'ASISTENTE',
        phone: input.phone,
        department: input.department,
        isActive: true,
      },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        phone: true,
        department: true,
        isActive: true,
        createdAt: true,
      },
    });
  }

  /**
   * Obtener todos los usuarios
   */
  static async getUsers(filters?: {
    role?: UserRole;
    isActive?: boolean;
    search?: string;
  }) {
    const where: any = {};

    if (filters?.role) {
      where.role = filters.role;
    }

    if (filters?.isActive !== undefined) {
      where.isActive = filters.isActive;
    }

    if (filters?.search) {
      where.OR = [
        { email: { contains: filters.search, mode: 'insensitive' } },
        { name: { contains: filters.search, mode: 'insensitive' } },
      ];
    }

    return await prisma.user.findMany({
      where,
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        phone: true,
        department: true,
        isActive: true,
        lastLogin: true,
        createdAt: true,
        updatedAt: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  /**
   * Obtener un usuario por ID
   */
  static async getUserById(id: string) {
    const user = await prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        phone: true,
        department: true,
        isActive: true,
        lastLogin: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!user) {
      throw new Error('Usuario no encontrado');
    }

    return user;
  }

  /**
   * Actualizar un usuario
   */
  static async updateUser(id: string, input: UpdateUserInput) {
    const user = await prisma.user.findUnique({ where: { id } });

    if (!user) {
      throw new Error('Usuario no encontrado');
    }

    return await prisma.user.update({
      where: { id },
      data: {
        name: input.name,
        phone: input.phone,
        department: input.department,
        role: input.role,
        isActive: input.isActive,
      },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        phone: true,
        department: true,
        isActive: true,
        createdAt: true,
      },
    });
  }

  /**
   * Eliminar un usuario
   */
  static async deleteUser(id: string) {
    const user = await prisma.user.findUnique({ where: { id } });

    if (!user) {
      throw new Error('Usuario no encontrado');
    }

    // No permitir eliminar si es el único admin
    if (user.role === 'ADMIN') {
      const adminCount = await prisma.user.count({
        where: { role: 'ADMIN' },
      });

      if (adminCount === 1) {
        throw new Error('No se puede eliminar el último administrador');
      }
    }

    await prisma.user.delete({ where: { id } });

    return { success: true, message: 'Usuario eliminado correctamente' };
  }

  /**
   * Cambiar contraseña
   */
  static async changePassword(id: string, newPassword: string) {
    if (newPassword.length < 6) {
      throw new Error('La contraseña debe tener al menos 6 caracteres');
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    return await prisma.user.update({
      where: { id },
      data: { password: hashedPassword },
      select: {
        id: true,
        email: true,
        name: true,
      },
    });
  }

  /**
   * Activar/Desactivar usuario
   */
  static async toggleUserStatus(id: string, isActive: boolean) {
    const user = await prisma.user.findUnique({ where: { id } });

    if (!user) {
      throw new Error('Usuario no encontrado');
    }

    return await prisma.user.update({
      where: { id },
      data: { isActive },
      select: {
        id: true,
        email: true,
        name: true,
        isActive: true,
      },
    });
  }
}
