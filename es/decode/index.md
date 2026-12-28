<!-- Language: es -->

Source: https://tapebytes.lucasciacca.com/es/decode/

Recuperar archivos de casete o WAV — TapeBytes

Recupera archivos desde un WAV grabado o una entrada estéreo. TapeBytes sigue las variaciones de velocidad y verifica los archivos con CRC32 y SHA-256.

03 / DE AUDIO A ARCHIVOS

# Recupera archivos del audio de casete.

Abre un WAV o captura el sonido mientras la pletina reproduce la cinta. TapeBytes comprueba los archivos antes de la descarga.

✓ Todo en tu dispositivo CRC32 + SHA-256

Entrada de audio

Si no aparece el dispositivo, pulsa Actualizar y permite el acceso al micrófono.

Playback

Elige una entrada y activa el monitor. La captura se inicia por separado.

Canales de audio Estéreo

Mono

TapeBytes propone Mono o Estéreo según los canales del dispositivo. Puedes cambiar la opción e indicar si grabaste un tono de referencia.

Tono de referencia

Los datos van a la izquierda. El tono continuo de la derecha ayuda a seguir la velocidad de la cinta. Para usar los dos canales para datos, desactiva el tono de referencia.

Conexiones y funcionamiento

Para Mono, usa una sola pista aislada. Con una copia de datos en estéreo necesitas ambas pistas. Con dos, una pista completa puede bastar si todos sus bloques se leen. Para usar el tono de referencia, conserva los dos canales.

01 / ENTRADA DE CINTA

## Desde tu pletina

STEREO / PCM

L · Datos −∞ dBFS

Espectro de frecuencias 0 — 8 kHz

R · Referencia −∞ dBFS

Espectro de frecuencias 0 — 8 kHz

R · Referencia Frecuencia de referencia medida — Hz

Activa la entrada para medir la referencia.

Auto stop

ⓘ

Tras detectar una señal, TapeBytes espera a que todos los canales permanezcan en silencio durante el tiempo elegido. Entonces detiene la captura y decodifica. Si el ruido impide que se detenga, para la captura manualmente.

Espera sin señal

El permiso de audio se solicita cuando hace falta. La captura continúa hasta detenerla y usa memoria del navegador.

O / ARCHIVO WAV

## Desde un archivo de audio

Elige el WAV generado por TapeBytes o el que has capturado de la pletina.

Elige un archivo WAV Detección automática del perfil · canales de audio separados

Usa este botón para comprobar el último WAV de Codificación antes de grabarlo en cinta.

## Verificados antes de descargar

TapeBytes comprueba los fragmentos que lee del audio y el contenido de los archivos reconstruidos. Si se completan las comprobaciones, aquí puedes descargarlos.

✓ CRC32 + SHA-256

Ajustes de recuperación y detalles del formato

Para capturar en estéreo, conecta el canal izquierdo a la entrada 1 y el derecho a la 2. TapeBytes guarda ambos si el dispositivo los entrega por separado. La escucha de control reproduce el izquierdo.

Deja activado el tono de referencia si lo grabaste en el canal derecho. Desactívalo para una grabación mono o de datos en estéreo.

Verificar entrada y filtros

Acerca de Playback

Escucha por la salida predeterminada. Desactivado por defecto; usa auriculares con un micrófono. Se apaga al salir.

Mantén separados los canales izquierdo y derecho. Iguala las frecuencias de muestreo de entrada y salida y evita mezclar la monitorización directa con la reproducción. En Fast Track Pro, ajusta Mix a PB al grabar.

Corregir automáticamente la desviación constante de velocidad

El tono inicial ayuda a corregir una diferencia media de velocidad. En pruebas de software, la corrección funcionó hasta ±5 %. Si faltan fragmentos FSK, TapeBytes puede seguir los tonos de datos y volver a intentarlo.

El tono inicial ayuda a medir la diferencia media de velocidad. Si faltan fragmentos, TapeBytes puede cambiar el punto de lectura de los tonos y volver a intentarlo.

Archivos recuperados VERIFICADO
