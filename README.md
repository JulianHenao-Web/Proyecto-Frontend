# Nexora – Gestor de Proyectos (Frontend)

Aplicación web hecha con **Angular 22, TypeScript y Angular Material** para gestionar usuarios y proyectos. Incluye inicio de sesión con **JWT**, reconocimiento del **rol** del usuario, el **CRUD completo de proyectos** y la **asignación de usuarios** a cada proyecto.

Consume la API REST del repositorio **[Proyecto-Backend](https://github.com/JulianHenao-Web/Proyecto-Backend)** (Node.js, Express, Sequelize y PostgreSQL). Los dos proyectos se ejecutan por separado y se comunican por HTTP, así que para usar esta aplicación el backend debe estar en ejecución.

Proyecto de la asignatura Programación Web (TS5C4), basado en la estructura del [repositorio de la docente](https://github.com/jgomez04/project-programacionWeb-Frontend).

## Tabla de contenido

1. [Requisitos](#requisitos)
2. [Instalación y ejecución](#instalación-y-ejecución)
3. [Usuarios de prueba](#usuarios-de-prueba)
4. [Funcionalidades](#funcionalidades)
5. [Estructura del proyecto](#estructura-del-proyecto)
6. [Configuración por ambientes](#configuración-por-ambientes)
7. [Construcción de la aplicación](#construcción-de-la-aplicación)
8. [Solución de problemas](#solución-de-problemas)

## Requisitos

| Herramienta | Versión |
| --- | --- |
| [Node.js](https://nodejs.org/) | 22.22 o superior (lo exige Angular 22; también sirve la 24) |
| npm | 10 o superior |
| [Git](https://git-scm.com/) | cualquiera reciente |
| [Proyecto-Backend](https://github.com/JulianHenao-Web/Proyecto-Backend) | con su base de datos PostgreSQL configurada |

```bash
node -v
npm -v
```

## Instalación y ejecución

La aplicación necesita **dos terminales**: una para el backend y otra para el frontend.

```
Navegador (Angular, puerto 4200)  ── HTTP ──►  Backend (Express, puerto 3000)  ──►  PostgreSQL
```

### 1. Levantar el backend

Sigue el README del [Proyecto-Backend](https://github.com/JulianHenao-Web/Proyecto-Backend) para instalarlo, crear la base de datos `db_proyecto` y configurar su archivo `.env`. Luego, en su carpeta:

```bash
npm run seed    # solo la primera vez: crea roles, permisos, usuarios y proyectos de prueba
npm run dev     # deja el backend corriendo en http://localhost:3000
```

Para dejar los datos de prueba como recién creados en cualquier momento: `npm run db:reset`.

### 2. Instalar el frontend

En otra terminal:

```bash
git clone https://github.com/JulianHenao-Web/Proyecto-Frontend.git
cd Proyecto-Frontend
npm install
```

La instalación descarga unos 700 paquetes y puede tardar varios minutos. Los avisos `deprecated` y de `vulnerabilities` que muestra npm son normales; **no ejecutes `npm audit fix --force`**, porque cambia versiones de Angular y puede dañar el proyecto.

### 3. Ejecutar el frontend

```bash
npx ng serve
```

Si tienes Angular CLI instalado de forma global, también sirve `ng serve`. Abre **[http://localhost:4200](http://localhost:4200)** e inicia sesión con uno de los usuarios de prueba.

## Usuarios de prueba

Los crea el seed del backend.

| Correo | Contraseña | Rol |
| --- | --- | --- |
| `admin@demo.com` | `Admin1234` | Administrador (a cargo de Juan, María y Carlos) |
| `admin2@demo.com` | `Admin1234` | Administrador (a cargo de Laura, Andrés y Sofía) |
| `juan@demo.com` | `Usuario1234` | Usuario |
| `maria@demo.com` | `Usuario1234` | Usuario |

La lista completa está en el README del backend. Estas credenciales son solo para pruebas locales.

## Funcionalidades

### Autenticación

- Inicio de sesión contra `POST /api/v1/auth/login`; el token JWT se guarda en `sessionStorage` y dura 1 hora.
- El **interceptor JWT** agrega el encabezado `Authorization: Bearer <token>` a todas las peticiones.
- El rol se lee del token (`rol_id`) y se muestra en el **Dashboard** y en el menú lateral.
- **Cerrar sesión** desde el menú del usuario, arriba a la derecha.
- Rutas protegidas: `AuthGuard` exige sesión activa y `AdminGuard` restringe la gestión de usuarios al rol Administrador.

### Qué puede hacer cada rol

| Funcionalidad | Administrador | Usuario |
| --- | --- | --- |
| Ver su rol en el Dashboard | Sí | Sí |
| Gestión de usuarios (crear, listar, filtrar, editar, eliminar) | Sí, de los usuarios a su cargo | No |
| Listar proyectos | Los que administra | Aquellos en los que participa (*Mis proyectos*) |
| Buscar proyectos por nombre o descripción | Sí | Sí |
| Crear, editar y eliminar proyectos | Sí, solo los suyos | No |
| Ver el detalle de un proyecto y sus usuarios asignados | Sí | Sí, si participa |
| Asignar y retirar usuarios de un proyecto | Sí, solo en sus proyectos | No |

El frontend oculta las acciones que el rol no permite, y el backend las rechaza con **403** aunque se intente acceder directamente por la URL o la API.

### Peticiones del módulo de proyectos

| Acción | Método y ruta |
| --- | --- |
| Listar (administrador) | `GET /api/v1/projects` |
| Listar (usuario) | `GET /api/v1/projects/mine` |
| Ver detalle | `GET /api/v1/projects/:id` |
| Crear | `POST /api/v1/projects/create` |
| Editar | `PUT /api/v1/projects/update/:id` |
| Eliminar | `DELETE /api/v1/projects/delete/:id` |
| Asignar usuarios | `POST /api/v1/projects/:id/usuarios` con `{ "usuario_ids": [4, 6] }` |
| Retirar un usuario | `DELETE /api/v1/projects/:id/usuarios/:usuarioId` |

## Estructura del proyecto

```
src/app/
├── authentication/         Login (signin) y página 404
├── core/
│   ├── guard/              AuthGuard (sesión activa) y AdminGuard (rol Administrador)
│   ├── interceptor/        JwtInterceptor: agrega el token a cada petición
│   ├── models/             URL_SERVICIOS, tomada del ambiente activo
│   └── service/            AuthService: login, logout y lectura del rol desde el token
├── dashboard/main/         Dashboard con el nombre, el correo y el rol del usuario
├── layout/                 Encabezado, menú lateral (opciones según el rol) y layout principal
├── pages/
│   ├── users/                          Gestión de usuarios
│   ├── modal-create-user/              Modal para crear usuarios
│   ├── modal-edit-users/               Modal para editar usuarios
│   ├── projects/                       Lista de proyectos con buscador y paginación
│   ├── projects-detail/                Detalle del proyecto y usuarios asignados
│   ├── modal-create-project/           Modal para crear y editar proyectos
│   ├── modal-assign-users-projects/    Modal para asignar varios usuarios a la vez
│   └── pages.routes.ts                 Rutas /page/users, /page/projects y /page/projects/:id
├── services/
│   ├── alert/              Mensajes de éxito y error (snackbar)
│   ├── projects/           ProjectsService: todas las peticiones de proyectos
│   └── users/              UsersService: todas las peticiones de usuarios
└── shared/                 Componentes compartidos (breadcrumb) y enumeraciones (roles)
```

**Decisiones de diseño:**

- **Servicios separados de los componentes:** solo los servicios hacen peticiones HTTP; los componentes se encargan de la vista.
- **Un modal para crear y editar proyectos:** el formulario es el mismo, así que el modal entra en modo edición cuando recibe un proyecto. Usuarios tiene dos modales porque al crear se pide contraseña.
- **Signals:** Angular 22 funciona sin zone.js por defecto, así que el estado que llega del backend se guarda en `signal(...)` para que la vista se actualice sola.

## Configuración por ambientes

La URL del backend se define en los archivos de `src/environments` (propiedad `urlServicios`). Angular elige el archivo según la configuración de `angular.json`:

| Comando | Configuración | Archivo que usa |
| --- | --- | --- |
| `ng serve` | development | `environment.local.ts` |
| `ng build` | production | `environment.prod.ts` |
| `ng build --configuration qa` | qa | `environment.qa.ts` |

Por defecto todos apuntan a `http://localhost:3000`. Si el backend corre en otro puerto o servidor, cambia `urlServicios` en el archivo del ambiente que vayas a usar; para `ng serve`, es `environment.local.ts`.

## Construcción de la aplicación

```bash
npx ng build                       # producción
npx ng build --configuration qa    # QA
```

Los archivos generados quedan en la carpeta `dist/`.

## Solución de problemas

| Problema | Causa y solución |
| --- | --- |
| Al iniciar sesión aparece `Failed to fetch` | El backend no está corriendo o está en otro puerto. Ejecuta `npm run dev` en el backend y verifica que [http://localhost:3000/api/v1/projects/mine](http://localhost:3000/api/v1/projects/mine) responda con un mensaje JSON. |
| `Credenciales inválidas` con los usuarios de prueba | Falta cargar los datos: ejecuta `npm run seed` en el backend. |
| Las peticiones empiezan a fallar con 401 | El token venció (dura 1 hora): cierra sesión y vuelve a entrar. |
| `ng` no se reconoce como comando | Usa `npx ng serve`, o instala Angular CLI con `npm install -g @angular/cli`. |
| Imágenes o ícono de la pestaña desactualizados | El navegador los guardó en caché: recarga con Ctrl + F5. |

## Autoría

Desarrollado por **Julián Henao**.
