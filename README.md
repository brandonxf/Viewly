# Viewly

**Mira tu página web en varios dispositivos a la vez**, sin abrir las herramientas del navegador ni cambiar el tamaño de la ventana una y otra vez.

Pegas la dirección de tu proyecto y Viewly la muestra al mismo tiempo en un teléfono, una tablet y un computador, cada uno con su tamaño real. Cuando guardas un cambio en tu editor, todas las pantallas se actualizan solas.

![Viewly mostrando un mismo sitio en iPhone, iPad y laptop](docs/img/vista-general.jpg)

## Para qué sirve

- Comprobar de un vistazo cómo se ve tu diseño en pantallas pequeñas, medianas y grandes.
- Encontrar el punto exacto donde tu diseño se rompe.
- Ver cómo queda en un teléfono de verdad, con su notch, su isla dinámica o su cámara.
- Sacar capturas de cada pantalla para mostrarlas o compartirlas.

Viewly no modifica tu proyecto ni guarda tu código: solo lo muestra.

## Antes de empezar

Necesitas tener tu proyecto funcionando en tu computador (por ejemplo en `http://localhost:3000`) y [Node.js](https://nodejs.org) instalado para abrir Viewly.

### Abrir Viewly (la primera vez)

1. Descarga esta carpeta y ábrela en una terminal.
2. Escribe `npm install` y presiona Enter. Solo hace falta una vez.
3. Escribe `npm run dev` y presiona Enter.
4. Abre en tu navegador la dirección que aparece (normalmente `http://localhost:5173`).

Las siguientes veces solo repite el paso 3 y el 4.

> **Si tu proyecto usa el puerto 5173**, abre Viewly en otro puerto para que no choquen: `npm run dev -- --port 4000`.

## Cómo se usa

### 1. Escribe la dirección de tu proyecto

En la barra de arriba escribe la dirección de tu proyecto y pulsa **Abrir**. Puedes escribirla completa (`http://localhost:3000`), corta (`localhost:3000`) o solo el número del puerto (`3000`). Si no sabes cuál es, Viewly te propone los que detecta encendidos.

### 2. Elige los dispositivos

En el panel de la izquierda marca los dispositivos que quieres ver. Cada teléfono se dibuja como es en la realidad:

![Cinco teléfonos con sus distintos recortes de pantalla](docs/img/telefonos.jpg)

| Dispositivo | Cómo se ve |
|---|---|
| iPhone SE | Con botón de inicio y marcos gruesos |
| iPhone 14 | Con notch |
| iPhone 14 Pro y 15 Pro Max | Con isla dinámica |
| Galaxy S23 y S23 Ultra | Con punto de cámara |
| Pixel 7 | Con punto de cámara |
| iPad | Tablet |
| Laptop y Desktop | Pantallas de computador |

### 3. Ajusta lo que ves

- **Zoom:** *Ajustar* hace que todo quepa en pantalla. También puedes elegir 25 %, 50 %, 75 % o 100 %.
- **Rotar:** el botón de flechas de cada dispositivo lo pone en horizontal. El recorte de la cámara se mueve con él.
- **Recargar:** vuelve a cargar todas las pantallas.
- **Ancho libre:** marca *Frame con slider* y arrastra para cambiar el ancho de una pantalla entre 280 y 1920 px. Sirve para ver en qué punto se rompe tu diseño.
- **Dispositivo propio:** en *Añadir dispositivo* escribe un nombre, un ancho y un alto. Queda guardado para la próxima vez.
- **Captura:** el botón de cámara de cada dispositivo guarda una imagen de esa pantalla. El navegador te pedirá compartir la pestaña; funciona mejor en Chrome.

Viewly recuerda tu última dirección, el zoom y los dispositivos que elegiste.

### 4. Pruébalo en un teléfono real

El botón del código QR (arriba a la derecha) genera un QR que abres con la cámara de tu teléfono.

![Ventana con el código QR para abrir el proyecto en un teléfono](docs/img/qr.jpg)

Tu teléfono y tu computador deben estar en la misma red wifi. Ten en cuenta que `localhost` en el teléfono apunta al propio teléfono, no a tu computador: cambia `localhost` por la dirección de tu computador en la red (por ejemplo `http://192.168.1.20:3000`). Tu proyecto también debe estar abierto a la red; en Vite se hace arrancándolo con `--host`.

## Atajos de teclado

| Tecla | Qué hace |
|---|---|
| `R` | Recargar todas las pantallas |
| `F` | Ajustar el zoom para que todo quepa |

No funcionan mientras escribes en un campo.

## Opcional: mover todas las pantallas a la vez

Con la opción **Sync** activada, si haces scroll o cambias de página en una pantalla, las demás te siguen. Para que funcione hay que añadir una línea a tu proyecto, antes de cerrar la etiqueta `</body>`:

```html
<script src="http://localhost:5173/sync.js"></script>
```

Cambia `5173` por el puerto donde abriste Viewly. Con esa línea, las barras de scroll de las pantallas se ocultan para que no ensucien la vista. Sin ella, Sync simplemente no hace nada, y todo lo demás funciona igual. Acuérdate de quitarla antes de publicar tu proyecto.

## Si algo no funciona

**Una pantalla sale en blanco o no carga.** Es la duda más común; revisa estas tres causas:

1. Tu proyecto no está encendido. Arráncalo y pulsa **Recargar**.
2. Tu sitio no permite que lo muestren dentro de otra página (usa `X-Frame-Options` o `frame-ancestors`). En ese caso no se puede ver en Viewly.
3. Estás en Safari y tu proyecto está en `http://localhost`. Safari puede bloquearlo; prueba en Chrome o Firefox.

El icono **?** de la barra de arriba muestra esta misma ayuda dentro de la aplicación.

**La captura no se guarda.** Tu navegador no permitió compartir la pestaña o no lo soporta. Usa la captura de tu sistema o prueba en Chrome.

## Lo que Viewly no hace

Viewly muestra tu página con el tamaño de cada dispositivo, pero no es un teléfono de verdad:

- No simula los toques con el dedo.
- No cambia el navegador que "ve" tu sitio, así que no sirve para probar cosas que dependen del tipo de dispositivo detectado.
- La altura de pantalla completa (`100vh`) puede comportarse distinto a un navegador móvil real, que esconde y muestra su barra al hacer scroll.

Para una prueba final, usa el código QR en un teléfono real.
