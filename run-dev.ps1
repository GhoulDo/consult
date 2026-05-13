# run-dev.ps1
$env:DATABASE_URL="postgresql://postgres:postgres@localhost:5432/sistema_gestion_ia"
$env:NEXTAUTH_SECRET="desarrollo-secret-key-1234567890abcdefghij"
$env:NEXTAUTH_URL="http://localhost:3000"
npm run dev