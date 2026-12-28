<!-- Language: es -->

Source: https://tapebytes.lucasciacca.com/es/guide/convertir-archivos-en-audio/

Cómo convierte TapeBytes un archivo en audio para casete — TapeBytes

Sigue un archivo de texto hasta el WAV que puedes grabar en cinta. Prueba después a recuperar el contenido original.

[Guías técnicas](https://tapebytes.lucasciacca.com/es/guide/)

# Cómo convierte TapeBytes un archivo en audio para casete

Partes de un archivo de texto y obtienes un WAV que suena como una serie de pitidos. Al grabarlos en cinta, conservas la información necesaria para recuperar el archivo. Puedes probar todo el recorrido sin pletina.

## En esta página

- [¿Qué pasa con el archivo original?](https://tapebytes.lucasciacca.com/es/guide/convertir-archivos-en-audio/#section-1)
- [¿Por qué se divide el paquete en bloques numerados?](https://tapebytes.lucasciacca.com/es/guide/convertir-archivos-en-audio/#section-2)
- [¿Cómo se convierten un 0 y un 1 en sonidos?](https://tapebytes.lucasciacca.com/es/guide/convertir-archivos-en-audio/#section-3)
- [¿Qué cambia si grabo más de una copia?](https://tapebytes.lucasciacca.com/es/guide/convertir-archivos-en-audio/#section-4)
- [¿Por qué 15 bytes generan cuatro segundos de WAV?](https://tapebytes.lucasciacca.com/es/guide/convertir-archivos-en-audio/#section-5)
- [¿Cómo compruebo que se recupera el archivo?](https://tapebytes.lucasciacca.com/es/guide/convertir-archivos-en-audio/#section-6)

## Comprueba el ejemplo

[Descargar el texto original](https://tapebytes.lucasciacca.com/examples/tapebytes-demo.txt)
[Descargar el WAV de prueba](https://tapebytes.lucasciacca.com/examples/tapebytes-demo.wav)

## ¿Qué pasa con el archivo original?

El archivo tapebytes-demo.txt contiene «TapeBytes demo» y un salto de línea. Son 15 bytes. Cada byte reúne ocho bits, y cada bit vale 0 o 1. En este ejemplo, cada carácter, incluido el espacio y el salto de línea, ocupa un byte.

Para devolver el archivo, TapeBytes guarda su contenido junto con el nombre y el tamaño. Ese paquete se llama archivo empaquetado. Ocupa 156 bytes, de los que 15 corresponden al texto original.

## ¿Por qué se divide el paquete en bloques numerados?

Si una zona dañada de la cinta vuelve ilegible un fragmento, conviene identificar qué parte falta. TapeBytes divide el paquete en bloques numerados de hasta 1.024 bytes. El ejemplo cabe en uno.

Un patrón de tonos marca el inicio del bloque. Después, la cabecera indica qué bloque es y cómo leerlo. Al recuperarlo, TapeBytes vuelve a calcular un valor de control llamado CRC32. Si los valores difieren, descarta el bloque.

![En un bloque completo, la parte inicial dura 1,223 segundos y los 1.024 bytes de datos duran 3,413 segundos.](https://tapebytes.lucasciacca.com/guide-figures/block-anatomy-es.webp)

El tramo violeta es necesario incluso para un bloque corto. El azul representa un bloque completo a 2.400 bit/s.

## ¿Cómo se convierten un 0 y un 1 en sonidos?

En el ejemplo, TapeBytes usa 1.200 Hz para el 0 y 2.400 Hz para el 1. La secuencia 0, 1, 0 se convierte en un tono grave, uno agudo y uno grave. Cada tono tiene su propio intervalo de lectura.

Cambiar la frecuencia de los tonos para representar datos se llama modulación por desplazamiento de frecuencia (FSK). Los hercios indican la frecuencia del tono. Los 1.200 bits por segundo indican la velocidad de los datos en esta parte de la señal.

![Tres intervalos iguales para 0, 1, 0. En cada extremo hay un ciclo y en el centro hay dos.](https://tapebytes.lucasciacca.com/guide-figures/binary-tones-es.webp)

De izquierda a derecha, el tono central oscila dos veces en el tiempo que el grave oscila una sola.

## ¿Qué cambia si grabo más de una copia?

El WAV de ejemplo usa un canal de audio, en modo Mono, y envía el bloque una vez. Con dos copias, si se daña la primera, TapeBytes puede usar la segunda siempre que supere la comprobación. Grabar otra copia lleva más tiempo.

En Datos estéreo, TapeBytes puede enviar bloques diferentes por la izquierda y la derecha al mismo tiempo. Para ello, la pletina y las conexiones deben conservar ambos canales por separado.

## ¿Por qué 15 bytes generan cuatro segundos de WAV?

Un WAV guarda los valores que necesita un reproductor para recrear el sonido. Cada valor indica el nivel de la señal en un instante y se llama muestra. Este WAV guarda 48.000 muestras por segundo (48 kHz), con 16 bits por muestra. Es una representación PCM.

El archivo guarda toda la señal, desde el tono inicial de sincronización hasta la cabecera y los tonos de datos. Para grabarla, reproduce el WAV completo hacia la entrada de línea de la pletina.

![Seis pasos llevan el texto de 15 bytes al paquete de 156 bytes, el bloque, los tonos, las muestras y el WAV mono de unos cuatro segundos.](https://tapebytes.lucasciacca.com/guide-figures/encode-audio-es.webp)

Sigue las flechas desde el texto original. Las primeras cifras son tamaños en bytes. El último recuadro muestra la duración del audio.

## ¿Cómo compruebo que se recupera el archivo?

Pulsa «Descargar el WAV de prueba». En Decodificar, elige Mono, abre la pestaña Desde archivo y selecciona el WAV. TapeBytes lee los tonos, reconstruye el paquete y comprueba el archivo antes de ofrecer la descarga.

El resultado debe llamarse tapebytes-demo.txt y contener «TapeBytes demo» seguido de un salto de línea. Para comprobar también la pletina, graba el WAV, captura el sonido al reproducir la cinta y repite la prueba con esa captura.

## Fuentes

- [Código de TapeBytes para la codificación FSK y los bloques](https://github.com/Silverkron/tapebytes/blob/main/src/assets/codec.js)
- [Creación de WAV y tono de referencia en TapeBytes](https://github.com/Silverkron/tapebytes/blob/main/src/assets/reference.js)
- [Microchip TB3350, modulación y demodulación FSK](https://ww1.microchip.com/downloads/aemDocuments/documents/MCU08/ApplicationNotes/ApplicationNotes/TB3350-Freq-shitKeyModDemodulation-TCPeriph-AVR-EB-DS90003350.pdf)

## Guías relacionadas

- [Qué guardan WAV y PCM en el audio para casete](https://tapebytes.lucasciacca.com/es/guide/formato-wav-pcm/)
- [Cómo funcionan FSK y 4-FSK en audio para casete](https://tapebytes.lucasciacca.com/es/guide/modulacion-fsk-4fsk/)
- [¿Cuántos datos caben en un casete C60 o C90?](https://tapebytes.lucasciacca.com/es/guide/capacidad-de-datos-casete/)
- [Cómo recuperar archivos de un WAV de casete](https://tapebytes.lucasciacca.com/es/guide/decodificar-wav-de-casete/)

[Estimar capacidad en Codificar](https://tapebytes.lucasciacca.com/es/encode/)
