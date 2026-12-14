# Fitness App

Aplicación web para consultar entrenamientos y organizarlos en planes propios.
Está hecha con React, Vite y JavaScript. No necesita backend: MSW simula una API
REST y una API GraphQL.

## Requisitos

- Node.js 22.18 o superior de la versión 22, o 24.11 en adelante
- npm

## Instalación

```bash
npm install
npx cypress install
```

El segundo comando descarga el binario de Cypress. Es necesario si tu versión de
npm bloquea los scripts de instalación de las dependencias; si ya está
instalado, no hace nada.

## Ejecutar la aplicación

```bash
npm run dev
```

Abre <http://localhost:5173> e inicia sesión con:

| Usuario | Contraseña |
| ------- | ---------- |
| `admin` | `123456`   |

El puerto 5173 debe estar libre.

## Pruebas

| Comando                 | Qué hace                                                        |
| ----------------------- | --------------------------------------------------------------- |
| `npm test`              | Pruebas unitarias con Jest, con reporte y umbrales de cobertura |
| `npm run test:watch`    | Pruebas unitarias en modo interactivo, sin cobertura            |
| `npm run test:e2e`      | Inicia la aplicación y ejecuta las pruebas de Cypress           |
| `npm run test:e2e:open` | Inicia la aplicación y abre la interfaz de Cypress              |

Si la aplicación ya está en marcha, usa `npm run cypress:run` o
`npm run cypress:open`.

`npm test` falla si la cobertura de statements, functions o lines baja del 70 %.
El reporte navegable queda en `coverage/index.html`. Se mide todo `src/`, salvo
los propios archivos de prueba.

## Otros comandos

| Comando           | Qué hace                             |
| ----------------- | ------------------------------------ |
| `npm run lint`    | Revisa el código con Oxlint          |
| `npm run build`   | Genera la versión optimizada (`dist`) |
| `npm run preview` | Sirve la versión optimizada          |

## Estructura

```text
src/
├── components/   Piezas de interfaz reutilizables
├── context/      Sesión del usuario
├── hooks/        Carga de datos: espera, error y reintento
├── mocks/        Datos y handlers de MSW, para navegador y pruebas
├── pages/        Una página por ruta, junto a sus pruebas
├── services/     Acceso a REST, GraphQL, sesión y planes
├── styles/       Estilos globales
├── test/         Configuración y utilidades de Jest
└── utils/        Formato, cálculos y almacenamiento local
cypress/
├── e2e/          Pruebas de extremo a extremo
└── support/      Comandos propios de Cypress
```

## Rutas

| Ruta            | Pantalla                    |
| --------------- | --------------------------- |
| `/login`        | Inicio de sesión            |
| `/dashboard`    | Catálogo de entrenamientos  |
| `/workouts/:id` | Detalle de un entrenamiento |
| `/plans`        | Planes creados              |
| `/plans/new`    | Creación de un plan         |

Todas, excepto `/login`, requieren haber iniciado sesión.

## APIs simuladas

- `GET /api/workouts`: catálogo de entrenamientos.
- `POST /graphql`, operación `GetWorkoutDetails`: detalle de un entrenamiento.

Ambas leen de `src/mocks/data.js`, y los handlers están en
`src/mocks/handlers.js`. MSW también se inicia en la versión optimizada porque es
el único backend; para conectar una API real, elimina `enableMocking` de
`src/main.jsx`.

Al actualizar MSW, regenera su worker con `npx msw init public`.

## Datos guardados

La sesión y los planes se guardan en `localStorage`, por lo que solo existen en
el navegador donde se crearon. El inicio de sesión es una simulación y no ofrece
seguridad real.
