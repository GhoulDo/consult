# Sistema de Gestión Empresarial con Integración de IA

**Versión**: 0.1.0 (Beta)  
**Última actualización**: 13 de mayo de 2026

---

## 📋 Descripción del Proyecto

Sistema integral de gestión empresarial diseñado para empresas de consultoría que necesitan automatizar sus procesos internos y ofrecer análisis inteligente a sus clientes mediante integración de **Inteligencia Artificial (IA)**.

### Características Principales

✨ **Gestión Integral**: Usuarios, clientes, ventas, consultorías
🤖 **IA Integrada**: Análisis automático de documentos y recomendaciones
💳 **Pagos en Línea**: Integración con Stripe para suscripciones
📊 **Reportes Avanzados**: Generación de PDF/Excel personalizados
🔐 **Seguridad Empresarial**: Control de accesos, auditoría y backups
📱 **Responsive**: Funciona en desktop, tablet y mobile

---

## 🏗️ Arqutectura Técnica

### Stack de Tecnologías

| Capa | Tecnología | Descripción |
|------|-----------|-------------|
| **Frontend** | Next.js 14 + React 18 | Framework full-stack con SSR |
| **Estilos** | TailwindCSS | Framework de utilidades CSS |
| **Backend** | Node.js + API Routes | APIs REST nativas de Next.js |
| **Base de Datos** | PostgreSQL 15+ | RDBMS robusto y confiable |
| **ORM** | Prisma | TypeScript-first ORM |
| **Auth** | NextAuth.js | Autenticación JWT |
| **IA** | Claude/OpenAI | APIs de modelos de lenguaje |
| **Pagos** | Stripe | Pasarela de pagos |
| **Almacenamiento** | AWS S3/Supabase | Documentos y archivos |

---

## 📦 Instalación y Configuración

### Requisitos Previos

- Node.js 18+ 
- PostgreSQL 15+
- npm o yarn
- Variables de entorno configuradas

### Pasos de Instalación

1. **Clonar el repositorio**
```bash
git clone <repo-url>
cd sistema-gestion-ia
```

2. **Instalar dependencias**
```bash
npm install
# o
yarn install
```

3. **Configurar variables de entorno**
```bash
cp .env.example .env.local
# Edita .env.local con tus credenciales
```

4. **Configurar base de datos**
```bash
# Crear base de datos PostgreSQL
createdb sistema_gestion_ia

# Ejecutar migraciones
npm run db:push
# o para crear nueva migración
npm run db:migrate
```

5. **Generar cliente Prisma**
```bash
npm run generate
```

6. **Iniciar servidor de desarrollo**
```bash
npm run dev
```

Accede a http://localhost:3000

---

## 🔐 Autenticación

### Credenciales de Desarrollo

Para pruebas rápidas, se proporcionan credenciales por defecto:

```
Email: admin@ejemplo.com
Contraseña: admin123
```

**⚠️ IMPORTANTE**: Cambiar estas credenciales antes de desplegar a producción.

### Roles de Usuario

- **JEFE**: Acceso completo, supervisión de procesos
- **SECRETARIA**: Gestión de llamadas, correos y documentos
- **ASISTENTE**: Soporte operativo y análisis
- **DOMICILIARIO**: Entrega de documentos
- **ADMIN**: Control del sistema

---

## 📋 Módulos Implementados

### Fase 1: Base ✅
- [x] Autenticación y Roles
- [x] Gestión de Usuarios
- [x] Panel Principal (Dashboard)

### Fase 2: Core Business 🔄
- [ ] Módulo de Clientes
- [ ] Módulo de Ventas y Suscripciones
- [ ] Integración Stripe
- [ ] Facturas y Recibos

### Fase 3: Inteligencia 🤖
- [ ] Integración IA (Claude/OpenAI)
- [ ] Análisis automático de documentos
- [ ] Generación de recomendaciones
- [ ] Detección de riesgos empresariales

### Fase 4: Complementos 📊
- [ ] Generación de reportes
- [ ] Exportación PDF/Excel
- [ ] Comunicación interna
- [ ] Sistema de entregas

### Fase 5: Seguridad & Deploy 🔒
- [ ] Auditoría completa
- [ ] Testing automatizado
- [ ] Despliegue (Vercel + AWS)
- [ ] Monitoreo y alertas

---

## 📁 Estructura del Proyecto

```
sistema-gestion-ia/
├── app/                           # Rutas y páginas Next.js
│   ├── (auth)/                    # Rutas públicas (login)
│   ├── (authenticated)/           # Rutas protegidas (dashboard)
│   │   ├── dashboard/
│   │   ├── usuarios/
│   │   ├── clientes/
│   │   ├── ventas/
│   │   └── ...
│   ├── api/                       # API Routes
│   │   ├── auth/[...nextauth]/
│   │   ├── usuarios/
│   │   ├── clientes/
│   │   └── ...
│   └── layout.tsx
│
├── components/                    # Componentes React
│   ├── layout/                    # Layout (Sidebar, Header)
│   ├── modules/                   # Módulos específicos
│   ├── ui/                        # Componentes reutilizables
│   └── forms/                     # Formularios
│
├── lib/                           # Funciones y utilidades
│   ├── auth/                      # Configuración NextAuth
│   ├── db/                        # Cliente Prisma
│   ├── ai/                        # Servicios de IA
│   └── utils/                     # Funciones auxiliares
│
├── types/                         # Tipos TypeScript
│   └── index.ts
│
├── styles/                        # Estilos globales
│   └── globals.css
│
├── public/                        # Archivos estáticos
│
├── prisma/                        # Esquema de base de datos
│   ├── schema.prisma
│   └── migrations/
│
├── docs/                          # Documentación
│
├── .env.example                   # Variables de entorno (ejemplo)
├── .env.local                     # Variables de entorno (local)
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
├── package.json
└── README.md
```

---

## 🚀 Ejecución y Desarrollo

### Comandos Principales

```bash
# Desarrollo
npm run dev              # Inicia servidor en http://localhost:3000

# Base de datos
npm run db:push        # Sincroniza cambios en schema
npm run db:migrate     # Crea nueva migración
npm run db:studio      # Abre Prisma Studio (GUI de BD)
npm run generate       # Genera cliente Prisma

# Producción
npm run build          # Construye para producción
npm run start          # Inicia servidor producción
npm run lint           # Ejecuta ESLint
```

---

## 🤖 Integración de IA

### OpenAI / Claude

Las características de IA requieren configurar las claves API:

```bash
# .env.local
OPENAI_API_KEY=sk_test_xxx
ANTHROPIC_API_KEY=sk-ant-xxx
```

### Funcionalidades IA Planificadas

- 📄 Análisis automático de documentos
- 💡 Generación de recomendaciones personalizadas
- 📊 Predicción de riesgos empresariales
- 🎯 Sugerencias para mejora de procesos

---

## 💳 Integración de Pagos (Stripe)

### Configuración

```bash
# .env.local
STRIPE_PUBLIC_KEY=pk_test_xxx
STRIPE_SECRET_KEY=sk_test_xxx
```

### Flujo de Pagos

1. Cliente elige plan de suscripción
2. Redirige a formulario de Stripe
3. Procesa pago seguro
4. Registra transacción en BD
5. Activa suscripción

---

## 🔒 Seguridad

### Implementaciones

✅ Autenticación JWT  
✅ Encriptación de contraseñas (bcrypt)  
✅ CORS configurado  
✅ Validación de entrada (Zod)  
✅ Auditoría de cambios  
✅ Backups automáticos

---

## 📚 Documentación Adicional

- [API Documentation](./docs/API.md)
- [Database Schema](./docs/DATABASE.md)
- [Deployment Guide](./docs/DEPLOYMENT.md)
- [Contributing Guide](./docs/CONTRIBUTING.md)

---

## 🤝 Contribuyentes

- Juan Esteban Bastos Cruz
- Jhoan Sebastian Enciso Devia

---

## 📄 Licencia

Proyecto privado. Todos los derechos reservados © 2026

---

## 📞 Soporte

Para reportar bugs o sugerencias:
- 📧 Email: soporte@sistemagestion.com
- 💬 Issues: [GitHub Issues]

---

**Última actualización**: 13 de mayo de 2026
