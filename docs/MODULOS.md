# 📋 Especificaciones de Módulos

## Módulo 1: Usuarios y Roles ⚙️

### Descripción
Gestión integral de usuarios internos de la empresa con control de roles y asignación de tareas.

### Features

#### CRUD de Usuarios
- [x] Crear usuario nuevo
- [x] Editar datos del usuario
- [x] Ver lista de usuarios
- [x] Eliminar/desactivar usuario
- [ ] Importar usuarios (CSV)

#### Control de Roles y Accesos
- [ ] Asignar rol por usuario
- [ ] Definir permisos por rol
- [ ] Visualizar matriz de permisos
- [ ] Auditoría de cambios de rol

#### Perfil y Tareas Asignadas
- [ ] Ver perfil propio
- [ ] Ver tareas pendientes
- [ ] Marcar tareas como completadas
- [ ] Ver historial de tareas
- [ ] Notificaciones de nuevas tareas

### Campos de Base de Datos
```
User:
- id (string PK)
- email (string UNIQUE)
- password (string)
- name (string)
- role (enum: JEFE, SECRETARIA, ASISTENTE, DOMICILIARIO)
- phone (string)
- avatar (string URL)
- isActive (boolean)
- lastLogin (datetime)
```

### API Endpoints
- `GET /api/usuarios` - Listar usuarios
- `GET /api/usuarios/:id` - Obtener usuario
- `POST /api/usuarios` - Crear usuario
- `PUT /api/usuarios/:id` - Actualizar usuario
- `DELETE /api/usuarios/:id` - Eliminar usuario
- `GET /api/usuarios/:id/tareas` - Tareas asignadas

### Prioridad: 🔴 ALTA
### Estimado: 2-3 días

---

## Módulo 2: Clientes 🏢

### Descripción
Gestión completa de clientes con historial de asesorías y documentos.

### Features

#### CRUD de Clientes
- [ ] Crear nuevo cliente
- [ ] Editar datos cliente
- [ ] Listar clientes (paginado)
- [ ] Ver detalles cliente
- [ ] Buscar/filtrar clientes
- [ ] Exportar listado (Excel)

#### Historial de Asesorías y Suscripciones
- [ ] Ver asesorías activas/pasadas
- [ ] Ver suscripciones contratadas
- [ ] Historial de pagos
- [ ] Próxima renovación
- [ ] Estado de documentos

#### Documentos por Correo
- [ ] Recibir documentos vía correo
- [ ] Almacenar documentos
- [ ] Vista de documentos por cliente
- [ ] Descargar documentos
- [ ] Eliminar documentos

### Campos de Base de Datos
```
Client:
- id (string PK)
- name (string)
- email (string UNIQUE)
- phone (string)
- company (string)
- address (string)
- industry (string)
- taxId (string)
- isActive (boolean)
- createdAt (datetime)
```

### API Endpoints
- `GET /api/clientes` - Listar
- `POST /api/clientes` - Crear
- `GET /api/clientes/:id` - Detalle
- `PUT /api/clientes/:id` - Actualizar
- `DELETE /api/clientes/:id` - Eliminar
- `GET /api/clientes/:id/documentos` - Documentos
- `GET /api/clientes/:id/suscripciones` - Suscripciones

### Prioridad: 🔴 ALTA
### Estimado: 3-4 días

---

## Módulo 3: Ventas y Suscripciones 💰

### Descripción
Gestión de ventas, suscripciones y pagos con diferentes métodos.

### Features

#### CRUD de Ventas/Suscripciones
- [ ] Crear suscripción
- [ ] Editar suscripción
- [ ] Pausar/reactivar suscripción
- [ ] Cancelar suscripción
- [ ] Ver suscripciones activas

#### Reportes de Ingresos
- [ ] Reporte de ingresos por período
- [ ] Ingresos por asesorías
- [ ] Ingresos por suscripciones
- [ ] Proyecciones mensuales
- [ ] Gráficos de tendencias

#### Control de Pagos
- [ ] Registrar pago en efectivo
- [ ] Registrar transferencia
- [ ] Integración Stripe (pago online)
- [ ] Seguimiento de pagos
- [ ] Recordatorios de pagos vencidos
- [ ] Generar recibos/facturas

### Planes de Suscripción
```
BÁSICO: $49/mes
PROFESIONAL: $99/mes
EMPRESARIAL: $199/mes
```

### Campos de Base de Datos
```
Subscription:
- id (string PK)
- clientId (string FK)
- planName (string)
- price (float)
- billingCycle (enum: MENSUAL, TRIMESTRAL, ANUAL)
- status (enum: ACTIVA, PAUSADA, CANCELADA)
- autoRenewal (boolean)
- stripeId (string)

Payment:
- id (string PK)
- subscriptionId (string FK)
- amount (float)
- method (enum: EFECTIVO, TRANSFERENCIA, STRIPE)
- status (enum: PENDIENTE, COMPLETADO, FALLIDO)
- dueDate (datetime)
- paidDate (datetime)
```

### API Endpoints
- `GET /api/suscripciones` - Listar
- `POST /api/suscripciones` - Crear
- `PUT /api/suscripciones/:id` - Actualizar
- `DELETE /api/suscripciones/:id` - Cancelar
- `GET /api/pagos` - Listar pagos
- `POST /api/pagos` - Registrar pago
- `GET /api/reportes/ingresos` - Reporte

### Prioridad: 🔴 ALTA
### Estimado: 4-5 días

---

## Módulo 4: Inteligencia Artificial 🤖

### Descripción
Análisis automático de documentos con IA y generación de recomendaciones.

### Features

#### Análisis de Documentos
- [ ] Procesar documentos con IA
- [ ] Extraer información clave
- [ ] Generar resumen automático
- [ ] Identificar documentos duplicados
- [ ] Detectar anomalías

#### Generación de Recomendaciones
- [ ] Recomendaciones para jefe
- [ ] Recomendaciones para asistentes
- [ ] Análisis de riesgos empresariales
- [ ] Sugerencias de mejora
- [ ] Propuestas de nuevas asesorías

#### Integración con Proveedores IA
- [ ] API OpenAI GPT-4
- [ ] API Claude (Anthropic)
- [ ] Fallback entre proveedores
- [ ] Control de costos/tokens

### Configuración
```
OPENAI_API_KEY=sk_test_xxx
ANTHROPIC_API_KEY=sk-ant-xxx
AI_BUDGET_MONTHLY=1000  # USD
```

### API Endpoints
- `POST /api/ia/analizar` - Analizar documento
- `GET /api/ia/analisis/:id` - Ver análisis
- `POST /api/ia/recomendaciones` - Generar recomendaciones
- `GET /api/ia/riesgos/:clientId` - Análisis de riesgos

### Prioridad: 🟡 MEDIA
### Estimado: 3-4 días

---

## Módulo 5: Informes y Reportes 📊

### Descripción
Generación de reportes personalizados y exportación en múltiples formatos.

### Features

#### Generación de Reportes
- [ ] Reporte de ventas
- [ ] Reporte de suscripciones
- [ ] Reporte de clientes
- [ ] Reporte de actividades
- [ ] Reporte personalizado por cliente

#### Reportes por Rol
- [ ] Jefe: Riesgos y asesorías
- [ ] Secretaria: Llamadas y correos
- [ ] Asistente: Tareas y seguimiento

#### Exportación
- [ ] Exportar a PDF
- [ ] Exportar a Excel
- [ ] Enviar por correo
- [ ] Programar reportes automáticos

### Campos
```
Report:
- id (string PK)
- clientId (string FK)
- type (enum: VENTAS, SUSCRIPCIONES, CLIENTES, PERSONALIZADO)
- title (string)
- content (JSON)
- exportUrl (string)
- isPersonalized (boolean)
```

### API Endpoints
- `GET /api/reportes` - Listar reportes
- `POST /api/reportes/generar` - Generar nuevo
- `GET /api/reportes/:id` - Ver reporte
- `POST /api/reportes/:id/exportar` - Exportar PDF/Excel
- `POST /api/reportes/:id/email` - Enviar por correo

### Prioridad: 🟡 MEDIA
### Estimado: 2-3 días

---

## Módulo 6: Administración Empresarial 👨‍💼

### Descripción
Panel central de supervisión y gestión de procesos internos.

### Features

#### Panel Central (Dashboard)
- [ ] Estadísticas generales
- [ ] Tareas pendientes
- [ ] Clientes activos
- [ ] Ingresos hoy/mes
- [ ] Alertas importantes

#### Gestión de Tareas
- [ ] Crear tarea
- [ ] Asignar tarea a usuario
- [ ] Establecer prioridad
- [ ] Fecha de vencimiento
- [ ] Marcar como completada
- [ ] Comentarios en tareas

#### Flujo de Trabajo
- [ ] Crear flujos personalizados
- [ ] Asignar responsables
- [ ] Alertas de incumplimiento
- [ ] Historial de cambios

#### Control de Horarios
- [ ] Registrar entrada/salida
- [ ] Validar 8 horas laborales
- [ ] Trabajo remoto
- [ ] Reportes de asistencia
- [ ] Control de vacaciones

### API Endpoints
- `GET /api/dashboard` - Estadísticas
- `GET /api/tareas` - Listar tareas
- `POST /api/tareas` - Crear tarea
- `PUT /api/tareas/:id` - Actualizar
- `GET /api/asistencia` - Reporte asistencia

### Prioridad: 🔴 ALTA
### Estimado: 3-4 días

---

## Módulo 7: Comunicación Interna 💬

### Descripción
Registro y gestión de comunicaciones internas y externas.

### Features

#### Registro de Comunicaciones
- [ ] Registrar llamadas (por secretaria)
- [ ] Registrar correos
- [ ] Ver historial de comunicaciones
- [ ] Buscar comunicaciones

#### Notificaciones Internas
- [ ] Enviar mensajes internos
- [ ] Notificaciones en tiempo real
- [ ] Marcar como leído
- [ ] Archivo de mensajes

#### Integración Correo
- [ ] Enviar correo desde sistema
- [ ] Recibir correos en sistema
- [ ] Plantillas de correo
- [ ] Seguimiento de correos

### API Endpoints
- `GET /api/comunicaciones` - Listar
- `POST /api/comunicaciones` - Crear
- `POST /api/notificaciones` - Enviar notificación
- `GET /api/notificaciones` - Mis notificaciones

### Prioridad: 🟢 BAJA
### Estimado: 2 días

---

## Módulo 8: Entregas (Domiciliario) 🚚

### Descripción
Control de entregas de documentos con seguimiento.

### Features

#### Registro de Entregas
- [ ] Crear nuevo envío
- [ ] Asignar domiciliario
- [ ] Generar número de seguimiento
- [ ] Dirección de entrega

#### Seguimiento
- [ ] Estado actual del envío
- [ ] Ubicación en mapa
- [ ] Fecha de entrega estimada
- [ ] Confirmación de recepción

#### Reportes
- [ ] Reporte diario de entregas
- [ ] Entregas por domiciliario
- [ ] Entregas exitosas/fallidas
- [ ] Documentos sin entregar

### API Endpoints
- `GET /api/entregas` - Listar
- `POST /api/entregas` - Crear
- `PUT /api/entregas/:id` - Actualizar estado
- `GET /api/entregas/:id/rastreo` - Rastreo

### Prioridad: 🟢 BAJA
### Estimado: 2 días

---

## Módulo 9: Web de Presentación 🌐

### Descripción
Sitio web público para mostrar servicios y captar clientes.

### Features

#### Páginas Públicas
- [ ] Home/Inicio
- [ ] About (Quiénes somos)
- [ ] Servicios
- [ ] Planes y precios
- [ ] Blog/Casos de éxito
- [ ] Contacto

#### Funcionalidad
- [ ] Formulario de contacto
- [ ] Integración con sistema
- [ ] Registro de nuevos clientes
- [ ] Chat en línea (opcional)

### Prioridad: 🟢 BAJA
### Estimado: 3-4 días

---

## Módulo 10: Seguridad y Auditoría 🔒

### Descripción
Seguridad completa, auditoría y backups del sistema.

### Features

#### Copias de Seguridad
- [ ] Backup automático diario
- [ ] Almacenar en AWS S3
- [ ] Retención de 30 días
- [ ] Restauración de backups

#### Control de Accesos
- [ ] Matriz de permisos
- [ ] Auditar cambios de permisos
- [ ] Invalidar sesiones
- [ ] IP whitelist (opcional)

#### Auditoría
- [ ] Registrar todas las acciones
- [ ] Quién, cuándo, qué
- [ ] Cambios en datos sensibles
- [ ] Reportes de auditoría
- [ ] Cumplimiento legal

#### Seguridad de Datos
- [ ] Encriptación en tránsito (HTTPS)
- [ ] Encriptación de contraseñas
- [ ] Validación de entrada
- [ ] CSRF protection
- [ ] Rate limiting

### Campos
```
AuditLog:
- id (string PK)
- userId (string FK)
- action (enum: CREATE, READ, UPDATE, DELETE, LOGIN)
- entity (string)
- entityId (string)
- changes (JSON)
- timestamp (datetime)
- ipAddress (string)
```

### API Endpoints
- `GET /api/auditoria` - Logs de auditoría
- `GET /api/auditoria/reportes` - Reportes
- `GET /api/backups` - Listar backups
- `POST /api/backups/manual` - Backup manual

### Prioridad: 🔴 ALTA
### Estimado: 3-4 días

---

## Hoja de Ruta de Implementación

### Semana 1-2: Base
- ✅ Estructura del proyecto
- ✅ Autenticación
- [ ] Módulo 1: Usuarios

### Semana 3-4: Core Business
- [ ] Módulo 2: Clientes
- [ ] Módulo 3: Ventas/Suscripciones
- [ ] Integración Stripe

### Semana 5-6: Inteligencia
- [ ] Módulo 4: IA
- [ ] Módulo 5: Reportes

### Semana 7-8: Complementos
- [ ] Módulo 6: Admin Empresarial
- [ ] Módulo 7: Comunicación
- [ ] Módulo 8: Entregas
- [ ] Módulo 9: Web

### Semana 9+: Finales
- [ ] Módulo 10: Seguridad
- [ ] Testing
- [ ] Deploy
- [ ] Documentación

---

**Última actualización**: 13 de mayo de 2026
