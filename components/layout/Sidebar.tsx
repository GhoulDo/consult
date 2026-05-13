'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const menuItems = [
  { href: '/dashboard', label: 'Dashboard', icon: '📊' },
  { href: '/users', label: 'Usuarios', icon: '👥', roles: ['JEFE', 'ADMIN'] },
  { href: '/clients', label: 'Clientes', icon: '🏢' },
  { href: '/sales', label: 'Ventas', icon: '💰' },
  { href: '/consultancy', label: 'Consultorías', icon: '🎯' },
  { href: '/ai', label: 'IA', icon: '🤖' },
  { href: '/reports', label: 'Reportes', icon: '📈' },
  { href: '/communication', label: 'Comunicación', icon: '💬' },
  { href: '/deliveries', label: 'Entregas', icon: '🚚' },
];

export default function Sidebar({ user }: any) {
  const pathname = usePathname();

  // Filtrar menú según permisos del usuario
  const visibleItems = menuItems.filter((item: any) => {
    if (!item.roles) return true; // Si no tiene restricción, mostrar a todos
    return item.roles.includes(user?.role);
  });

  return (
    <aside className="w-64 bg-slate-900 text-white h-full overflow-y-auto">
      <div className="p-6 border-b border-slate-800">
        <h1 className="text-2xl font-bold">SistemaIA</h1>
        <p className="text-slate-400 text-sm mt-2">v0.1.0</p>
      </div>

      <div className="p-4 border-b border-slate-800">
        <p className="text-sm text-slate-400">Conectado como:</p>
        <p className="font-semibold text-white">{user?.name}</p>
        <span className="inline-block mt-2 bg-blue-600 text-white text-xs px-2 py-1 rounded">
          {user?.role}
        </span>
      </div>

      <nav className="p-4">
        <ul className="space-y-2">
          {visibleItems.map((item: any) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`flex items-center px-4 py-3 rounded-lg transition ${
                  pathname.startsWith(item.href) && item.href !== '/dashboard'
                    ? 'bg-blue-600 text-white'
                    : pathname === item.href
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                <span className="text-xl mr-3">{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
