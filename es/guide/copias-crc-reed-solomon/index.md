<!-- Language: es -->

Source: https://tapebytes.lucasciacca.com/es/guide/copias-crc-reed-solomon/

Cómo recupera y verifica TapeBytes los datos de un casete — TapeBytes

Descubre cuándo ayuda otra copia, cómo se comprueba un archivo y cómo Reed–Solomon reconstruye bloques ausentes.

[Guías técnicas](https://tapebytes.lucasciacca.com/es/guide/)

# Cómo recupera y verifica TapeBytes los datos de un casete

Grabaste dos copias y el contador indica 115 de 116. Esa cifra cuenta piezas distintas. Veamos cómo TapeBytes valida cada pieza y cuándo puede reparar una pérdida.

## En esta página

- [¿Qué cuenta TapeBytes?](https://tapebytes.lucasciacca.com/es/guide/copias-crc-reed-solomon/#section-1)
- [¿Cómo sabe si una copia es válida?](https://tapebytes.lucasciacca.com/es/guide/copias-crc-reed-solomon/#section-2)
- [¿Cómo se verifica el archivo completo?](https://tapebytes.lucasciacca.com/es/guide/copias-crc-reed-solomon/#section-3)
- [¿Cuándo ayuda grabar dos copias?](https://tapebytes.lucasciacca.com/es/guide/copias-crc-reed-solomon/#section-4)
- [¿Cómo reconstruye un bloque el prototipo C60?](https://tapebytes.lucasciacca.com/es/guide/copias-crc-reed-solomon/#section-5)
- [¿Cómo lo compruebo en mi pletina?](https://tapebytes.lucasciacca.com/es/guide/copias-crc-reed-solomon/#section-6)

## ¿Qué cuenta TapeBytes?

TapeBytes divide el paquete en bloques numerados. El contador avanza cuando obtiene por primera vez un bloque válido para una posición. Dos copias del mismo bloque llenan la misma posición.

Con 115 de 116 falta una pieza. Hace falta leer una copia válida de ese bloque o contar con datos para reconstruirlo si el formato lo permite.

![Primera copia: se leen A y C. Segunda copia: se leen A y B. El resultado contiene A, B y C una vez cada uno.](https://tapebytes.lucasciacca.com/guide-figures/missing-block-es.webp)

Cuenta las columnas. La segunda copia aporta el B que faltaba. A ya era válido y el contador solo lo cuenta una vez.

## ¿Cómo sabe si una copia es válida?

Al codificar se calcula un valor corto a partir de los datos de cada bloque. Ese método se llama CRC32. TapeBytes repite el cálculo al recuperar el bloque.

Si las cifras difieren, descarta esa lectura. En FSK estándar, puede recuperar la pieza si encuentra después una copia que pasa la comprobación.

## ¿Cómo se verifica el archivo completo?

Con todos los bloques, TapeBytes comprueba el paquete reconstruido. Después calcula con SHA-256 una huella de los bytes de cada archivo y la compara con la guardada al codificar.

Cuando el resultado pasa estas comprobaciones, se puede descargar. Si conservas el original, también puedes comparar los archivos byte a byte.

## ¿Cuándo ayuda grabar dos copias?

En FSK estándar, TapeBytes repite los bloques. Si se daña el bloque A de la primera copia, puede usar el A que encuentra más adelante si supera el control.

En Datos estéreo, cada copia pasa por un canal distinto en otro momento. Ocupa más tiempo, pero da otra oportunidad de leer el bloque.

## ¿Cómo reconstruye un bloque el prototipo C60?

El prototipo DQPSK genera datos adicionales de reparación con Reed–Solomon. Esos valores, llamados paridad, se calculan a partir de los bloques del grupo.

Un grupo completo tiene 64 bloques de datos y ocho de reparación. En el gráfico llegan 60 de datos y los ocho de reparación. Se pueden reconstruir los cuatro ausentes. El límite se aplica a cada grupo por separado.

| Bloques de datos que faltan | Bloques de reparación válidos | Resultado del grupo |
| --- | --- | --- |
| 0 | De 0 a 8 | Bastan los bloques originales |
| 5 | 5 o más | Se pueden reconstruir los cinco bloques |
| 5 | 4 | Falta un bloque de reparación válido |
| 9 | 8 | La pérdida supera el margen de reparación |

![FSK elige una copia válida. En el ejemplo DQPSK, Reed–Solomon reconstruye cuatro bloques usando datos de reparación.](https://tapebytes.lucasciacca.com/guide-figures/redundancy-es.webp)

Arriba se lee la segunda copia de A. Abajo se reconstruyen cuatro bloques a partir de los datos de reparación disponibles.

## ¿Cómo lo compruebo en mi pletina?

Graba el mismo archivo pequeño con una y con dos copias sin cambiar de perfil ni de cableado. Compara la duración, los bloques distintos recuperados y el resultado de la comprobación final.

Para probar el prototipo, graba su propio WAV. Ese formato usa bloques de reparación y puede responder de otra manera cuando falta señal.

## Fuentes

- [NIST FIPS 180-4, función SHA-256](https://csrc.nist.gov/pubs/fips/180-4/upd1/final)
- [IETF RFC 5510, corrección Reed–Solomon](https://datatracker.ietf.org/doc/html/rfc5510)
- [Código de TapeBytes para la codificación FSK y los bloques](https://github.com/Silverkron/tapebytes/blob/main/src/assets/codec.js)
- [Capacidad y reparación del prototipo C60 en TapeBytes](https://github.com/Silverkron/tapebytes/blob/main/src/assets/turbo-archive.js)

## Guías relacionadas

- [Qué es Reed–Solomon y cómo recupera datos perdidos](https://tapebytes.lucasciacca.com/es/guide/codigo-reed-solomon/)
- [Cómo recuperar archivos de un WAV de casete](https://tapebytes.lucasciacca.com/es/guide/decodificar-wav-de-casete/)
- [Canales del casete: datos estéreo, referencia y mono](https://tapebytes.lucasciacca.com/es/guide/canales-estereo-referencia-mono/)
- [Cómo afecta la velocidad de la cinta a la recuperación](https://tapebytes.lucasciacca.com/es/guide/velocidad-de-cinta-wow-flutter/)
- [Cómo funciona el prototipo C60 en DQPSK estéreo](https://tapebytes.lucasciacca.com/es/guide/prototipo-c60-dqpsk-estereo/)

[Estimar capacidad en Codificar](https://tapebytes.lucasciacca.com/es/encode/)
