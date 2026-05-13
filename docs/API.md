# 📚 Documentación de API

## Base URL

```
http://localhost:3000/api
```

## Autenticación

Todas las rutas de API (excepto login) requieren un token JWT en el header:

```
Authorization: Bearer <token>
```

---

## 🔐 Autenticación

### POST /auth/login

Inicia sesión con credenciales.

**Request Body:**
```json
{
  "email": "usuario@ejemplo.com",
  "password": "contraseña123"
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "user_123",
      "email": "usuario@ejemplo.com",
      "name": "Juan",
      "role": "JEFE"
    },
    "token": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```

---

## 👥 Usuarios

### GET /usuarios

Obtiene lista de usuarios.

**Query Parameters:**
- `page` (number): Número de página (default: 1)
- `limit` (number): Registros por página (default: 10)
- `role` (string): Filtrar por rol

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "user_123",
      "name": "Juan Perez",
      "email": "juan@ejemplo.com",
      "role": "JEFE",
      "isActive": true
    }
  ],
  "total": 50,
  "page": 1,
  "pageSize": 10
}
```

### POST /usuarios

Crea un nuevo usuario.

**Request Body:**
```json
{
  "name": "Maria Rodriguez",
  "email": "maria@ejemplo.com",
  "password": "segura123",
  "role": "SECRETARIA",
  "phone": "+57123456789"
}
```

**Response (201):**
```json
{
  "success": true,
  "data": {
    "id": "user_456",
    "name": "Maria Rodriguez",
    "email": "maria@ejemplo.com",
    "role": "SECRETARIA"
  }
}
```

### GET /usuarios/:id

Obtiene detalles de un usuario específico.

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "user_123",
    "name": "Juan Perez",
    "email": "juan@ejemplo.com",
    "role": "JEFE",
    "phone": "+57123456789",
    "avatar": "https://...",
    "isActive": true,
    "createdAt": "2026-05-01T10:00:00Z"
  }
}
```

### PUT /usuarios/:id

Actualiza un usuario.

**Request Body:**
```json
{
  "name": "Juan Carlos Perez",
  "phone": "+57987654321",
  "role": "ASISTENTE"
}
```

### DELETE /usuarios/:id

Elimina (desactiva) un usuario.

**Response (200):**
```json
{
  "success": true,
  "message": "Usuario eliminado correctamente"
}
```

---

## 🏢 Clientes

### GET /clientes

Obtiene lista de clientes.

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "client_123",
      "name": "Empresa XYZ",
      "email": "contacto@empresa.com",
      "phone": "+57123456789",
      "company": "XYZ Corp",
      "industry": "Tecnología",
      "isActive": true,
      "createdAt": "2026-05-01T10:00:00Z"
    }
  ]
}
```

### POST /clientes

Crea un nuevo cliente.

**Request Body:**
```json
{
  "name": "Carlos Mendez",
  "email": "carlos@empresa.com",
  "company": "ABC Industries",
  "phone": "+57123456789",
  "industry": "Manufactura"
}
```

---

## 💰 Ventas y Suscripciones

### GET /ventas

Obtiene historial de ventas.

### POST /suscripciones

Crea una nueva suscripción.

**Request Body:**
```json
{
  "clientId": "client_123",
  "planName": "PROFESIONAL",
  "price": 99.99,
  "billingCycle": "MENSUAL",
  "autoRenewal": true
}
```

---

## 🤖 Inteligencia Artificial

### POST /ia/analizar

Analiza un documento con IA.

**Request Body:**
```json
{
  "documentId": "doc_123",
  "analysisType": "RIESGOS"
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "analysis": {
      "summary": "...",
      "risks": [...],
      "recommendations": [...]
    }
  }
}
```

---

## 📊 Reportes

### GET /reportes

Obtiene lista de reportes.

### POST /reportes/generar

Genera un nuevo reporte.

**Request Body:**
```json
{
  "type": "VENTAS",
  "clientId": "client_123",
  "format": "PDF",
  "dateRange": {
    "from": "2026-01-01",
    "to": "2026-05-13"
  }
}
```

---

## Códigos de Estado HTTP

| Código | Descripción |
|--------|------------|
| 200 | OK - Solicitud exitosa |
| 201 | Created - Recurso creado |
| 400 | Bad Request - Datos inválidos |
| 401 | Unauthorized - No autenticado |
| 403 | Forbidden - No autorizado |
| 404 | Not Found - Recurso no encontrado |
| 500 | Server Error - Error del servidor |

---

## ⚠️ Manejo de Errores

```json
{
  "success": false,
  "error": "INVALID_INPUT",
  "message": "El email ya está registrado"
}
```

---

**Última actualización**: 13 de mayo de 2026
