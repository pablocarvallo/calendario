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

Muestra la fecha y los feriados, y bajo la fecha lo que viene en el calendario **Casa** del iPhone, con su hora: lo que queda de hoy y los eventos de los próximos 30 días, agrupados por día (**Hoy**, **Mañana**, **Vie 11**…). No muestra días pasados ni eventos que ya terminaron, y un evento de varios días aparece una sola vez. Los lee directo del calendario del iPhone, así que no necesita el link público ni la llave. Según el tamaño:

| Tamaño | Con eventos próximos |
|---|---|
| Pequeño | Número y mes arriba; debajo, el próximo día con eventos |
| Mediano | Hoja del día a la izquierda; a la derecha, los próximos días con sus eventos |
| Grande | Hoja del día y debajo los próximos días con sus eventos (la hoja se achica si así caben más) |
| Más alto (tamaños nuevos de iOS) | Igual que el grande, con más días |
| Circular | Cuántos eventos quedan hoy (si no es feriado) |
| Rectangular | Fecha y los dos próximos eventos, con su día |
| En línea | Fecha y el próximo evento, con su día |

Sin eventos en los próximos 30 días, el widget muestra el próximo feriado y el día siguiente.

1. Instala **Scriptable** desde la App Store.
2. Abre en Safari [el código del widget](https://raw.githubusercontent.com/pablocarvallo/calendario/main/widget/calendario-widget.js), selecciona todo el texto y cópialo.
3. En Scriptable, toca **+**, pega el código y, arriba, cambia el nombre del script a **Calendario**. Toca **▶** para ver una vista previa: la primera vez Scriptable pide acceso a los calendarios; tócalo en **Permitir acceso total** (sin ese permiso el widget muestra solo los feriados).
4. En la pantalla de inicio, mantén presionado un espacio vacío, toca **Editar → Agregar widget**, busca **Scriptable**, elige el tamaño y toca **Agregar widget**.
5. Mantén presionado el widget nuevo, toca **Editar widget** y en **Script** elige **Calendario**.

Para la pantalla bloqueada: mantenla presionada, toca **Personalizar → Pantalla bloqueada**, agrega un widget de Scriptable y elige el script **Calendario**.

Si ya tenías el widget, basta con reemplazar el código del script **Calendario** en Scriptable (pasos 2 y 3) y tocar **▶** una vez para dar el permiso.

Para mostrar otros calendarios, en **Editar widget → Parameter** escribe sus nombres separados por comas (por ejemplo `Casa, Trabajo`); vacío equivale a `Casa`.

El widget pide actualizarse a medianoche, al empezar o terminar cada evento de hoy y a lo más cada media hora; iOS decide el momento exacto, así que un evento nuevo puede tardar unos minutos en aparecer. Si publicas la app en otra dirección (por ejemplo, Vercel), cambia la línea `APP_URL` al comienzo del script.

## Agregar o cambiar feriados

Hay feriados cargados para 2026 y 2027. Están agrupados por año en el objeto `FERIADOS`, con el formato `"MM-DD": "Nombre"`, en dos archivos: `index.html` (la app) y `widget/calendario-widget.js` (el widget).

Para agregar un año, copia el bloque completo de un año, cambia el número del año y escribe sus fechas en `chile` y en `cepal`. La app y el widget toman los años nuevos automáticamente. Después de cambiar el widget, vuelve a copiarlo en Scriptable.

