<!-- Language: es -->

Source: https://tapebytes.lucasciacca.com/es/guide/capacidad-de-datos-casete/

¿Cuántos datos caben en un casete C60 o C90? — TapeBytes

Calcula cuánto cabe por cara y compara el espacio que dejan los modos mono, estéreo y con dos copias.

[Guías técnicas](https://tapebytes.lucasciacca.com/es/guide/)

# ¿Cuántos datos caben en un casete C60 o C90?

Con dos canales de datos a 2.400 bit/s y una copia, TapeBytes estima unos 1,19 MB de paquete por cara de una C90. Veamos por qué la cifra cambia con los ajustes.

## En esta página

- [¿Cuánto tiempo hay en cada cara?](https://tapebytes.lucasciacca.com/es/guide/capacidad-de-datos-casete/#section-1)
- [¿Qué aportan la velocidad, el estéreo y las copias?](https://tapebytes.lucasciacca.com/es/guide/capacidad-de-datos-casete/#section-2)
- [¿Qué capacidad estima TapeBytes?](https://tapebytes.lucasciacca.com/es/guide/capacidad-de-datos-casete/#section-3)
- [¿Por qué caben menos bytes que en el cálculo inicial?](https://tapebytes.lucasciacca.com/es/guide/capacidad-de-datos-casete/#section-4)
- [¿Qué ajustes pruebo con mi cinta?](https://tapebytes.lucasciacca.com/es/guide/capacidad-de-datos-casete/#section-5)

## ¿Cuánto tiempo hay en cada cara?

C60 y C90 se refieren a la duración nominal total: 30 y 45 minutos por cara, respectivamente. En Codificar, elige la duración de la cara. Descuenta lo que ya esté grabado y deja margen al principio y al final.

Con el formato estándar se prepara un WAV por cara. El límite de la cinta mide los datos que transporta el sonido. El WAV del ordenador guarda las muestras de toda la grabación.

## ¿Qué aportan la velocidad, el estéreo y las copias?

Una cara de C60 tiene 1.800 segundos. A 2.400 bit/s, un canal llevaría hasta 1.800 × 2.400 ÷ 8 = 540.000 bytes antes de contar las pausas y los controles.

Con datos a izquierda y derecha trabajan dos canales a la vez. Si el derecho lleva un tono de referencia, solo el izquierdo transporta el archivo. Una segunda copia emplea parte del tiempo en repetir los datos.

## ¿Qué capacidad estima TapeBytes?

La tabla usa 4-FSK a 2.400 bit/s por canal, es decir, cuatro tonos para representar los datos. Las cifras usan la duración nominal de cada cara y presuponen que la voz inicial está desactivada.

El paquete contiene tanto los bytes del archivo como detalles para recuperarlo. La última columna suma dos caras con los mismos ajustes. En el gráfico, 1 MB equivale a un millón de bytes.

| Casete | Canales de datos | Copias | Bytes del paquete por cara | Bytes del paquete en dos caras |
| --- | --- | --- | --- | --- |
| C60 | 1 | 1 | 397.079 | 794.158 |
| C60 | 1 | 2 | 198.539 | 397.078 |
| C60 | 2 | 1 | 793.367 | 1.586.734 |
| C60 | 2 | 2 | 396.288 | 792.576 |
| C90 | 1 | 1 | 595.881 | 1.191.762 |
| C90 | 1 | 2 | 297.940 | 595.880 |
| C90 | 2 | 1 | 1.190.825 | 2.381.650 |
| C90 | 2 | 2 | 594.944 | 1.189.888 |

![Capacidad por cara con 4-FSK estéreo. C60: 0,793 MB con una copia y 0,396 MB con dos. C90: 1,191 MB con una y 0,595 MB con dos.](https://tapebytes.lucasciacca.com/guide-figures/capacity-es.webp)

Compara las barras de un mismo casete para ver cuánto espacio usa la segunda copia. Son estimaciones del paquete completo.

## ¿Por qué caben menos bytes que en el cálculo inicial?

Cada fragmento numerado puede contener hasta 1.024 bytes. Antes se envían una pausa, un patrón de inicio y una cabecera con las instrucciones de lectura. Ocupan unos 1,22 segundos también cuando el último fragmento es pequeño.

Los nombres, tamaños y valores de control requieren espacio. Una voz inicial usa tiempo adicional. Dos grupos de archivos del mismo tamaño pueden producir WAV de distinta duración.

![En un bloque completo, la parte inicial dura 1,223 segundos y los 1.024 bytes de datos duran 3,413 segundos.](https://tapebytes.lucasciacca.com/guide-figures/block-anatomy-es.webp)

El tramo violeta es necesario incluso para un bloque corto. El azul representa un bloque completo a 2.400 bit/s.

## ¿Qué ajustes pruebo con mi cinta?

Añade tus archivos en Codificar y compara la duración estimada con el tiempo disponible. Haz primero una grabación breve con esos ajustes y comprueba que recuperas todo.

El prototipo C60 usa otro formato. A 6.000 bit/s por canal estima 4,28 MB de datos empaquetados en ambas caras. La guía del prototipo explica cómo contrastar esa cifra con una grabación real.

## Fuentes

- [Código de TapeBytes para la codificación FSK y los bloques](https://github.com/Silverkron/tapebytes/blob/main/src/assets/codec.js)
- [Capacidad y reparación del prototipo C60 en TapeBytes](https://github.com/Silverkron/tapebytes/blob/main/src/assets/turbo-archive.js)
- [Modos de audio y capacidad de TapeBytes](https://github.com/Silverkron/tapebytes/blob/main/docs/audio-modes.md)

## Guías relacionadas

- [Canales del casete: datos estéreo, referencia y mono](https://tapebytes.lucasciacca.com/es/guide/canales-estereo-referencia-mono/)
- [Cómo funcionan FSK y 4-FSK en audio para casete](https://tapebytes.lucasciacca.com/es/guide/modulacion-fsk-4fsk/)
- [Cómo funciona el prototipo C60 en DQPSK estéreo](https://tapebytes.lucasciacca.com/es/guide/prototipo-c60-dqpsk-estereo/)

[Estimar capacidad en Codificar](https://tapebytes.lucasciacca.com/es/encode/)
