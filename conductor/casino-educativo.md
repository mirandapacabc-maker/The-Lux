# Plan: Casino Educativo de Probabilidad

Este proyecto consiste en una aplicación web interactiva que utiliza la estética de un casino para enseñar conceptos fundamentales de probabilidad y desmentir mitos comunes.

## Objetivo
Desarrollar 8 minijuegos funcionales con HTML, CSS y JavaScript puro, enfocados en la educación probabilística con animaciones y una interfaz visual atractiva.

## Estructura del Proyecto
```text
/
├── index.html              # Menú principal (Dashboard)
├── css/
│   ├── style.css           # Estilos globales y del casino
│   └── games.css           # Estilos específicos de los minijuegos
├── js/
│   ├── ui.js               # Utilidades de UI (sonidos simulados, efectos visuales)
│   ├── main.js             # Lógica global (navegación, balance global si aplica)
│   └── games/
│       ├── juego1.js       # Falacia del jugador
│       ├── juego2.js       # Ruleta de casino
│       ├── juego3.js       # Carta que nunca sale
│       ├── juego4.js       # Contagio
│       ├── juego5.js       # Intentos y suerte
│       ├── juego6.js       # Loot boxes
│       ├── juego7.js       # Predicción de números
│       └── juego8.js       # Tragamonedas
└── juegos/
    ├── juego1.html
    ├── juego2.html
    ├── juego3.html
    ├── juego4.html
    ├── juego5.html
    ├── juego6.html
    ├── juego7.html
    └── juego8.html
```

## Estética Visual (Casino Real)
- **Paleta de Colores**: Fondo oscuro (#0b0d17), verde fieltro (#1a472a), dorado metálico (#d4af37), rojo neón (#ff0000).
- **Tipografía**: Fuentes tipo "Serif" elegantes para títulos y "Monospace" para números/datos.
- **Efectos**: Sombras brillantes (box-shadow neon), transiciones suaves, animaciones de rotación y rebote.

## Detalle de los Minijuegos

### 1. Falacia del Jugador (Moneda)
- **Mecánica**: Lanzar una moneda (animación CSS flip).
- **Educación**: Mostrar cómo tras 10 "caras" seguidas, la probabilidad de "cruz" sigue siendo 50%. Historial en tiempo real.

### 2. Ruleta de Casino (Ventaja de la Casa)
- **Mecánica**: Ruleta europea con el 0 verde.
- **Educación**: Simular 1000 giros automáticos para demostrar cómo el 0 inclina la balanza hacia la casa a largo plazo.

### 3. Carta que nunca sale (20 cartas)
- **Mecánica**: El usuario elige una carta. Se barajan y muestran frecuencias.
- **Educación**: Desmentir que una carta tiene "más probabilidad" de salir por no haber salido antes.

### 4. Contagio (Simulación)
- **Mecánica**: Puntos moviéndose en un área que se infectan al chocar según una probabilidad ajustable.
- **Educación**: Cómo pequeñas variaciones en la probabilidad cambian drásticamente el resultado final.

### 5. Intentos y Suerte (5%)
- **Mecánica**: Un botón de "Probar suerte".
- **Educación**: Ver cuántos intentos reales se necesitan para ganar algo con un 5% de probabilidad (a veces más de 20, a veces menos).

### 6. Loot Boxes (Gacha)
- **Mecánica**: Abrir cofres con animaciones de "brillo" según rareza.
- **Educación**: Mostrar el costo real vs. el valor obtenido. Estadísticas acumuladas de "pulls".

### 7. Predicción de Números (1-10)
- **Mecánica**: El usuario predice un número. La máquina genera uno.
- **Educación**: Comparar la intuición humana (patrones) vs. la aleatoriedad pura de la máquina.

### 8. Tragamonedas (Near Miss)
- **Mecánica**: 3 rodillos. Animación de frenado.
- **Educación**: Mostrar cómo se programa el "casi gano" (dos iguales y el tercero justo al lado) para incentivar el juego.

## Pasos de Implementación
1. **Fase 1**: Crear la estructura de carpetas y el `index.html` con el diseño de "Lobby de Casino".
2. **Fase 2**: Desarrollar el sistema de estilos base (CSS) para que todos los juegos se vean consistentes.
3. **Fase 3**: Implementar los minijuegos uno por uno (HTML + JS específico).
4. **Fase 4**: Añadir las explicaciones didácticas y conclusiones en cada página.
5. **Fase 5**: Pulir animaciones y efectos visuales finales.

## Verificación
- Probar que la navegación entre el menú y los juegos funcione correctamente.
- Asegurar que todos los juegos manejen correctamente el estado (reinicio, contadores).
- Verificar que las explicaciones educativas sean claras y visibles.
