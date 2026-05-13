/**
 * Extensión de tipos de NextAuth
 * Agrega los campos personalizados de usuario al tipo de sesión
 */

import 'next-auth';
import { UserRole } from '@prisma/client';

declare module 'next-auth' {
  interface User {
    id: string;
    role: UserRole;
  }

  interface Session {
    user: {
      id: string;
      name?: string | null;
      email?: string | null;
      image?: string | null;
      role: UserRole;
    };
  }

  interface JWT {
    id: string;
    role: UserRole;
  }
}
