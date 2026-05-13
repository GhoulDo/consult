#!/bin/bash
# script-setup.sh
# Script de instalación rápida del proyecto

echo "🚀 Sistema de Gestión Empresarial - Setup Inicial"
echo "=================================================="
echo ""

# Verificar Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js no está instalado"
    echo "📥 Descárgalo en: https://nodejs.org"
    exit 1
fi

echo "✅ Node.js $(node -v) detectado"
echo ""

# 1. Instalar dependencias
echo "📦 Instalando dependencias..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Error al instalar dependencias"
    exit 1
fi
echo "✅ Dependencias instaladas"
echo ""

# 2. Verificar/crear .env.local
if [ ! -f .env.local ]; then
    echo "⚙️  Creando archivo .env.local..."
    cp .env.example .env.local
    echo "✅ .env.local creado (editar con tus credenciales)"
else
    echo "✅ .env.local ya existe"
fi
echo ""

# 3. Generar cliente Prisma
echo "🔧 Generando cliente Prisma..."
npm run generate
echo "✅ Cliente Prisma generado"
echo ""

echo "=================================================="
echo "✅ ¡Setup completado!"
echo ""
echo "📋 Próximos pasos:"
echo ""
echo "1️⃣  CONFIGURE LA BASE DE DATOS:"
echo "   - Instale PostgreSQL (o use Docker Compose)"
echo "   - Cree base de datos 'sistema_gestion_ia'"
echo "   - Actualice DATABASE_URL en .env.local"
echo ""
echo "2️⃣  EJECUTE:"
echo "   npm run db:push   (sincronizar schema)"
echo "   npm run dev       (iniciar servidor)"
echo ""
echo "3️⃣  ACCEDA A:"
echo "   🌐 http://localhost:3000"
echo "   📧 Usuario: admin@ejemplo.com"
echo "   🔐 Contraseña: admin123"
echo ""
echo "📚 Para más info, lee: README.md y docs/"
echo "=================================================="
