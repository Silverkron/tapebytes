<!-- Language: es -->

Source: https://tapebytes.lucasciacca.com/es/guide/velocidad-de-cinta-wow-flutter/

Cómo afecta la velocidad de la cinta a la recuperación — TapeBytes

Entiende por qué un pequeño cambio de velocidad puede perder datos y cómo TapeBytes intenta realinear los tonos.

[Guías técnicas](https://tapebytes.lucasciacca.com/es/guide/)

# Cómo afecta la velocidad de la cinta a la recuperación

Tu pletina reproduce la cinta un poco más rápido de lo previsto. Apenas se nota al oído, pero TapeBytes puede acabar leyendo el tono siguiente. Así vuelve a encontrar el ritmo.

## En esta página

- [¿Qué cambia si la cinta avanza más rápido?](https://tapebytes.lucasciacca.com/es/guide/velocidad-de-cinta-wow-flutter/#section-1)
- [¿Cómo puede un 0,06 % desplazar la lectura casi cinco tonos?](https://tapebytes.lucasciacca.com/es/guide/velocidad-de-cinta-wow-flutter/#section-2)
- [¿Qué mide el tono de referencia?](https://tapebytes.lucasciacca.com/es/guide/velocidad-de-cinta-wow-flutter/#section-3)
- [¿Cómo se realinea TapeBytes sin el tono continuo?](https://tapebytes.lucasciacca.com/es/guide/velocidad-de-cinta-wow-flutter/#section-4)
- [¿Cómo se reconoce un resultado válido?](https://tapebytes.lucasciacca.com/es/guide/velocidad-de-cinta-wow-flutter/#section-5)
- [¿Cómo distingo velocidad, saturación y pérdida de señal?](https://tapebytes.lucasciacca.com/es/guide/velocidad-de-cinta-wow-flutter/#section-6)

## ¿Qué cambia si la cinta avanza más rápido?

Los tonos se vuelven más agudos y cada intervalo termina antes. Un tono de 3.000 Hz puede reproducirse a 3.001,8 Hz si la velocidad sube un 0,06 %.

La velocidad también puede oscilar durante la lectura. Una variación lenta se llama wow y una rápida, flutter. Importan tanto la velocidad media como esas variaciones locales.

## ¿Cómo puede un 0,06 % desplazar la lectura casi cinco tonos?

Con FSK binaria cada intervalo, llamado símbolo, lleva un bit y dura unos 0,83 ms a 1.200 bit/s. Transmitir los 1.024 bytes de un bloque de 1 KiB lleva unos 6,83 segundos, contando solo los datos.

Si los tonos llegan un 0,06 % más rápido, al final se adelantan unos 4,1 ms, casi cinco símbolos al ritmo nominal. Multiplica 6,83 por 0,0006 y convierte los segundos a milisegundos para repetir el cálculo.

![Un desvío constante del 0,06 % acumula 4,10 ms en los 6,83 segundos de un bloque FSK, casi cinco símbolos.](https://tapebytes.lucasciacca.com/guide-figures/timing-es.webp)

La línea aumenta porque el desfase se acumula. Usa la línea discontinua, de un símbolo, para comparar el valor al final del bloque.

## ¿Qué mide el tono de referencia?

El tono inicial ayuda a compensar la diferencia media. Con un tono de referencia continuo, se guardan los datos a la izquierda y 3.000 Hz a la derecha para seguir también los cambios durante la reproducción.

Mantén ambos canales separados si has grabado con referencia. En Datos estéreo, los dos canales llevan datos y el lector busca el ritmo en esos mismos tonos.

## ¿Cómo se realinea TapeBytes sin el tono continuo?

Si falta un bloque, TapeBytes vuelve a los tonos de los datos. Prueba a mover ligeramente los intervalos de lectura y busca posiciones donde destaque un tono claro.

El bloque debe seguir coincidiendo con el CRC, un valor de control guardado con sus datos. Si el sonido desapareció, mover el intervalo puede dejar la pérdida sin resolver.

![En la secuencia 0, 1, 0, una lectura tardía abarca parte del tono siguiente. La ventana ajustada queda dentro del tono central.](https://tapebytes.lucasciacca.com/guide-figures/timing-windows-es.webp)

La cinta aún contiene los tres tonos. Desplazar la ventana hacia atrás permite leer el tono central por separado.

## ¿Cómo se reconoce un resultado válido?

En una prueba de desarrollo, una primera lectura encontró 115 de 116 bloques distintos aunque había dos copias. Al buscar un poco antes y después de la posición esperada, TapeBytes obtuvo una lectura válida del que faltaba.

En esa captura se pudo verificar el paquete completo. Usa el contador para seguir la lectura y comprueba el archivo final para evaluar tu propia prueba.

## ¿Cómo distingo velocidad, saturación y pérdida de señal?

Compara la captura con el WAV original. Un tono de referencia desplazado apunta a un cambio de velocidad. Las cimas planas sugieren saturación y una caída brusca del nivel puede indicar que se perdió un tramo de señal.

Si el WAV original funciona, prueba otra captura con los canales separados y un nivel que conserve los picos. Guarda ambas para comparar.

![El mismo tono, intacto, con picos aplanados por saturación y con un tramo sin señal.](https://tapebytes.lucasciacca.com/guide-figures/signal-damage-es.webp)

Compara el original con los dos defectos. En la saturación se aplanan los picos. En una caída desaparece un tramo de la onda.

## Fuentes

- [Audio Precision, medición de wow y flutter](https://www.audioprecision.com/fileadmin-ap/technical-library/AP-8211.0043_ATS1-A_Users_Manual.pdf#page=100)
- [GNU Radio, sincronización de símbolos](https://wiki.gnuradio.org/index.php/Symbol_Sync)
- [Dire Wolf, código del demodulador AFSK](https://github.com/wb2osz/direwolf/blob/master/src/demod_afsk.c)
- [Alineación de los tonos FSK en TapeBytes](https://github.com/Silverkron/tapebytes/blob/main/src/assets/fsk-timing.js)

## Guías relacionadas

- [Cómo recuperar archivos de un WAV de casete](https://tapebytes.lucasciacca.com/es/guide/decodificar-wav-de-casete/)
- [Cómo funcionan FSK y 4-FSK en audio para casete](https://tapebytes.lucasciacca.com/es/guide/modulacion-fsk-4fsk/)
- [Canales del casete: datos estéreo, referencia y mono](https://tapebytes.lucasciacca.com/es/guide/canales-estereo-referencia-mono/)
- [Cómo recupera y verifica TapeBytes los datos de un casete](https://tapebytes.lucasciacca.com/es/guide/copias-crc-reed-solomon/)

[Abre el decodificador de audio de casete](https://tapebytes.lucasciacca.com/es/decode/)
