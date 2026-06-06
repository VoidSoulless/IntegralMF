# IntegralMF

Monorepo del sistema de gestión de proyectos **IntegralMF**.

## Estructura

```
IntegralMF/
├── Backend/          # API REST reactiva (Spring Boot WebFlux, R2DBC, PostgreSQL, Flyway)
├── Frontend/         # SPA Angular (standalone components, JWT, light/dark theme)
├── package.json      # Scripts del monorepo y workspace npm
└── README.md
```

## Requisitos

- **Java 17+** y **Maven 3.9+**
- **Node.js 18+** y **npm 9+**
- **PostgreSQL** (o Neon) accesible vía variables de entorno

## Variables de entorno (Backend)

Configura en tu entorno o en un archivo `.env` local (no versionado):

| Variable | Descripción |
|----------|-------------|
| `SPRING_R2DBC_URL` | URL R2DBC PostgreSQL |
| `SPRING_DATASOURCE_URL` | URL JDBC (Flyway) |
| `DB_USERNAME` | Usuario de base de datos |
| `DB_PASSWORD` | Contraseña de base de datos |
| `JWT_SECRET` | Secreto JWT (mín. 32 caracteres en producción) |
| `JWT_EXPIRATION_MS` | Expiración del token en ms (default: 86400000) |

## Desarrollo

Desde la raíz del monorepo:

```bash
# Instalar dependencias del frontend
npm install

# Backend (puerto 8080)
npm run start:backend

# Frontend (puerto 4200, proxy a /api y /auth)
npm run start:frontend
```

Credenciales por defecto (si la BD está vacía): `admin` / `admin123`.

## Build

```bash
npm run build:backend
npm run build:frontend
# o ambos:
npm run build
```

## API

| Endpoint | Descripción |
|----------|-------------|
| `POST /auth/login` | Autenticación JWT |
| `/api/projects` | CRUD de proyectos |
| `/api/tasks` | CRUD de tareas |
