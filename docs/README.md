# 📚 Documentación del Sistema

Esta carpeta contiene toda la documentación necesaria para entender, desarrollar y desplegar el **Sistema de Gestión Empresarial con IA**.

## 📑 Archivos

### 1. **API.md** 📡
Documentación completa de todas las API REST disponibles en el sistema.
- Endpoints disponibles
- Métodos HTTP (GET, POST, PUT, DELETE)
- Formatos de request/response
- Códigos de error
- Ejemplos con cURL

**Leer cuando**: Desarrollas nuevas integraciones o necesitas consumir APIs.

---

### 2. **DEPLOYMENT.md** 🚀
Guía paso a paso para desplegar la aplicación en producción.
- Opciones de despliegue (Vercel, AWS, Docker)
- Configuración de variables de entorno
- Configuración de base de datos
- Checklist de seguridad
- Monitoreo y alertas
- CI/CD pipeline

**Leer cuando**: Necesitas llevar la aplicación a producción.

---

### 3. **QUICK_START.md** ⚡
Guía rápida para desarrolladores nuevos.
- Estructura de un módulo
- Templates para crear nuevos módulos
- Hooks personalizados útiles
- Comandos comunes
- Testing de APIs

**Leer cuando**: Empiezas a trabajar o necesitas crear un nuevo módulo.

---

### 4. **MODULOS.md** 📋
Especificaciones detalladas de cada módulo funcional.
- Descripción del módulo
- Features a implementar
- Campos de base de datos
- API endpoints
- Estimaciones de tiempo
- Hoja de ruta

**Leer cuando**: Trabajas en un módulo específico.

---

### 5. **DATABASE.md** (Por crear)
Esquema completo de la base de datos.
- Tablas y relaciones
- Índices
- Constraints
- Migraciones
- Scripts útiles

---

### 6. **ARCHITECTURE.md** (Por crear)
Arquitectura técnica del sistema.
- Diagrama de componentes
- Flujos de datos
- Patrones utilizados
- Decisiones de diseño

---

## 🚀 Cómo Empezar

### Opción 1: Primer Día (Rápido)
1. Leer: [README.md](../README.md)
2. Leer: [QUICK_START.md](./QUICK_START.md)
3. Ejecutar: `npm install && npm run dev`
4. Visitar: http://localhost:3000

### Opción 2: Desarrollo Completo
1. Leer: [README.md](../README.md)
2. Leer: [QUICK_START.md](./QUICK_START.md)
3. Leer: [MODULOS.md](./MODULOS.md) - Tu módulo específico
4. Leer: [API.md](./API.md)
5. Empezar a desarrollar

### Opción 3: Deployment
1. Leer: [README.md](../README.md)
2. Leer: [DEPLOYMENT.md](./DEPLOYMENT.md)
3. Seguir los pasos para tu plataforma

---

## 🔗 Enlaces Rápidos

| Recurso | Enlace |
|---------|--------|
| Repositorio | [GitHub](https://github.com/tu-usuario/sistema-gestion-ia) |
| API Docs | [API.md](./API.md) |
| Setup Rápido | [QUICK_START.md](./QUICK_START.md) |
| Especificaciones | [MODULOS.md](./MODULOS.md) |
| Deploy | [DEPLOYMENT.md](./DEPLOYMENT.md) |

---

## ❓ FAQ

### ¿Cómo crear un nuevo módulo?
Sigue la guía en [QUICK_START.md](./QUICK_START.md) - Sección "Crear Nuevo Módulo"

### ¿Cuáles son las credenciales de prueba?
Mira [README.md](../README.md) - Sección "Autenticación"

### ¿Cómo cambiar la base de datos?
1. Edita `prisma/schema.prisma`
2. Ejecuta: `npm run db:migrate`
3. Ejecuta: `npm run generate`

### ¿Cómo desplegar a producción?
Sigue [DEPLOYMENT.md](./DEPLOYMENT.md)

### ¿Cómo reportar bugs?
- Crea un issue en GitHub
- Incluye: pasos para reproducir, screenshot, logs

---

## 📞 Soporte

- 📧 Email: desarrollo@sistemagestion.com
- 💬 Slack: #sistema-gestion
- 🐛 Issues: GitHub Issues
- 📖 Docs: Esta carpeta

---

**Última actualización**: 13 de mayo de 2026
