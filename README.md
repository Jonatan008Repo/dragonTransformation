# Juego Dragón (dragonTransformation)

Juego educativo inspirado en el clásico Snake, orientado a practicar transformaciones isométricas (rotación, reflexión y traslación) mediante una experiencia visual retro con pixel art.

## Resumen

Juego Dragón propone tres modos de interacción donde el jugador controla un dragón sobre una cuadrícula de 600x600 y registra su secuencia de movimientos en tiempo real.

## Características principales

- Interfaz retro estilo arcade con animaciones y efectos visuales.
- Tres modos de juego: Explorador, Sombra y Comer.
- Controles por botones para rotación, reflexión y avance.
- Historial de acciones ("Registro de vuelo") con contador dinámico.
- Renderizado dual en canvas:
	- Canvas base para objetos del juego.
	- Canvas de superposición para partículas, estrellas y efectos.
- Soporte para ejecución web estática y empaquetado de escritorio con Electron.

## Tecnologías

- HTML5 / CSS3
- JavaScript (jQuery)
- Bootstrap 3
- jCanvas
- SweetAlert2
- Electron (para distribución de escritorio)
- electron-builder (empaquetado)

## Requisitos

### Para ejecución web (modo estático)

- Navegador moderno (Chrome, Edge, Firefox, Safari)

### Para ejecución de escritorio y build

- Node.js 18+
- npm 9+

## Ejecución local

### Opción 1: Web estática (sin instalación)

Abrir directamente el archivo:

- public/index.html

O servir la carpeta public con un servidor estático:

```bash
npx serve public
```

```bash
python -m http.server 8080 --directory public
```

### Opción 2: Escritorio con Electron

```bash
npm install
npm start
```

## Build para distribución

```bash
# Windows (instalador NSIS)
npm run build:win

# macOS (DMG)
npm run build:mac
```

Los artefactos se generan en la carpeta dist.

## Modos de juego

| Modo | Descripción |
| --- | --- |
| Explorador | Movimiento libre con controles completos sobre la cuadrícula. |
| Sombra | Debes reproducir la orientación/posición objetivo mostrada como referencia. |
| Comer | Modo tipo snake: avance continuo, recolección de cacao y crecimiento con huevos. |

## Controles

- Rotar a la izquierda
- Rotar a la derecha
- Avanzar
- Invertir verticalmente
- Invertir horizontalmente

## Estructura del proyecto

```text
dragonTransformation/
├─ main.js
├─ main_test.js
├─ package.json
├─ README.md
├─ README-STEAM.md
└─ public/
	 ├─ index.html
	 ├─ bootstrap/
	 │  ├─ css/
	 │  └─ js/
	 ├─ images/
	 ├─ src/
	 └─ sweetalert/
```

## Publicación en Steam

La guía operativa de empaquetado y publicación está documentada en README-STEAM.md.

## Estado del proyecto

- No hay pipeline de CI configurado.
- No hay linter configurado.
- No hay suite de tests automatizados.

## Autor

Jonatan Vergara Escobar

## Licencia

ISC
