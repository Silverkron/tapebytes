<!-- Language: es -->

Source: https://tapebytes.lucasciacca.com/es/guide/

Almacenamiento en casete: guía y capacidad — TapeBytes

Aprende a grabar y recuperar archivos en casete, calcula la capacidad de cintas C60 y C90 y compara FSK con DQPSK estéreo experimental.

MANUAL / ANTES DE GRABAR

# Cómo guardar datos en cintas de casete

[Lee las guías técnicas en inglés](https://tapebytes.lucasciacca.com/guide/)

## Tu primera conversión completa de ida y vuelta

- Elige archivos, modulación y redundancia en Codificar. La referencia derecha está activada por defecto.
- Genera el WAV estéreo: datos a la izquierda, referencia de 3 kHz a la derecha. La introducción hablada es opcional.
- En Estudio, usa el WAV generado o abre uno guardado. Calibra el nivel, pulsa REC en la pletina e inicia la cuenta atrás.
- En Decodificar, captura ambos canales o abre el WAV grabado. Ajusta el modo de canales según la grabación y descarga los archivos después de verificarlos.

### Formatos de grabación FSK y 4-FSK

TapeBytes lee TVFSK001/002 y TVBLK003–005. El modo de datos estéreo utiliza ambos canales. TVBLK005 cruza las últimas copias cuando acorta la grabación. Cada archivo y cada paquete recuperado deben superar las comprobaciones de integridad.

Referencia activada: datos a la izquierda, referencia de 3 kHz a la derecha. Desactívala para usar ambos canales para datos. Con dos copias, los bloques se cruzan entre canales en momentos distintos; la capacidad es similar a un canal de datos.

Entrada mono: conecta un canal aislado, nunca la suma I + D. Los datos estéreo ×1 necesitan ambos canales; con ×2 cada canal completo contiene todos los bloques. La corrección por referencia requiere estéreo. Puedes leer el canal izquierdo desactivando la corrección. El nuevo modo de datos estéreo aún requiere pruebas en la pletina.

### Procesamiento local

Los archivos y el audio se quedan en esta pestaña. Sin cuentas ni subidas de archivos a servidores. El sitio integra Google Tag Manager. Los permisos de los dispositivos de audio solo se solicitan al usar esos controles. La entrada de audio requiere un navegador compatible y HTTPS o localhost.

## Recuperar archivos cuando varía la velocidad de la cinta

La referencia independiente de 3 kHz ayuda a seguir la velocidad de la cinta. Sin ella, el decodificador FSK puede releer bloques perdidos con sincronización adaptativa, probar fases de inicio cercanas y buscar las cabeceras que faltan.

### Limitaciones prácticas

Las velocidades de datos más altas requieren una señal más limpia. La saturación y las caídas de señal pueden dañar todas las copias de un bloque. Verifica una grabación de tu pletina antes de confiar en ella.

### Revisa las conexiones

Mantén separados los canales izquierdo y derecho. Iguala las frecuencias de muestreo de entrada y salida y evita mezclar la monitorización directa con la reproducción. En Fast Track Pro, ajusta Mix a PB al grabar.

### ¿Chasquidos o falta de referencia?

Los chasquidos pueden deberse a la frecuencia de muestreo configurada en la interfaz de audio, especialmente si la entrada, la salida y el motor de audio del navegador no coinciden. En macOS, abre Configuración de Audio MIDI, selecciona la interfaz y configura entrada y salida a 48.000 Hz (48 kHz), la frecuencia que TapeBytes usa para los WAV. Después desactiva y activa la entrada en TapeBytes para recrear la conexión. Este ajuste es distinto de la frecuencia del tono de referencia (3 kHz). Si persiste, revisa niveles, conexiones y controladores y compara una captura con Audacity. La referencia no puede restaurar muestras de audio perdidas.

### Movimiento y accesibilidad

Las animaciones siguen el progreso real. Los medidores usan la señal de audio. El movimiento reducido desactiva la animación decorativa; las pestañas ocultas detienen las actualizaciones visuales.

La introducción indica el sitio de recuperación: tapebytes.lucasciacca.com. Inclúyela para poder identificar la grabación en el futuro.

## ¿Cuántos datos caben en un casete?

Un casete C60 tiene 30 minutos por cara y un C90 tiene 45. En una C90 con 4-FSK a 2.400 bit/s por canal y datos en ambos canales, caben unos 1,19 MB por cara con una copia o 595 kB con dos. Los metadatos y la introducción hablada reducen el espacio. Usa la estimación de Codificar para tus archivos.

[Estimar capacidad en Codificar](https://tapebytes.lucasciacca.com/es/encode/)

## ¿Qué equipo necesito?

Un grabador de casete estéreo con entrada y salida de línea, cables adecuados y un ordenador con entrada y salida de audio estéreo. Puedes utilizar una interfaz USB. Para comprobar el software, genera un WAV y verifícalo en Decodificar antes de grabar una cinta.

## ¿Puedo decodificar cualquier grabación en casete?

TapeBytes lee su propio formato de datos y las versiones anteriores compatibles. No es un decodificador genérico para cintas Commodore, ZX Spectrum o Kansas City Standard, ni una herramienta para digitalizar música. Empieza con un archivo pequeño y comprueba la grabación y recuperación completas con tu equipo.

## DQPSK estéreo experimental para C60

DQPSK ofrece 4.800 o 6.000 bit/s por canal. A 6.000 bit/s, el cálculo de software estima unos 4,28 MB de datos empaquetados en ambas caras de una C60 nominal. Usa pilotos de sincronización y corrección Reed–Solomon. Verifica la capacidad y la recuperación con tu equipo.

En Codificar, abre el prototipo C60 y prepara los archivos. Graba cada WAV descargado en su cara e importa las capturas en Decodificar en cualquier orden. Los archivos están disponibles tras verificar el paquete completo.

[Abre el decodificador de audio de casete](https://tapebytes.lucasciacca.com/es/decode/)
[Consulta la documentación técnica en inglés](https://github.com/Silverkron/tapebytes/blob/main/docs/README.md)
