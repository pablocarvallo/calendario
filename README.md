# Calendario Chile y CEPAL

Calendario diario para el iPhone con el estilo de una hoja de calendario de taco. Muestra la fecha del día con un número grande, indica si es feriado de Chile, de la CEPAL o de ambos, y debajo lista los eventos del calendario Casa con su hora; los días hábiles no llevan etiqueta y los domingos se muestran en rojo. Abajo aparecen el día anterior y el siguiente con su estado, y el ícono de calendario abre los meses de cada año cargado para consultar cualquier fecha.

## Uso

- Toca el día anterior o el siguiente, o desliza la hoja hacia los lados, para cambiar de día.
- El botón **Hoy** vuelve a la fecha actual.
- El ícono de calendario muestra el año; toca un mes para ver sus días y la lista de feriados, y toca un día para ir a esa fecha.

## Eventos del calendario Casa

Bajo la fecha aparecen los eventos del calendario **Casa** del iPhone, con su hora (los de todo el día van primero). En la vista de un mes, los días con eventos llevan un punto verde. La app no lee el calendario del iPhone directamente: el calendario se publica en iCloud y la función [domesticas-api](https://github.com/pablocarvallo/api) (`/api/calendario`) lo lee, despliega las repeticiones y entrega los eventos con la hora de Chile. El link del calendario queda solo en el repositorio privado de datos (`calendario.json`); en el iPhone se guardan la llave y la última copia de los eventos, que se muestra sin conexión.

Para conectarlo (una vez):

1. En el iPhone: **Calendario → Calendarios → ⓘ junto a Casa → Calendario público → Compartir link → Copiar**. Si la opción no aparece, el calendario es de otra cuenta y debe publicarlo su dueño.
2. En GitHub: **pablocarvallo/datos → Actions → Llaves → Run workflow**, acción `crear`, tipo `dispositivo`. El código aparece en el resumen y vale 15 minutos.
3. En la app: **Conectar calendario Casa**, pegar el código y el link, y tocar **Conectar**.

Los eventos se vuelven a leer al abrir la app (la función guarda una copia de 5 minutos). En la vista del año, la tarjeta **Calendario Casa** permite **Actualizar** al momento o **Desconectar** (borra el link guardado y la llave de este iPhone; para dejar de publicar el calendario, apaga **Calendario público** en el iPhone).

## Colores

| Color | Significado |
|---|---|
| Rojo | Domingos y feriados de Chile |
| Ámbar | Feriado de la CEPAL |
| Rojo con sombra ámbar | Feriado de Chile y de la CEPAL |
| Verde | Eventos del calendario Casa |

## Instalar en el iPhone

1. Publica el repositorio como sitio estático (Vercel o GitHub Pages; no requiere compilación).
2. Abre la dirección en Safari.
3. Toca **Compartir → Agregar a inicio**.

## Widget para iPhone

iOS no permite widgets para apps web, así que el widget usa la app gratuita **Scriptable**. Hay tamaños pequeño, mediano y grande para la pantalla de inicio, y circular, rectangular y en línea para la pantalla bloqueada. Al tocarlo se abre el calendario en Safari.

1. Instala **Scriptable** desde la App Store.
2. Abre en Safari [el código del widget](https://raw.githubusercontent.com/pablocarvallo/calendario/main/widget/calendario-widget.js), selecciona todo el texto y cópialo.
3. En Scriptable, toca **+**, pega el código y, arriba, cambia el nombre del script a **Calendario**. Toca **▶** para ver una vista previa.
4. En la pantalla de inicio, mantén presionado un espacio vacío, toca **Editar → Agregar widget**, busca **Scriptable**, elige el tamaño y toca **Agregar widget**.
5. Mantén presionado el widget nuevo, toca **Editar widget** y en **Script** elige **Calendario**.

Para la pantalla bloqueada: mantenla presionada, toca **Personalizar → Pantalla bloqueada**, agrega un widget de Scriptable y elige el script **Calendario**.

El widget se actualiza solo cada medianoche. Si publicas la app en otra dirección (por ejemplo, Vercel), cambia la línea `APP_URL` al comienzo del script.

## Agregar o cambiar feriados

Hay feriados cargados para 2026 y 2027. Están agrupados por año en el objeto `FERIADOS`, con el formato `"MM-DD": "Nombre"`, en dos archivos: `index.html` (la app) y `widget/calendario-widget.js` (el widget).

Para agregar un año, copia el bloque completo de un año, cambia el número del año y escribe sus fechas en `chile` y en `cepal`. La app y el widget toman los años nuevos automáticamente. Después de cambiar el widget, vuelve a copiarlo en Scriptable.

