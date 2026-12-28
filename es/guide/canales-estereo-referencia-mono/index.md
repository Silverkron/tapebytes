<!-- Language: es -->

Source: https://tapebytes.lucasciacca.com/es/guide/canales-estereo-referencia-mono/

Canales del casete: datos estéreo, referencia y mono — TapeBytes

Descubre qué señal lleva cada canal y cómo distinguir una pausa normal de un problema de conexión.

[Guías técnicas](https://tapebytes.lucasciacca.com/es/guide/)

# Canales del casete: datos estéreo, referencia y mono

Un canal silencioso puede venir del propio WAV o de un problema de conexión. Veamos qué envía TapeBytes por la izquierda y por la derecha y cómo comparar ambos casos.

## En esta página

- [¿Qué pasa por la izquierda y por la derecha?](https://tapebytes.lucasciacca.com/es/guide/canales-estereo-referencia-mono/#section-1)
- [¿Cómo compruebo que los dos canales llegan a la pletina?](https://tapebytes.lucasciacca.com/es/guide/canales-estereo-referencia-mono/#section-2)
- [¿Dónde van las dos copias?](https://tapebytes.lucasciacca.com/es/guide/canales-estereo-referencia-mono/#section-3)
- [¿Cuándo se pueden ocupar mejor los dos canales?](https://tapebytes.lucasciacca.com/es/guide/canales-estereo-referencia-mono/#section-4)
- [¿Cómo sé si el silencio es un fallo?](https://tapebytes.lucasciacca.com/es/guide/canales-estereo-referencia-mono/#section-5)

## ¿Qué pasa por la izquierda y por la derecha?

En Mono, TapeBytes usa un solo canal de datos. En estéreo con referencia, los archivos van por el izquierdo mientras un tono continuo de 3.000 Hz en el derecho ayuda a seguir la velocidad de la cinta.

En Datos estéreo, los dos canales llevan datos. TapeBytes divide los archivos empaquetados en bloques numerados y puede enviar dos bloques distintos al mismo tiempo.

| Modo | Canal izquierdo | Canal derecho | Para qué sirve |
| --- | --- | --- | --- |
| Estéreo con referencia | Datos | Tono continuo de 3.000 Hz | Seguir la velocidad de la cinta |
| Datos estéreo | Bloques de datos | Otros bloques del mismo paquete | Usar las dos pistas para los datos |
| Mono | Un flujo de datos | Sin segunda pista | Usar un solo canal de audio |

## ¿Cómo compruebo que los dos canales llegan a la pletina?

Para grabar, conecta la salida de línea del ordenador a la entrada de la pletina. Para capturar, conecta la salida de la pletina a una entrada estéreo o a dos entradas separadas. Un conector de aspecto estéreo puede llevar una mezcla mono.

Compara las dos pistas de la captura o los dos medidores. La escucha de control en Decodificar reproduce el canal izquierdo. Para comprobar solo el derecho, expórtalo como WAV mono.

![Para grabar, LINE OUT del ordenador va a LINE IN de la pletina. Para capturar, la salida de la pletina va a la entrada del ordenador. Los canales se mantienen separados.](https://tapebytes.lucasciacca.com/guide-figures/stereo-connections-es.webp)

Sigue las flechas de la operación que quieras hacer. El recorrido cambia de sentido entre grabar y capturar. Izquierda y derecha siguen separadas.

## ¿Dónde van las dos copias?

Con una copia, A y B pueden grabarse juntos por canales distintos. El bloque C, si queda solo al final, deja un canal en silencio durante su intervalo.

Con dos copias en Datos estéreo, cada bloque aparece de nuevo en el otro canal y en otro momento. Si el derecho está reservado al tono de referencia, todas las copias van por la izquierda.

## ¿Cuándo se pueden ocupar mejor los dos canales?

Con tres bloques finales de duración similar y dos copias, TapeBytes puede emparejarlos en tres intervalos. El gráfico llama TVBLK004 al esquema anterior y TVBLK005 al cruzado. A₁ y A₂ son copias de A.

En el ejemplo, la duración baja de 30,70 a 25,90 segundos. Si un bloque acaba antes que su pareja, ese canal aún puede quedarse en silencio hasta la pareja siguiente.

| Intervalo | Izquierda | Derecha |
| --- | --- | --- |
| 1 | A₁ | B₁ |
| 2 | B₂ | C₁ |
| 3 | C₂ | A₂ |

![Dos distribuciones estéreo de los mismos tres bloques. El esquema anterior dura 30,70 segundos y el cruzado, 25,90 segundos.](https://tapebytes.lucasciacca.com/guide-figures/stereo-es.webp)

Sigue cada color por las dos pistas para encontrar ambas copias. Compara la duración en la parte superior de cada esquema.

## ¿Cómo sé si el silencio es un fallo?

Compara el WAV original y la captura. Si la pausa aparece en ambos, puede venir de la distribución de los bloques. Si solo aparece en la captura, revisa las conexiones y comprueba que la interfaz entrega dos canales separados.

Antes de llenar una cara, graba un archivo pequeño y prueba a recuperarlo con el modo y los cables que piensas usar.

## Fuentes

- [Manual de Audacity, grabación de fuentes USB](https://manual.audacityteam.org/man/recording_with_usb_turntables.html)
- [Código de TapeBytes para la codificación FSK y los bloques](https://github.com/Silverkron/tapebytes/blob/main/src/assets/codec.js)
- [Modos de audio y capacidad de TapeBytes](https://github.com/Silverkron/tapebytes/blob/main/docs/audio-modes.md)

## Guías relacionadas

- [Cómo afecta la velocidad de la cinta a la recuperación](https://tapebytes.lucasciacca.com/es/guide/velocidad-de-cinta-wow-flutter/)
- [¿Cuántos datos caben en un casete C60 o C90?](https://tapebytes.lucasciacca.com/es/guide/capacidad-de-datos-casete/)
- [Cómo recuperar archivos de un WAV de casete](https://tapebytes.lucasciacca.com/es/guide/decodificar-wav-de-casete/)
- [Cómo recupera y verifica TapeBytes los datos de un casete](https://tapebytes.lucasciacca.com/es/guide/copias-crc-reed-solomon/)

[Estimar capacidad en Codificar](https://tapebytes.lucasciacca.com/es/encode/)
