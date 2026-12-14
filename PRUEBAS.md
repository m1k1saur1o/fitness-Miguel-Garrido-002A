# Cómo probar Fitness App

## Preparación

```bash
npm install
npx cypress install
```

## Prueba manual

1. Ejecuta `npm run dev`.
2. Abre <http://localhost:5173>.
3. Inicia sesión:
   - Usuario: `admin`
   - Contraseña: `123456`

## Pruebas unitarias

```bash
npm test
```

Muestra la cobertura y falla si baja del 70 %. Reporte: `coverage/index.html`.

## Pruebas E2E

Detén `npm run dev` y ejecuta:

```bash
npm run test:e2e
```

Para verlas en el navegador: `npm run test:e2e:open`.
