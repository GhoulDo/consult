import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth/auth.config';
import { prisma } from '@/lib/db/prisma';

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  // Traer estadísticas básicas
  const [totalClientes, totalSuscripciones, totalConsultorías] =
    await Promise.all([
      prisma.client.count(),
      prisma.subscription.count({ where: { status: 'ACTIVA' } }),
      prisma.consultancy.count(),
    ]);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Dashboard Principal
        </h1>
        <p className="text-gray-600 mt-2">
          Bienvenido {session?.user?.name}, aquí está tu resumen ejecutivo
        </p>
      </div>

      {/* Tarjetas de estadísticas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Total de Clientes</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">
                {totalClientes}
              </p>
            </div>
            <span className="text-4xl">🏢</span>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Suscripciones Activas</p>
              <p className="text-3xl font-bold text-green-600 mt-2">
                {totalSuscripciones}
              </p>
            </div>
            <span className="text-4xl">💰</span>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Consultorías</p>
              <p className="text-3xl font-bold text-blue-600 mt-2">
                {totalConsultorías}
              </p>
            </div>
            <span className="text-4xl">🎯</span>
          </div>
        </div>
      </div>

      {/* Sección de bienvenida */}
      <div className="card bg-gradient-to-r from-blue-50 to-blue-100">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          Próximos Pasos
        </h2>
        <ul className="space-y-2 text-gray-700">
          <li>✅ Crear usuarios y asignar roles</li>
          <li>📝 Registrar clientes en el sistema</li>
          <li>💼 Crear planes de suscripción</li>
          <li>🤖 Integrar análisis de IA</li>
          <li>📊 Generar reportes personalizados</li>
        </ul>
      </div>
    </div>
  );
}
