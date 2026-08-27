# IntegralMF

Sistema web de gestión de proyectos y tareas. IntegralMF permite a los usuarios autenticarse, consultar el estado general de su espacio de trabajo y administrar proyectos y tareas desde una interfaz web responsive.
## Stack

### Frontend
- Angular 19 con componentes standalone y lazy loading.
- TypeScript 5.7 y RxJS 7.8.
- Angular Router, Reactive Forms y `HttpClient`.
- Guardas de autenticación, interceptor JWT e interceptor de errores.
- Tema claro/oscuro persistido en el navegador.
- Nginx para servir la aplicación compilada en producción.

### Backend
- Java 17.
- Spring Boot 3.2.5.
- Spring WebFlux para una API REST reactiva.
- Spring Data R2DBC con PostgreSQL.
- Spring Security y JWT para autenticación y autorización.
- Bean Validation para validar las peticiones.
- Flyway 10.15.0 para migraciones de base de datos.
- Maven 3.9+.

### Infraestructura
- Monorepo npm con workspace para `Frontend`.
- Docker multi-stage para Backend y Frontend.
- Docker Compose para levantar ambos servicios.
- PostgreSQL externo, local o gestionado, por ejemplo Neon.

## Arquitectura
El proyecto está dividido en dos aplicaciones desplegables que se comunican mediante HTTP:

```text
IntegralMF/
├── Backend/          # API REST reactiva
├── Frontend/         # SPA Angular
├── docker-compose.yml
├── package.json
└── README.md
```

### Flujo de una petición
Usuario
	│
	▼
Angular SPA ── JWT ──► Spring WebFlux API ── R2DBC ──► PostgreSQL
															│
															└── Flyway ejecuta migraciones mediante JDBC

### Backend
El Backend sigue una separación por responsabilidades:

- `controller`: expone los endpoints REST.
- `service`: contiene las reglas de negocio.
- `repository`: acceso reactivo a PostgreSQL.
- `model` y `dto`: entidades y contratos de entrada/salida.
- `config` y `security`: configuración de WebFlux, Spring Security y JWT.
- `exception`: manejo centralizado de errores.
- `db/migration`: scripts versionados de Flyway.

La base de datos contiene las entidades `users`, `projects` y `tasks`. Un proyecto pertenece a un usuario propietario y una tarea pertenece a un proyecto; una tarea puede tener un usuario asignado.
### Frontend

La aplicación Angular se organiza por funcionalidades y capas compartidas:

- `features/auth`: inicio de sesión.
- `features/dashboard`: resumen de proyectos y tareas.
- `features/projects`: listado, creación, edición y eliminación de proyectos.
- `features/tasks`: listado, creación, edición y eliminación de tareas.
- `layouts`: estructura pública de autenticación y estructura privada principal.
- `core`: autenticación, guardas, interceptores, notificaciones y tema.
- `shared`: componentes reutilizables de carga, errores, cabeceras y notificaciones.

Las rutas privadas requieren sesión mediante `authGuard`; las rutas de invitado, como login, usan `guestGuard`. Las funcionalidades se cargan bajo demanda mediante lazy loading.
## Funcionalidades

### Autenticación y sesión

- Inicio de sesión mediante usuario y contraseña.
- Emisión y almacenamiento de token JWT.
- Protección de rutas privadas.
- Envío automático del token en las peticiones API.
- Cierre de sesión y redirección según el estado de autenticación.

### Dashboard
- Conteo total de proyectos.
- Conteo total de tareas.
- Conteo de tareas en progreso.
- Conteo de tareas completadas.
- Acciones rápidas para crear y consultar proyectos y tareas.
- Estados de carga, error y reintento.

### Proyectos
- Listado, consulta, creación, edición y eliminación.
- Gestión de nombre, descripción y usuario propietario.

### Tareas
- Listado, consulta, creación, edición y eliminación.
- Gestión de título, descripción, estado, proyecto relacionado y usuario asignado.

### Experiencia de usuario
- Diseño responsive para escritorio y móvil.
- Tema claro y oscuro.
- Navegación lateral en la aplicación principal.
- Componentes reutilizables para formularios, carga, errores y notificaciones.

## Requisitos
- Java 17 o superior.
- Maven 3.9 o superior.
- Node.js 18 o superior y npm 9 o superior.
- PostgreSQL accesible desde el Backend.

## Configuración
El Backend lee estas variables de entorno. Se pueden definir en el entorno local o en un archivo `.env` que no se versiona:

| Variable | Descripción |
| --- | --- |
| `SPRING_R2DBC_URL` | URL reactiva de PostgreSQL, por ejemplo `r2dbc:postgresql://localhost:5432/integralmf` |
| `SPRING_DATASOURCE_URL` | URL JDBC usada por Flyway |
| `DB_USERNAME` | Usuario de la base de datos |
| `DB_PASSWORD` | Contraseña de la base de datos |
| `JWT_SECRET` | Secreto para firmar tokens; usar al menos 32 caracteres en producción |
| `JWT_EXPIRATION_MS` | Duración del token en milisegundos; por defecto `86400000` |

Flyway ejecuta automáticamente las migraciones ubicadas en `Backend/src/main/resources/db/migration` al iniciar el Backend.
## Ejecución local

Desde la raíz del monorepo:

```bash
npm install
npm run start:backend
npm run start:frontend
```

El Backend queda disponible en `http://localhost:8080` y el Frontend en `http://localhost:4200`. En desarrollo, Angular usa el proxy configurado para reenviar las rutas `/api` y `/auth` al Backend.

Si la base de datos ya contiene el usuario inicial, las credenciales de desarrollo son `admin` / `admin123`.
## Build

```bash
npm run build:backend
npm run build:frontend
npm run build
```

## Docker Compose

Define las variables del Backend y ejecuta:

```bash
docker compose up --build
```

Compose publica el Backend en `http://localhost:8080` y el Frontend en `http://localhost:4200`. El archivo `docker-compose.yml` no crea un contenedor PostgreSQL: la base de datos debe estar disponible por separado y sus variables deben estar configuradas antes del arranque.
## API REST

| Método | Endpoint | Descripción |
| --- | --- | --- |
| `POST` | `/auth/login` | Autentica al usuario y devuelve el JWT |
| `POST` | `/api/projects` | Crea un proyecto |
| `GET` | `/api/projects` | Lista los proyectos |
| `GET` | `/api/projects/{id}` | Consulta un proyecto |
| `PUT` | `/api/projects/{id}` | Actualiza un proyecto |
| `DELETE` | `/api/projects/{id}` | Elimina un proyecto |
| `POST` | `/api/tasks` | Crea una tarea |
| `GET` | `/api/tasks` | Lista las tareas |
| `GET` | `/api/tasks/{id}` | Consulta una tarea |
| `PUT` | `/api/tasks/{id}` | Actualiza una tarea |
| `DELETE` | `/api/tasks/{id}` | Elimina una tarea |

Los endpoints bajo `/api` requieren un token JWT válido en la cabecera `Authorization: Bearer <token>`.
