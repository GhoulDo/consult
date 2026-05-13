# 🗺️ MAPA DEL PROYECTO

## 📊 Estructura Visual Completa

```
sistema-gestion-ia/
│
├── 📄 ARCHIVOS RAÍZ
│   ├── package.json                 ← Dependencias y scripts
│   ├── tsconfig.json                ← Configuración TypeScript
│   ├── next.config.js               ← Configuración Next.js
│   ├── tailwind.config.js           ← Configuración Tailwind
│   ├── .env.example                 ← Variables de ejemplo
│   ├── .env.local                   ← Variables locales (EDITAR)
│   ├── .eslintrc.json               ← Linting
│   ├── .prettierrc.json             ← Formato de código
│   ├── .gitignore                   ← Git
│   ├── docker-compose.yml           ← Docker
│   ├── middleware.ts                ← Middleware Next.js
│   ├── README.md                    ← Documentación principal
│   └── INSTALACION_WINDOWS.md       ← Setup para Windows
│
├── 📁 app/                          ← Rutas y páginas Next.js
│   ├── layout.tsx                   ← Layout principal
│   │
│   ├── (auth)/                      ← Rutas PÚBLICAS (sin auth)
│   │   └── login/
│   │       └── page.tsx             ← Página de login
│   │
│   ├── (authenticated)/             ← Rutas PROTEGIDAS (requieren login)
│   │   ├── layout.tsx               ← Layout con Sidebar + Header
│   │   │
│   │   └── dashboard/               ← Dashboard principal
│   │       ├── page.tsx             ← Dashboard home
│   │       ├── usuarios/            ← Módulo Usuarios
│   │       ├── clientes/            ← Módulo Clientes
│   │       ├── ventas/              ← Módulo Ventas
│   │       ├── ia/                  ← Módulo IA
│   │       ├── reportes/            ← Módulo Reportes
│   │       ├── comunicacion/        ← Módulo Comunicación
│   │       └── entregas/            ← Módulo Entregas
│   │
│   └── api/                         ← API Routes
│       ├── auth/[...nextauth]/      ← Autenticación NextAuth
│       ├── usuarios/                ← API usuarios
│       ├── clientes/                ← API clientes
│       ├── ventas/                  ← API ventas
│       └── [...]                    ← Más APIs
│
├── 🎨 components/                   ← Componentes React
│   ├── layout/
│   │   ├── Sidebar.tsx              ← Menú lateral
│   │   └── Header.tsx               ← Barra superior
│   │
│   ├── modules/                     ← Componentes de módulos
│   │   ├── usuarios/
│   │   ├── clientes/
│   │   ├── ventas/
│   │   └── [...]
│   │
│   └── ui/                          ← Componentes reutilizables
│       └── index.ts                 ← Card, Button, Badge, etc
│
├── 📚 lib/                          ← Funciones y configuración
│   ├── db/
│   │   └── prisma.ts                ← Cliente Prisma
│   │
│   ├── auth/
│   │   └── auth.config.ts           ← Configuración NextAuth
│   │
│   ├── ai/                          ← (Próximo) Servicios IA
│   │   ├── openai.ts
│   │   ├── claude.ts
│   │   └── utils.ts
│   │
│   └── index.ts                     ← Exporta configuración
│
├── 🏷️ types/                        ← Tipos TypeScript
│   └── index.ts                     ← Tipos principales
│
├── 🎨 styles/                       ← Estilos globales
│   └── globals.css                  ← CSS global + TailwindCSS
│
├── 🪝 hooks/                        ← Custom React Hooks
│   └── useAuth.ts                   ← Hook para autenticación
│
├── 📄 public/                       ← Archivos estáticos
│   ├── favicon.ico
│   ├── logo.png
│   └── [...]
│
├── 🗄️ prisma/                       ← ORM y Base de Datos
│   ├── schema.prisma                ← Esquema de BD (IMPORTANTE)
│   └── migrations/                  ← Historial de cambios
│
├── 📚 docs/                         ← Documentación
│   ├── README.md                    ← Índice de docs
│   ├── API.md                       ← Documentación API
│   ├── QUICK_START.md               ← Guía rápida
│   ├── DEPLOYMENT.md                ← Guía deployment
│   ├── MODULOS.md                   ← Especificaciones
│   └── [...]
│
└── .github/                         ← (Futuro) GitHub Actions, etc
    └── workflows/
        └── deploy.yml               ← (Futuro) CI/CD
```

---

## 🔄 Flujo de Datos

### 1. Autenticación
```
User → Login Page → NextAuth → JWT Token → Protected Routes
```

### 2. Cargar Datos
```
Component → fetch('/api/...') → API Route → Prisma → PostgreSQL
```

### 3. Crear/Actualizar
```
Form Component → POST/PUT /api/... → Prisma.create/update() → PostgreSQL
```

### 4. Con IA
```
Document → POST /api/ia/analizar → OpenAI/Claude API → Recomendaciones
```

---

## 🎯 Módulos por Implementar

| # | Módulo | Carpeta | Estado | Prioridad |
|---|--------|---------|--------|-----------|
| 1 | Usuarios | `app/.../usuarios/` | ⏳ Pendiente | 🔴 ALTA |
| 2 | Clientes | `app/.../clientes/` | ⏳ Pendiente | 🔴 ALTA |
| 3 | Ventas | `app/.../ventas/` | ⏳ Pendiente | 🔴 ALTA |
| 4 | IA | `app/.../ia/` | ⏳ Pendiente | 🟡 MEDIA |
| 5 | Reportes | `app/.../reportes/` | ⏳ Pendiente | 🟡 MEDIA |
| 6 | Admin | `app/.../admin/` | ⏳ Pendiente | 🔴 ALTA |
| 7 | Comunicación | `app/.../comunicacion/` | ⏳ Pendiente | 🟢 BAJA |
| 8 | Entregas | `app/.../entregas/` | ⏳ Pendiente | 🟢 BAJA |
| 9 | Web Pública | `app/(public)/` | ⏳ Pendiente | 🟢 BAJA |
| 10 | Seguridad | `lib/security/` | ⏳ Pendiente | 🔴 ALTA |

---

## 📊 Esquema Base de Datos (Simplificado)

```
User (Empleados)
├── id PK
├── email UNIQUE
├── role (JEFE, SECRETARIA, ASISTENTE, DOMICILIARIO)
├── password (bcrypt)
└── tasks[] (relación)

Client (Clientes)
├── id PK
├── email UNIQUE
├── company
├── industry
├── subscriptions[] (relación)
└── documents[] (relación)

Subscription
├── id PK
├── clientId FK
├── planName (BÁSICO, PROFESIONAL, EMPRESARIAL)
├── status (ACTIVA, PAUSADA, CANCELADA)
└── payments[] (relación)

Payment
├── id PK
├── subscriptionId FK
├── amount
├── method (EFECTIVO, TRANSFERENCIA, STRIPE)
├── status (PENDIENTE, COMPLETADO, FALLIDO)
└── dueDate

Document
├── id PK
├── clientId FK
├── fileUrl (AWS S3)
├── aiSummary (JSON)
└── uploadedAt

Task
├── id PK
├── assignedTo FK (User)
├── status (PENDIENTE, EN_PROGRESO, COMPLETADA)
└── dueDate

AuditLog
├── id PK
├── userId FK
├── action (CREATE, READ, UPDATE, DELETE)
├── entity (tabla modificada)
├── timestamp
└── ipAddress
```

---

## 🚀 Tecnologías por Carpeta

| Carpeta | Tecnología | Propósito |
|---------|-----------|----------|
| `app/` | Next.js 14 | Routing y SSR |
| `components/` | React 18 | Componentes UI |
| `lib/db/` | Prisma | ORM |
| `lib/auth/` | NextAuth.js | Autenticación |
| `lib/ai/` | OpenAI / Claude | Análisis IA |
| `styles/` | TailwindCSS | Estilos |
| `types/` | TypeScript | Tipado seguro |

---

## 📝 Workflow de Desarrollo

### Para crear un nuevo módulo:

1. **Actualiza schema.prisma** → Define modelo
2. **npm run db:migrate** → Crea migraciones
3. **Crea API routes** → `app/api/[modulo]/`
4. **Crea componentes** → `components/modules/[modulo]/`
5. **Crea páginas** → `app/(authenticated)/dashboard/[modulo]/`
6. **Prueba en Postman** → Verifica APIs
7. **Actualiza Sidebar** → Agrega navegación
8. **Escribe documentación** → Actualiza docs/

---

## 🔗 Referencias Rápidas

| Necesito... | Dónde está | Abre |
|------------|-----------|------|
| Hacer login | Login page | `app/(auth)/login/page.tsx` |
| Ver componentes UI | Componentes | `components/ui/index.ts` |
| Autenticación | Config NextAuth | `lib/auth/auth.config.ts` |
| Base de datos | Schema | `prisma/schema.prisma` |
| API de usuarios | Routes | `app/api/usuarios/` |
| Estilos globales | CSS | `styles/globals.css` |
| Tipos | TypeScript | `types/index.ts` |
| Documentación | Docs | `docs/` |

---

## 🏠 Punto de Entrada

1. **Usuario entra a**: `http://localhost:3000`
2. **Middleware revisa**: ¿Está logueado?
   - ✅ Sí → Redirige a `/dashboard`
   - ❌ No → Redirige a `/login`
3. **En `/login`**: Ingresa email/contraseña
4. **NextAuth verifica**: Credenciales vs BD
5. **Si OK**: Genera JWT y redirige a `/dashboard`
6. **En Dashboard**: Muestra Sidebar + Content

---

## 📈 Progreso Visual

```
FASE 1: BASE ✅
├── Estructura
├── Autenticación
├── Dashboard básico
└── Tipos

FASE 2: MÓDULOS 🔄
├── Usuarios (próximo)
├── Clientes
├── Ventas
└── Reportes

FASE 3: IA 🤖
├── Integración API
└── Análisis automático

FASE 4: DEPLOY 🚀
├── Testing
├── Seguridad
└── Producción
```

---

**Última actualización**: 13 de mayo de 2026
**Creado para**: Juan Esteban Bastos Cruz & Jhoan Sebastian Enciso Devia
