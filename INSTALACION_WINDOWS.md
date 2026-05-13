# 🎯 GUÍA DE INSTALACIÓN - WINDOWS

**¡Bienvenido!** Esta es una guía paso a paso para instalar y ejecutar el sistema en Windows.

---

## ✅ Requisitos Previos

Antes de empezar, necesitas:

### 1. Node.js (v18 o superior)
- Descarga: https://nodejs.org/
- Elige "LTS" (versión recomendada)
- Sigue el instalador
- Verifica:
```powershell
node --version
npm --version
```

### 2. PostgreSQL 15 (o superior)
**Opción A: Instalar PostgreSQL**
- Descarga: https://www.postgresql.org/download/windows/
- Sigue el instalador
- Recuerda la contraseña de `postgres`

**Opción B: Usar Docker (Más fácil)**
- Descarga Docker Desktop: https://docker.com
- Instala y abre Docker
- Ya está, ¡Docker hará lo demás!

### 3. Git (Opcional pero recomendado)
- Descarga: https://git-scm.com/download/win
- Instala con opciones por defecto

---

## 📦 Instalación (5-10 minutos)

### Paso 1: Abrir Terminal PowerShell

Presiona: `Windows + X` → PowerShell (o búscalo)

### Paso 2: Navegar a la carpeta del proyecto

```powershell
cd "C:\Users\Jhoan Sebastian\consult"
```

### Paso 3: Instalar dependencias

```powershell
npm install
```

Esto descargará ~500MB de dependencias. Espera 3-5 minutos.

### Paso 4: Copiar archivo de configuración

```powershell
Copy-Item .env.example .env.local
```

O manualmente:
1. Copia `.env.example`
2. Renómbralo a `.env.local`

### Paso 5: Generar cliente Prisma

```powershell
npm run generate
```

---

## 🗄️ Configurar Base de Datos

### OPCIÓN 1: Usar Docker Compose (Recomendado ⭐)

Si tienes Docker instalado:

```powershell
# Inicia PostgreSQL en Docker
docker-compose up -d

# Espera 10 segundos a que PostgreSQL inicie
Start-Sleep -Seconds 10

# Sincroniza la base de datos
npm run db:push
```

¡Listo! PostgreSQL está corriendo en `localhost:5432`

### OPCIÓN 2: PostgreSQL Instalado Localmente

Si instalaste PostgreSQL:

1. Abre tu `.env.local`
2. Busca esta línea:
```
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/sistema_gestion_ia"
```

3. Cambia `postgres` (segundo) por tu contraseña si es diferente

4. Crea la base de datos:
```powershell
psql -U postgres -c "CREATE DATABASE sistema_gestion_ia;"
```

5. Sincroniza el schema:
```powershell
npm run db:push
```

---

## 🚀 Ejecutar el Proyecto

### Opción 1: Modo Desarrollo (Recomendado para desarrollo)

```powershell
npm run dev
```

Output esperado:
```
> next dev

  ▲ Next.js 14.0.0
  - Local:        http://localhost:3000
```

### Opción 2: Build + Run (Producción)

```powershell
npm run build
npm run start
```

---

## 🌐 Acceder al Sistema

1. Abre tu navegador
2. Ve a: **http://localhost:3000**
3. Inicia sesión con:
   - **Email**: admin@ejemplo.com
   - **Contraseña**: admin123

¡Listo! 🎉

---

## 🐛 Solución de Problemas

### Problema: "Port 3000 is already in use"

Solución:
```powershell
# Encuentra el proceso en puerto 3000
netstat -ano | findstr :3000

# Termina el proceso (reemplaza PID)
taskkill /PID <PID> /F

# O simplemente:
npm run dev -p 3001  # Usa puerto 3001 en lugar de 3000
```

### Problema: "DATABASE_URL not found"

Solución:
```powershell
# Verifica que existe .env.local
Test-Path .env.local

# Si no existe, cópialo:
Copy-Item .env.example .env.local
```

### Problema: "PostgreSQL connection failed"

Solución:
```powershell
# Verifica que PostgreSQL está corriendo
docker ps  # Si usas Docker

# O instala lo que falta:
docker-compose up -d
```

### Problema: "npm ERR! EACCES: permission denied"

Solución en Windows (rara vez):
```powershell
# Ejecuta PowerShell como Administrador
# Luego intenta nuevamente
npm install
```

---

## 📚 Siguientes Pasos

Una vez que el sistema esté corriendo:

1. **Lee la documentación**:
   - [README.md](./README.md)
   - [docs/QUICK_START.md](./docs/QUICK_START.md)
   - [docs/MODULOS.md](./docs/MODULOS.md)

2. **Explora el código**:
   - Abre en VS Code: `code .`
   - Ve a [app/](./app/) para ver páginas
   - Ve a [components/](./components/) para ver componentes
   - Ve a [lib/](./lib/) para ver configuración

3. **Comienza a desarrollar**:
   - Sigue la guía [docs/QUICK_START.md](./docs/QUICK_START.md)
   - Crea tu primer módulo

---

## 📱 Comandos Útiles

```powershell
# Desarrollo
npm run dev              # Inicia servidor (http://localhost:3000)

# Base de datos
npm run db:push         # Sincroniza cambios
npm run db:migrate      # Crea nueva migración
npm run db:studio       # Abre GUI de Prisma

# Build
npm run build           # Crea versión producción
npm run start           # Ejecuta versión producción

# Calidad de código
npm run lint            # Ejecuta ESLint
npx prettier --write .  # Formatea código

# Herramientas
npm run generate        # Regenera cliente Prisma
```

---

## 🐳 Docker Compose (Alternativa completa)

Si quieres toda la stack en Docker:

```powershell
# Inicia todo (Next.js + PostgreSQL)
docker-compose up -d

# Mira los logs
docker-compose logs -f

# Detén todo
docker-compose down
```

---

## 🆘 ¿Necesitas ayuda?

1. **Lee [README.md](./README.md)**
2. **Mira [docs/QUICK_START.md](./docs/QUICK_START.md)**
3. **Revisa [docs/MODULOS.md](./docs/MODULOS.md)**
4. **Crea un Issue en GitHub**

---

## ✅ Checklist de Setup Completo

- [ ] Node.js 18+ instalado
- [ ] PostgreSQL instalado O Docker funcionando
- [ ] Carpeta del proyecto abierta en terminal
- [ ] `npm install` completado
- [ ] `.env.local` creado
- [ ] `npm run generate` ejecutado
- [ ] `npm run db:push` ejecutado exitosamente
- [ ] `npm run dev` corriendo sin errores
- [ ] http://localhost:3000 abre en el navegador
- [ ] Logeo exitoso con admin@ejemplo.com / admin123

---

**¡Felicidades! 🎉 El proyecto está listo para desarrollar.**

**Próximo paso**: Lee [docs/QUICK_START.md](./docs/QUICK_START.md) para empezar a crear módulos.

---

**Última actualización**: 13 de mayo de 2026
