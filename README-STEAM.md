# Juego Dragón — Guía de empaquetado y publicación en Steam

## Desarrollo local

```bash
# Instalar dependencias (solo la primera vez)
npm install

# Ejecutar el juego en Electron (modo desarrollo)
npm start
```

## Generar el ejecutable

```bash
# Windows (.exe instalador NSIS)
npm run build:win

# macOS (.dmg)
npm run build:mac
```

El ejecutable generado se encuentra en:
```
dist/
└── Juego Dragón Setup 1.0.0.exe   ← instalador para Windows
```

---

## Checklist de assets necesarios para Steam

Antes de subir a Steam, asegúrate de tener listos:

- [ ] **Ícono de la app** (`assets/icon.ico`, 256×256 px) — para el ejecutable de Windows
- [ ] **Cápsula principal** (460×215 px) — imagen de portada en la tienda
- [ ] **Cápsula pequeña** (231×87 px)
- [ ] **Cápsula grande** (616×353 px)
- [ ] **Header capsule** (460×215 px)
- [ ] **Screenshots** — mínimo 5, resolución recomendada 1280×720 o superior
- [ ] **Tráiler o GIF** (opcional pero recomendado)
- [ ] **Descripción corta** (máx. 300 caracteres)
- [ ] **Descripción larga** en HTML (sin límite, soporta formato básico)
- [ ] **Etiquetas / categorías** del juego
- [ ] **Formulario fiscal W-8BEN** (para distribuidores fuera de EE. UU.)

---

## Pasos para publicar en Steam

1. Registrarse en [Steamworks](https://partner.steamgames.com/)
2. Pagar la **App Fee de $100 USD** (se recupera al alcanzar $1,000 en ventas)
3. Crear la página de la tienda con screenshots, descripción y categorías
4. Subir el `.exe` generado como build del juego en Steamworks > SteamPipe
5. Llenar el formulario fiscal **W-8BEN** en la sección de pagos
6. Enviar la página a revisión (tarda entre 1 y 5 días hábiles)
7. Una vez aprobado, establecer la fecha de lanzamiento y publicar
