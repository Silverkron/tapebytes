<!-- Language: es -->

Source: https://tapebytes.lucasciacca.com/es/guide/

Almacenamiento en casete: guía y capacidad — TapeBytes

Aprende a grabar y recuperar archivos en casete, calcula la capacidad de cintas C60 y C90 y compara FSK con DQPSK estéreo experimental.

MANUAL / ANTES DE GRABAR

# Cómo guardar datos en cintas de casete

## Guías técnicas

- [Cómo convierte TapeBytes un archivo en audio para casete](https://tapebytes.lucasciacca.com/es/guide/convertir-archivos-en-audio/) Sigue un archivo de texto hasta el WAV que puedes grabar en cinta. Prueba después a recuperar el contenido original.

- [Qué guardan WAV y PCM en el audio para casete](https://tapebytes.lucasciacca.com/es/guide/formato-wav-pcm/) Descubre qué significan 48 kHz y 16 bits y por qué el WAV de prueba ocupa más que el texto que contiene.

- [Cómo recuperar archivos de un WAV de casete](https://tapebytes.lucasciacca.com/es/guide/decodificar-wav-de-casete/) Prueba el WAV de ejemplo y descubre qué comprueba TapeBytes cuando recupera un archivo o detecta un bloque que falta.

- [¿Cuántos datos caben en un casete C60 o C90?](https://tapebytes.lucasciacca.com/es/guide/capacidad-de-datos-casete/) Calcula cuánto cabe por cara y compara el espacio que dejan los modos mono, estéreo y con dos copias.

- [Cómo funcionan FSK y 4-FSK en audio para casete](https://tapebytes.lucasciacca.com/es/guide/modulacion-fsk-4fsk/) Sigue una secuencia de bits y entiende cómo cuatro tonos permiten enviar datos más rápido que dos.

- [Cómo afecta la velocidad de la cinta a la recuperación](https://tapebytes.lucasciacca.com/es/guide/velocidad-de-cinta-wow-flutter/) Entiende por qué un pequeño cambio de velocidad puede perder datos y cómo TapeBytes intenta realinear los tonos.

- [Canales del casete: datos estéreo, referencia y mono](https://tapebytes.lucasciacca.com/es/guide/canales-estereo-referencia-mono/) Descubre qué señal lleva cada canal y cómo distinguir una pausa normal de un problema de conexión.

- [Cómo recupera y verifica TapeBytes los datos de un casete](https://tapebytes.lucasciacca.com/es/guide/copias-crc-reed-solomon/) Descubre cuándo ayuda otra copia, cómo se comprueba un archivo y cómo Reed–Solomon reconstruye bloques ausentes.

- [Qué es Reed–Solomon y cómo recupera datos perdidos](https://tapebytes.lucasciacca.com/es/guide/codigo-reed-solomon/) Entiende cómo la corrección Reed–Solomon recupera datos de redes, códigos QR y cintas. Incluye diagramas y bibliotecas de referencia.

- [Cómo funciona el prototipo C60 en DQPSK estéreo](https://tapebytes.lucasciacca.com/es/guide/prototipo-c60-dqpsk-estereo/) Entiende cómo el prototipo C60 calcula 4,28 MB de capacidad y cómo comprobar el resultado con una pletina real.

## Tu primera conversión completa de ida y vuelta

- En Codificar, elige un archivo pequeño. Para la primera prueba puedes dejar la configuración inicial.
- Genera el WAV. Comprueba que puedes recuperar el archivo antes de grabarlo.
- En Estudio, ajusta el nivel. Pulsa REC en la pletina, inicia la reproducción y deja que llegue al final.
- Rebobina la cinta. En Decodificar, captura el sonido de la pletina o abre el WAV que ya capturaste. Descarga el archivo después de comprobarlo.

### Cómo lleva el audio los archivos

TapeBytes representa los archivos con tonos y guarda el sonido en un WAV. Al recuperarlos, lee los tonos, reúne los fragmentos y comprueba los archivos.

Los datos van a la izquierda. El tono continuo de la derecha ayuda a seguir la velocidad de la cinta. Para usar los dos canales para datos, desactiva el tono de referencia.

Para Mono, usa una sola pista aislada. Con una copia de datos en estéreo necesitas ambas pistas. Con dos, una pista completa puede bastar si todos sus bloques se leen. Para usar el tono de referencia, conserva los dos canales.

### Procesamiento local

Los archivos y el audio se quedan en esta pestaña. Sin cuentas ni subidas de archivos a servidores. El sitio integra Google Tag Manager. Los permisos de los dispositivos de audio solo se solicitan al usar esos controles. La entrada de audio requiere un navegador compatible y HTTPS o localhost.

## Recuperar archivos cuando varía la velocidad de la cinta

La pletina puede reproducir la cinta un poco más rápido o más lento. Un tono continuo en el canal derecho ayuda a seguir esos cambios. Sin él, TapeBytes puede buscar el ritmo en los tonos de datos.

### Limitaciones prácticas

La pletina puede debilitar los tonos agudos o perder la señal en un tramo. Empieza con una grabación breve y comprueba el archivo recuperado antes de usar toda una cara.

### Revisa las conexiones

Mantén separados los canales izquierdo y derecho. Iguala las frecuencias de muestreo de entrada y salida y evita mezclar la monitorización directa con la reproducción. En Fast Track Pro, ajusta Mix a PB al grabar.

### ¿Chasquidos o falta de referencia?

Si oyes chasquidos, revisa los niveles y las conexiones. Comprueba después que la entrada y la salida se ajusten a 48 kHz, es decir, 48.000 medidas de la señal por segundo. En macOS, usa Configuración de Audio MIDI. Luego desactiva y activa la entrada en TapeBytes y prueba otra captura.

### Movimiento y accesibilidad

Las animaciones siguen el progreso real. Los medidores usan la señal de audio. El movimiento reducido desactiva la animación decorativa; las pestañas ocultas detienen las actualizaciones visuales.

La introducción indica el sitio de recuperación: tapebytes.lucasciacca.com. Inclúyela para poder identificar la grabación en el futuro.

## ¿Cuántos datos caben en un casete?

Una C60 ofrece 30 minutos por cara y una C90, 45. Con dos canales de datos a 2.400 bit/s cada uno, TapeBytes estima 1,19 MB por cara de C90 con una copia, o 595 kB con dos. Consulta Codificación para estimar la duración con tus archivos y ajustes.

[Estimar capacidad en Codificar](https://tapebytes.lucasciacca.com/es/encode/)

## ¿Qué equipo necesito?

Para probar en cinta, conecta al ordenador una pletina estéreo con entrada y salida de línea. Una interfaz de audio USB puede proporcionar estas conexiones. También puedes generar y probar un WAV sin ese equipo.

## ¿Puedo decodificar cualquier grabación en casete?

TapeBytes lee su propio formato de datos y las versiones anteriores compatibles. No es un decodificador genérico para cintas Commodore, ZX Spectrum o Kansas City Standard, ni una herramienta para digitalizar música. Empieza con un archivo pequeño y comprueba la grabación y recuperación completas con tu equipo.

## El prototipo C60 de mayor capacidad

El prototipo C60 usa ambos canales para transmitir más datos. A 6.000 bit/s por canal, estima unos 4,28 MB empaquetados entre las dos caras. Una prueba en cinta permite comprobar cuánto puedes recuperar en tu pletina.

Abre el prototipo C60 en Codificar. Si descargas dos WAV, graba el primero en la cara A y el segundo en la B. Puedes abrir las capturas en Decodificar en cualquier orden. TapeBytes comprueba el contenido cuando tiene todos los fragmentos.

[Abre el decodificador de audio de casete](https://tapebytes.lucasciacca.com/es/decode/)
[Consulta la documentación técnica en inglés](https://github.com/Silverkron/tapebytes/blob/main/docs/README.md)
