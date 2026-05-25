# Laboratorio de Color PMU

Mini quiz educativo para estudiar conceptos de **Colorimetría & Pigmentología para Micropigmentación de Cejas**.

La app funciona sin backend, guarda el progreso en `localStorage` y mantiene los datos del quiz en `src/data/quizData.ts` para que sea sencillo agregar o editar preguntas.

## Requisitos

- Node.js 18 o superior
- npm

## Instalar dependencias

```bash
npm install
```

## Correr localmente

```bash
npm run dev
```

Vite mostrará una URL local, normalmente `http://localhost:5173`.

## Crear build de producción

```bash
npm run build
```

El resultado queda en la carpeta `dist`.

## Previsualizar el build

```bash
npm run preview
```

## Desplegar en Vercel

1. Sube el proyecto a un repositorio.
2. Importa el repositorio en Vercel.
3. Usa la configuración automática de Vite:
   - Framework Preset: `Vite`
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Publica el proyecto.

## Editar preguntas

Abre `src/data/quizData.ts`. Cada módulo tiene esta estructura:

```ts
{
  id: 'luz',
  moduleNumber: 1,
  title: 'Ciencia de la luz',
  description: '...',
  questions: [
    {
      id: 'luz-1',
      question: '...',
      options: ['...', '...', '...', '...'],
      correctAnswer: 1,
      explanation: '...'
    }
  ]
}
```

`correctAnswer` usa índice base cero: `0` es la primera opción, `1` la segunda, y así sucesivamente.

## Nota educativa

Esta herramienta es un complemento de estudio. No diagnostica casos reales, no reemplaza formación práctica ni ofrece recomendaciones médicas o clínicas personalizadas.
