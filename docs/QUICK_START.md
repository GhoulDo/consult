# 📝 Guía de Desarrollo Rápido

## Estructura de un Módulo Nuevo

Cuando necesites agregar un módulo nuevo (ej: Clientes, Ventas, etc), sigue esta estructura:

```
componentes/
├── modules/
│   └── [nombre-modulo]/
│       ├── list.tsx          # Página de listado
│       ├── create.tsx        # Formulario de creación
│       ├── edit.tsx          # Formulario de edición
│       ├── detail.tsx        # Vista de detalle
│       └── hooks.ts          # Custom hooks
│
app/
├── (authenticated)/
│   └── dashboard/
│       └── [modulo]/
│           ├── page.tsx      # Listado principal
│           ├── [id]/
│           │   └── page.tsx  # Detalle
│           └── nuevo/
│               └── page.tsx  # Crear

app/
└── api/
    └── [modulo]/
        ├── route.ts          # GET, POST
        └── [id]/
            └── route.ts      # GET, PUT, DELETE
```

---

## Template: Crear Nuevo Módulo

### 1. Crear Modelo en Prisma

**Editar: `prisma/schema.prisma`**

```prisma
model MiModelo {
  id          String    @id @default(cuid())
  nombre      String
  descripcion String?
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt

  @@index([nombre])
}
```

Luego ejecuta:
```bash
npm run db:migrate
npm run generate
```

---

### 2. Crear API Routes

**Crear: `app/api/[modulo]/route.ts`**

```typescript
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db/prisma';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth/auth.config';

export async function GET(request: NextRequest) {
  const session = await getServerSession(authOptions);
  
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const items = await prisma.miModelo.findMany();
    return NextResponse.json({ success: true, data: items });
  } catch (error) {
    return NextResponse.json({ error: 'Error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions);
  
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const item = await prisma.miModelo.create({
      data: body,
    });
    return NextResponse.json({ success: true, data: item }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Error' }, { status: 400 });
  }
}
```

**Crear: `app/api/[modulo]/[id]/route.ts`**

```typescript
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db/prisma';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth/auth.config';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const session = await getServerSession(authOptions);
  
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const item = await prisma.miModelo.findUnique({
      where: { id: params.id },
    });
    
    if (!item) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 });
    }
    
    return NextResponse.json({ success: true, data: item });
  } catch (error) {
    return NextResponse.json({ error: 'Error' }, { status: 500 });
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const session = await getServerSession(authOptions);
  
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const item = await prisma.miModelo.update({
      where: { id: params.id },
      data: body,
    });
    return NextResponse.json({ success: true, data: item });
  } catch (error) {
    return NextResponse.json({ error: 'Error' }, { status: 400 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const session = await getServerSession(authOptions);
  
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await prisma.miModelo.delete({
      where: { id: params.id },
    });
    return NextResponse.json({ success: true, message: 'Eliminado' });
  } catch (error) {
    return NextResponse.json({ error: 'Error' }, { status: 400 });
  }
}
```

---

### 3. Crear Componentes

**Crear: `components/modules/[modulo]/list.tsx`**

```typescript
'use client';

import { useEffect, useState } from 'react';
import { Card, Button, Badge } from '@/components/ui';
import Link from 'next/link';

export default function ModuloList() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchItems();
  }, []);

  async function fetchItems() {
    try {
      const res = await fetch('/api/modulo');
      const data = await res.json();
      setItems(data.data || []);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <div>Cargando...</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Mi Módulo</h1>
        <Link href="/dashboard/modulo/nuevo">
          <Button>+ Crear Nuevo</Button>
        </Link>
      </div>

      <div className="grid gap-6">
        {items.map((item: any) => (
          <Card key={item.id}>
            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-semibold text-lg">{item.nombre}</h3>
                <p className="text-gray-600">{item.descripcion}</p>
              </div>
              <Link href={`/dashboard/modulo/${item.id}`}>
                <Button size="sm">Ver</Button>
              </Link>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
```

---

### 4. Crear Página Principal

**Crear: `app/(authenticated)/dashboard/[modulo]/page.tsx`**

```typescript
import ModuloList from '@/components/modules/[modulo]/list';

export default function ModuloPage() {
  return <ModuloList />;
}
```

---

## Checklist de Desarrollo

Para cada nuevo módulo:

- [ ] Agregar modelo a Prisma schema
- [ ] Ejecutar migración
- [ ] Crear API routes (GET, POST, PUT, DELETE)
- [ ] Crear componentes React
- [ ] Crear páginas Next.js
- [ ] Agregar al sidebar (actualizar `components/layout/Sidebar.tsx`)
- [ ] Probar endpoints con Postman/Insomnia
- [ ] Agregar validación (Zod)
- [ ] Agregar tipos TypeScript
- [ ] Escribir tests (opcional)

---

## Hooks Útiles

### useModulo (Personalizado)

```typescript
'use client';

import { useState, useEffect } from 'react';

export function useModulo() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetch = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/modulo');
      const result = await res.json();
      setData(result.data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const create = async (payload: any) => {
    const res = await fetch('/api/modulo', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    return res.json();
  };

  const update = async (id: string, payload: any) => {
    const res = await fetch(`/api/modulo/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    return res.json();
  };

  const remove = async (id: string) => {
    const res = await fetch(`/api/modulo/${id}`, {
      method: 'DELETE',
    });
    return res.json();
  };

  useEffect(() => {
    fetch();
  }, []);

  return { data, loading, error, create, update, remove, refetch: fetch };
}
```

---

## Testing de APIs

### Con cURL

```bash
# GET
curl -H "Authorization: Bearer token" \
  http://localhost:3000/api/modulo

# POST
curl -X POST \
  -H "Content-Type: application/json" \
  -d '{"nombre":"Test"}' \
  http://localhost:3000/api/modulo

# PUT
curl -X PUT \
  -H "Content-Type: application/json" \
  -d '{"nombre":"Actualizado"}' \
  http://localhost:3000/api/modulo/123

# DELETE
curl -X DELETE \
  http://localhost:3000/api/modulo/123
```

---

## Comandos Útiles

```bash
# Desarrollo
npm run dev

# Format código
npx prettier --write .

# Lint
npm run lint

# Actualizar Prisma
npm run generate

# Ver base de datos
npm run db:studio
```

---

**Última actualización**: 13 de mayo de 2026
