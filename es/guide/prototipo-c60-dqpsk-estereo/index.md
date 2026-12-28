<!-- Language: es -->

Source: https://tapebytes.lucasciacca.com/es/guide/prototipo-c60-dqpsk-estereo/

Cómo funciona el prototipo C60 en DQPSK estéreo — TapeBytes

Entiende cómo el prototipo C60 calcula 4,28 MB de capacidad y cómo comprobar el resultado con una pletina real.

[Guías técnicas](https://tapebytes.lucasciacca.com/es/guide/)

# Cómo funciona el prototipo C60 en DQPSK estéreo

El prototipo C60 es un modo experimental. A 6.000 bit/s por canal, estima unos 4,28 MB entre dos caras. Veamos qué permite alcanzar esa cifra y qué puedes validar en cinta.

## En esta página

- [¿Qué pruebo con el prototipo?](https://tapebytes.lucasciacca.com/es/guide/prototipo-c60-dqpsk-estereo/#section-1)
- [¿Cómo se envían datos sin cambiar la frecuencia?](https://tapebytes.lucasciacca.com/es/guide/prototipo-c60-dqpsk-estereo/#section-2)
- [¿Cómo encuentra el comienzo de cada paquete?](https://tapebytes.lucasciacca.com/es/guide/prototipo-c60-dqpsk-estereo/#section-3)
- [¿Qué pasa si un trozo de cinta se daña?](https://tapebytes.lucasciacca.com/es/guide/prototipo-c60-dqpsk-estereo/#section-4)
- [¿Qué grabo en cada cara?](https://tapebytes.lucasciacca.com/es/guide/prototipo-c60-dqpsk-estereo/#section-5)
- [¿Cuánto cabe en una C60?](https://tapebytes.lucasciacca.com/es/guide/prototipo-c60-dqpsk-estereo/#section-6)
- [¿Cómo comparo ambas velocidades en mi pletina?](https://tapebytes.lucasciacca.com/es/guide/prototipo-c60-dqpsk-estereo/#section-7)

## ¿Qué pruebo con el prototipo?

En el formato estándar se elige un tono por intervalo. El prototipo usa varios a la vez en los dos canales, de forma que transmite más datos en el mismo tiempo.

Puedes verificar el WAV generado en Decodificar. Para saber si tu equipo conserva la señal, grábala y captura también la reproducción en estéreo.

## ¿Cómo se envían datos sin cambiar la frecuencia?

La fase indica en qué punto de una oscilación se encuentra el tono. Imagina una aguja girando. Si adelantas su posición un cuarto de vuelta, cambia 90 grados aunque siga girando a la misma velocidad.

Cada par de bits selecciona uno de cuatro cambios de fase entre dos intervalos. La técnica se llama modulación por desplazamiento de fase en cuadratura diferencial (DQPSK). Con 20 tonos por canal, dos bits por tono y 150 intervalos por segundo, el perfil superior envía 6.000 bit/s por canal antes de los controles.

![Dos curvas del mismo tono muestran un pico que llega un cuarto de ciclo antes en la segunda.](https://tapebytes.lucasciacca.com/guide-figures/phase-shift-es.webp)

Compara los puntos de color. Adelantar 90 grados mueve el pico un cuarto de ciclo. El número de oscilaciones durante el mismo tiempo sigue igual.

## ¿Cómo encuentra el comienzo de cada paquete?

Un paquete es el tramo de señal que lleva un bloque. Comienza con dos impulsos breves separados por una pausa. Esas marcas permiten localizar los datos.

Un tono piloto de 6.000 Hz acompaña los datos en cada canal y ayuda a mantener la lectura alineada. Conserva los canales separados y un nivel que no recorte los picos.

![Picos de un paquete generado. Una pausa separa dos impulsos antes de los tonos de datos y el piloto.](https://tapebytes.lucasciacca.com/guide-figures/packet-start-es.webp)

Los dos impulsos marcan dónde buscar el inicio. En azul se ve el tramo donde el piloto acompaña a los datos.

## ¿Qué pasa si un trozo de cinta se daña?

El prototipo añade ocho bloques de reparación a cada grupo de hasta 64 bloques de datos. Reed–Solomon calcula esos bloques adicionales a partir de los datos del grupo.

En un grupo completo pueden bastar 64 bloques válidos de 72. Una interrupción larga o la pérdida de un canal entero puede superar ese margen. Los archivos se descargan cuando pasan los controles.

## ¿Qué grabo en cada cara?

TapeBytes reúne los archivos en un solo paquete. Si el navegador lo permite, prueba gzip y Brotli, dos métodos de compresión sin pérdida, y usa una versión comprimida solo cuando ocupa menos.

Si cabe en una cara, descarga el WAV A. Si hacen falta las dos, graba cada WAV en su cara. Puedes abrir luego las capturas en Decodificar en cualquier orden.

## ¿Cuánto cabe en una C60?

Una C60 nominal tiene 30 minutos por cara. Con dos canales a 6.000 bit/s, el cálculo da unos 2,14 MB empaquetados por cara y 4,28 MB en total, contando el tiempo de alineación y reparación.

Compara los dos perfiles en el gráfico. El tamaño de los archivos originales puede diferir del tamaño empaquetado por la compresión y los datos necesarios para reconstruirlos.

| Velocidad por canal | Bytes empaquetados por cara de C60 | Bytes empaquetados en dos caras |
| --- | --- | --- |
| 4.800 bit/s | 1.742.808 | 3.485.616 |
| 6.000 bit/s | 2.140.120 | 4.280.240 |

![Dos barras comparan los datos empaquetados en una cara de C60. A 4.800 bit/s caben unos 1,743 MB y a 6.000 bit/s, 2,140 MB.](https://tapebytes.lucasciacca.com/guide-figures/dqpsk-es.webp)

Compara los dos perfiles en una misma cara de 30 minutos. En este gráfico, un MB equivale a un millón de bytes.

## ¿Cómo comparo ambas velocidades en mi pletina?

En Codificar, abre el prototipo C60 y genera un WAV con un archivo pequeño. Verifica ese WAV, grábalo, captura la reproducción con los canales separados y abre esa captura en Decodificar.

Repite a 4.800 y 6.000 bit/s manteniendo conexiones y niveles. Compara la duración y verifica los archivos recuperados. La cifra del programa estima la capacidad y la grabación indica cuánto puedes recuperar en tu equipo.

## Fuentes

- [MathWorks, modulación DQPSK](https://www.mathworks.com/help/comm/ref/dqpskmodulatorbaseband.html)
- [Implementación del módem DQPSK en TapeBytes](https://github.com/Silverkron/tapebytes/blob/main/src/assets/turbo-modem.js)
- [Capacidad y reparación del prototipo C60 en TapeBytes](https://github.com/Silverkron/tapebytes/blob/main/src/assets/turbo-archive.js)
- [Pruebas de recuperación del prototipo C60](https://github.com/Silverkron/tapebytes/blob/main/tests/turbo.test.mjs)

## Guías relacionadas

- [Qué es Reed–Solomon y cómo recupera datos perdidos](https://tapebytes.lucasciacca.com/es/guide/codigo-reed-solomon/)
- [¿Cuántos datos caben en un casete C60 o C90?](https://tapebytes.lucasciacca.com/es/guide/capacidad-de-datos-casete/)
- [Cómo funcionan FSK y 4-FSK en audio para casete](https://tapebytes.lucasciacca.com/es/guide/modulacion-fsk-4fsk/)
- [Cómo afecta la velocidad de la cinta a la recuperación](https://tapebytes.lucasciacca.com/es/guide/velocidad-de-cinta-wow-flutter/)
- [Canales del casete: datos estéreo, referencia y mono](https://tapebytes.lucasciacca.com/es/guide/canales-estereo-referencia-mono/)
- [Cómo recupera y verifica TapeBytes los datos de un casete](https://tapebytes.lucasciacca.com/es/guide/copias-crc-reed-solomon/)
- [Qué guardan WAV y PCM en el audio para casete](https://tapebytes.lucasciacca.com/es/guide/formato-wav-pcm/)

[Estimar capacidad en Codificar](https://tapebytes.lucasciacca.com/es/encode/)
