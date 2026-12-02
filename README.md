# Palabras Encadenadas

Trabajo Final Integrador de **UIs** — juego de palabras encadenadas hecho con **React + TypeScript + Vite**.

Forma la cadena más larga posible de palabras válidas antes de que se termine el tiempo.

## Reglas

- La primera palabra puede ser cualquiera del diccionario español.
- Cada palabra siguiente debe:
  - existir en el diccionario,
  - no haber sido usada antes en la partida,
  - empezar con la última letra de la palabra anterior.
- Cada letra de una palabra válida vale **1 punto**.
- Cada turno dura **15 segundos**: el contador arranca con la primera palabra y se reinicia con cada palabra válida. Si llega a 0, la partida termina.
- Las palabras inválidas no se agregan a la cadena ni reinician el contador, y se informa el motivo (no existe, ya fue utilizada o no respeta la cadena).

Ejemplo: `casa` → `árbol` → `luna` = 4 + 5 + 4 = **13 puntos**.

## Cómo descargar e instalar

Requisitos: [Node.js](https://nodejs.org/) 20 o superior y npm.

Se debe ejecutar en la terminal:

```bash
git clone https://github.com/ruben-monteros/unq-ui-ruben-monteros-trabajo-final.git
cd unq-ui-ruben-monteros-trabajo-final
npm install
```

## Cómo ejecutarlo localmente

```bash
npm run dev
```

Vite muestra la URL en la terminal (por defecto `http://localhost:5173`). Abrala en el navegador para jugar.
