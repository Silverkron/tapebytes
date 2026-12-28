<!-- Language: es -->

Source: https://tapebytes.lucasciacca.com/es/guide/modulacion-fsk-4fsk/

Cómo funcionan FSK y 4-FSK en audio para casete — TapeBytes

Sigue una secuencia de bits y entiende cómo cuatro tonos permiten enviar datos más rápido que dos.

[Guías técnicas](https://tapebytes.lucasciacca.com/es/guide/)

# Cómo funcionan FSK y 4-FSK en audio para casete

TapeBytes puede usar un tono grave para 0 y uno agudo para 1. Veamos cómo funciona esa regla y qué cambia al usar cuatro tonos.

## En esta página

- [¿Cómo puede un tono representar un dato?](https://tapebytes.lucasciacca.com/es/guide/modulacion-fsk-4fsk/#section-1)
- [¿Qué se puede enviar con dos tonos?](https://tapebytes.lucasciacca.com/es/guide/modulacion-fsk-4fsk/#section-2)
- [¿Cómo pueden cuatro tonos enviar el doble?](https://tapebytes.lucasciacca.com/es/guide/modulacion-fsk-4fsk/#section-3)
- [¿Qué diferencia hay entre frecuencia y velocidad de datos?](https://tapebytes.lucasciacca.com/es/guide/modulacion-fsk-4fsk/#section-4)
- [¿Qué perfil pruebo en mi pletina?](https://tapebytes.lucasciacca.com/es/guide/modulacion-fsk-4fsk/#section-5)

## ¿Cómo puede un tono representar un dato?

Para enviar 0, 1, 0, transmite un tono grave, uno agudo y uno grave si el receptor conoce esa regla. Cada elección ocupa un intervalo para que el receptor sepa cuándo viene la siguiente.

Cambiar la frecuencia de un tono para enviar datos se llama modulación por desplazamiento de frecuencia (FSK). Los hercios (Hz) indican cuántos ciclos tiene el tono por segundo.

## ¿Qué se puede enviar con dos tonos?

En FSK binaria, TapeBytes utiliza 1.200 Hz para 0 y 2.400 Hz para 1. El valor transmitido en cada intervalo se llama símbolo. Con dos tonos, un símbolo lleva un bit y un byte ocupa ocho intervalos.

A 1.200 bit/s hay 1.200 intervalos por segundo. Cada uno dura alrededor de 0,83 milisegundos.

![Tres intervalos iguales para 0, 1, 0. En cada extremo hay un ciclo y en el centro hay dos.](https://tapebytes.lucasciacca.com/guide-figures/binary-tones-es.webp)

De izquierda a derecha, el tono central oscila dos veces en el tiempo que el grave oscila una sola.

## ¿Cómo pueden cuatro tonos enviar el doble?

Cada tono puede representar dos bits: 1.200 Hz para 00, 2.400 Hz para 01, 3.600 Hz para 10 y 4.800 Hz para 11. Enviar 00011011 requiere cuatro intervalos. 0x1B es otra forma de escribir el mismo byte.

Compara en el gráfico cuántas oscilaciones aparecen en intervalos de igual duración. El tono más agudo recorre más ciclos dentro del mismo tiempo.

| Bits del símbolo | Tono en 4-FSK a 2.400 bit/s |
| --- | --- |
| 00 | 1.200 Hz |
| 01 | 2.400 Hz |
| 10 | 3.600 Hz |
| 11 | 4.800 Hz |

![Forma de onda del byte 0x1B. Cuatro intervalos iguales representan 00 a 1.200 Hz, 01 a 2.400 Hz, 10 a 3.600 Hz y 11 a 4.800 Hz.](https://tapebytes.lucasciacca.com/guide-figures/fsk-es.webp)

Los cuatro tramos duran lo mismo. Cada tono representa el par de bits indicado encima.

## ¿Qué diferencia hay entre frecuencia y velocidad de datos?

Los hercios miden los ciclos del tono. Los baudios miden cuántos símbolos se eligen por segundo. Los bits por segundo indican la cantidad de datos que llevan esas elecciones.

La FSK a 1.200 bit/s y la 4-FSK a 2.400 bit/s hacen 1.200 elecciones por segundo. Cada elección del segundo perfil lleva dos bits.

## ¿Qué perfil pruebo en mi pletina?

Empieza con un archivo pequeño y dos tonos. Comprueba el WAV original y después la cinta. Si el archivo se recupera, prueba 4-FSK con la misma instalación y compara la duración y el resultado.

La pletina puede debilitar los tonos más agudos. La velocidad útil es aquella que te permite recuperar el archivo entero. En la tabla, una muestra es un valor del nivel de audio. El WAV guarda 48.000 muestras por segundo en cada canal.

| Perfil | Velocidad de datos por canal | Velocidad de símbolos | Muestras por intervalo a 48 kHz | Tonos en Hz |
| --- | --- | --- | --- | --- |
| FSK 300 | 300 bit/s | 300 baud | 160 | 1.200 / 2.400 |
| FSK 600 | 600 bit/s | 600 baud | 80 | 1.200 / 2.400 |
| FSK 1.200 | 1.200 bit/s | 1.200 baud | 40 | 1.200 / 2.400 |
| 4-FSK 1.200 | 1.200 bit/s | 600 baud | 80 | 1.200 / 1.800 / 2.400 / 3.000 |
| 4-FSK 2.400 | 2.400 bit/s | 1.200 baud | 40 | 1.200 / 2.400 / 3.600 / 4.800 |

## Fuentes

- [Código de TapeBytes para la codificación FSK y los bloques](https://github.com/Silverkron/tapebytes/blob/main/src/assets/codec.js)
- [Microchip TB3350, modulación y demodulación FSK](https://ww1.microchip.com/downloads/aemDocuments/documents/MCU08/ApplicationNotes/ApplicationNotes/TB3350-Freq-shitKeyModDemodulation-TCPeriph-AVR-EB-DS90003350.pdf)
- [GNU Radio, sincronización de símbolos](https://wiki.gnuradio.org/index.php/Symbol_Sync)

## Guías relacionadas

- [Cómo convierte TapeBytes un archivo en audio para casete](https://tapebytes.lucasciacca.com/es/guide/convertir-archivos-en-audio/)
- [Qué guardan WAV y PCM en el audio para casete](https://tapebytes.lucasciacca.com/es/guide/formato-wav-pcm/)
- [Cómo recuperar archivos de un WAV de casete](https://tapebytes.lucasciacca.com/es/guide/decodificar-wav-de-casete/)
- [Cómo afecta la velocidad de la cinta a la recuperación](https://tapebytes.lucasciacca.com/es/guide/velocidad-de-cinta-wow-flutter/)
- [¿Cuántos datos caben en un casete C60 o C90?](https://tapebytes.lucasciacca.com/es/guide/capacidad-de-datos-casete/)

[Estimar capacidad en Codificar](https://tapebytes.lucasciacca.com/es/encode/)
