# 🚀 Guía de Despliegue

## Opciones de Deployment

### Opción 1: Vercel (Recomendado)

Vercel es el creador de Next.js y proporciona la mejor integración.

#### Pasos:

1. **Sube el código a GitHub**
```bash
git init
git add .
git commit -m "Initial commit"
git push -u origin main
```

2. **Conecta a Vercel**
   - Visita [vercel.com](https://vercel.com)
   - Click "New Project"
   - Selecciona tu repositorio GitHub
   - Configura variables de entorno

3. **Configura Variables de Entorno en Vercel**
```
DATABASE_URL: tu_url_postgresql
NEXTAUTH_SECRET: tu_secret_aleatorio
NEXTAUTH_URL: https://tu-dominio.com
STRIPE_SECRET_KEY: sk_live_xxx
```

4. **Deploy**
```bash
# Automático cuando haces push a main
git push origin main
```

---

### Opción 2: AWS (EC2 + RDS)

Para mayor control y escalabilidad.

#### Requisitos:
- AWS Account
- EC2 Instance (t3.medium mínimo)
- RDS PostgreSQL

#### Pasos:

1. **Configura instancia EC2**
```bash
# SSH a tu instancia
ssh -i tu-key.pem ubuntu@tu-instancia.ec2.amazonaws.com

# Instala dependencias
sudo apt-get update
sudo apt-get install -y nodejs npm postgresql-client

# Clona el repositorio
git clone tu-repo
cd tu-repo
npm install
```

2. **Configura variables de entorno**
```bash
nano .env.production
# Agrega las variables necesarias
```

3. **Build y start**
```bash
npm run build
npm start
```

4. **Usa PM2 para mantener corriendo**
```bash
npm install -g pm2
pm2 start "npm start" --name "sistema-gestion"
pm2 startup
pm2 save
```

---

### Opción 3: Docker + Docker Compose

Para deployments en cualquier servidor.

#### Crear Dockerfile:

```dockerfile
FROM node:18-alpine

WORKDIR /app

# Copiar archivos
COPY package*.json ./
COPY prisma ./prisma/

# Instalar dependencias
RUN npm ci

# Copiar código
COPY . .

# Build
RUN npm run build

# Exponer puerto
EXPOSE 3000

# Comando para iniciar
CMD ["npm", "start"]
```

#### Desplegar:

```bash
# Build imagen
docker build -t sistema-gestion:latest .

# Run con docker-compose
docker-compose up -d
```

---

## Configuración de Base de Datos

### PostgreSQL en AWS RDS

1. Crea una instancia RDS PostgreSQL
2. Obtén la connection string
3. Configura en .env:
```
DATABASE_URL="postgresql://user:password@host:5432/nombre_bd"
```

4. Ejecuta migraciones:
```bash
npm run db:push
```

---

## Seguridad en Producción

### Checklist

- [ ] Cambiar NEXTAUTH_SECRET con valor aleatorio fuerte
- [ ] Usar HTTPS (no HTTP)
- [ ] Configurar CORS adecuadamente
- [ ] Habilitar CSRF protection
- [ ] Usar variables de entorno para secretos
- [ ] Configurar backups automáticos de BD
- [ ] Habilitar WAF (Web Application Firewall)
- [ ] Configurar rate limiting
- [ ] Monitorear logs
- [ ] Usar SSL/TLS

### Generar NEXTAUTH_SECRET

```bash
openssl rand -base64 32
```

---

## Monitoreo

### Herramientas Recomendadas

- **Vercel Analytics**: Monitoreo incluido
- **Datadog**: APM y logs
- **Sentry**: Error tracking
- **New Relic**: Performance monitoring

---

## CI/CD Pipeline

### GitHub Actions

Crear `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [ main ]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      
      - run: npm ci
      - run: npm run lint
      - run: npm run build
      - run: npm run test
      
      - name: Deploy to Vercel
        run: npx vercel --prod
        env:
          VERCEL_TOKEN: ${{ secrets.VERCEL_TOKEN }}
```

---

## Rollback

Si algo sale mal, puedes revertir:

**Vercel:**
```
Ve a Deployments → Selecciona versión anterior → Redeploy
```

**AWS:**
```bash
git revert <commit-hash>
git push
```

---

## Performance

### Optimizaciones

- [ ] Enable Compression
- [ ] Use CDN (CloudFront/Cloudflare)
- [ ] Cache strategy
- [ ] Image optimization (Next.js Image)
- [ ] Database indexes
- [ ] API rate limiting

---

**Última actualización**: 13 de mayo de 2026
