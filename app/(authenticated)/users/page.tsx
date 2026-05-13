/**
 * Página: Gestión de Usuarios
 * Módulo 1 - Usuarios y Roles
 */

'use client';

import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { UsersTable } from '@/components/modules/users/UsersTable';
import { UserForm } from '@/components/modules/users/UserForm';
import { Modal } from '@/components/common/Modal';
import { User, UserRole } from '@prisma/client';

type UserType = Omit<User, 'password'> & {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  phone?: string;
  department?: string;
  isActive: boolean;
  createdAt: Date;
};

export default function UsersPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [users, setUsers] = useState<UserType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState<UserType | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState<UserRole | 'ALL'>('ALL');

  // Validador de usuario con permisos
  const hasPermission = session?.user?.role === 'JEFE' || session?.user?.role === 'ADMIN';
  const isAdmin = session?.user?.role === 'ADMIN';

  // Verificar autenticación
  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    }
  }, [status, router]);

  // Verificar permisos
  useEffect(() => {
    if (session && !hasPermission) {
      router.push('/dashboard');
    }
  }, [session, hasPermission, router]);

  // Cargar usuarios
  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError(null);

      const params = new URLSearchParams();
      if (searchTerm) params.append('search', searchTerm);
      if (roleFilter !== 'ALL') params.append('role', roleFilter);

      const response = await fetch(`/api/users?${params.toString()}`);

      if (!response.ok) {
        throw new Error('Error al cargar usuarios');
      }

      const data = await response.json();
      setUsers(data.data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Error desconocido'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Solo cargar si el usuario tiene permisos
    if (!hasPermission) return;

    const debounceTimer = setTimeout(() => {
      fetchUsers();
    }, 300);

    return () => clearTimeout(debounceTimer);
    // fetchUsers está definida fuera de este effect para evitar loops
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchTerm, roleFilter, hasPermission]);

  const handleCreateClick = () => {
    setSelectedUser(null);
    setShowModal(true);
  };

  const handleEditClick = (user: UserType) => {
    // Solo admin puede editar
    if (!isAdmin) {
      setError('Solo los administradores pueden editar usuarios');
      return;
    }
    setSelectedUser(user);
    setShowModal(true);
  };

  const handleDeleteClick = async (userId: string) => {
    try {
      const response = await fetch(`/api/users/${userId}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Error al eliminar usuario');
      }

      // Recargar usuarios
      await fetchUsers();
      setError(null);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Error al eliminar usuario'
      );
    }
  };

  const handleFormSubmit = async (data: any) => {
    try {
      if (selectedUser) {
        // Actualizar usuario
        const response = await fetch(`/api/users/${selectedUser.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || 'Error al actualizar usuario');
        }
      } else {
        // Crear nuevo usuario
        const response = await fetch('/api/users', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || 'Error al crear usuario');
        }
      }

      // Recargar usuarios
      await fetchUsers();
      setShowModal(false);
      setSelectedUser(null);
      setError(null);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Error desconocido'
      );
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedUser(null);
  };

  if (status === 'loading') {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-gray-500">Cargando...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Gestión de Usuarios
          </h1>
          <p className="text-gray-600 mt-1">
            Administra usuarios y sus roles en el sistema
          </p>
        </div>
        {isAdmin && (
          <button
            onClick={handleCreateClick}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-medium transition-colors"
          >
            + Crear Usuario
          </button>
        )}
      </div>

      {/* Error Alert */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">
          {error}
          <button
            onClick={() => setError(null)}
            className="ml-2 underline hover:no-underline"
          >
            Cerrar
          </button>
        </div>
      )}

      {/* Filtros */}
      <div className="bg-white rounded-lg shadow p-4 space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Buscar
            </label>
            <input
              type="text"
              placeholder="Por nombre o email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Rol
            </label>
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value as UserRole | 'ALL')}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="ALL">Todos los roles</option>
              <option value="JEFE">Jefe</option>
              <option value="SECRETARIA">Secretaria</option>
              <option value="ASISTENTE">Asistente</option>
              <option value="DOMICILIARIO">Domiciliario</option>
              <option value="ADMIN">Administrador</option>
            </select>
          </div>
        </div>
      </div>

      {/* Tabla de Usuarios */}
      <div className="bg-white rounded-lg shadow p-6">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="text-gray-500">Cargando usuarios...</div>
          </div>
        ) : (
          <>
            <div className="mb-4 text-sm text-gray-600">
              Total de usuarios: <strong>{users.length}</strong>
            </div>
            <UsersTable
              users={users}
              onEdit={handleEditClick}
              onDelete={handleDeleteClick}
              isLoading={loading}
            />
          </>
        )}
      </div>

      {/* Modal de Formulario */}
      <Modal
        isOpen={showModal}
        title={selectedUser ? 'Editar Usuario' : 'Crear Nuevo Usuario'}
        onClose={handleCloseModal}
        size="md"
      >
        <UserForm
          user={selectedUser || undefined}
          onSubmit={handleFormSubmit}
          onCancel={handleCloseModal}
          isLoading={loading}
        />
      </Modal>
    </div>
  );
}
