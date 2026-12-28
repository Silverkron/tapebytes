<!-- Language: es -->

Source: https://tapebytes.lucasciacca.com/es/guide/formato-wav-pcm/

Qué guardan WAV y PCM en el audio para casete — TapeBytes

Descubre qué significan 48 kHz y 16 bits y por qué el WAV de prueba ocupa más que el texto que contiene.

[Guías técnicas](https://tapebytes.lucasciacca.com/es/guide/)

# Qué guardan WAV y PCM en el audio para casete

El WAV de prueba dura unos cuatro segundos y ocupa aproximadamente 385 kB. TapeBytes recupera de ese sonido un texto de 15 bytes. Para entender la diferencia, veamos qué guarda el WAV.

## En esta página

- [¿Qué hay dentro de un WAV?](https://tapebytes.lucasciacca.com/es/guide/formato-wav-pcm/#section-1)
- [¿Qué significan 48 kHz y 16 bits?](https://tapebytes.lucasciacca.com/es/guide/formato-wav-pcm/#section-2)
- [¿Cómo encuentra el reproductor el comienzo del audio?](https://tapebytes.lucasciacca.com/es/guide/formato-wav-pcm/#section-3)
- [¿Por qué el WAV ocupa tanto más que el texto?](https://tapebytes.lucasciacca.com/es/guide/formato-wav-pcm/#section-4)
- [¿Cómo guardo una captura de cinta?](https://tapebytes.lucasciacca.com/es/guide/formato-wav-pcm/#section-5)

## Comprueba el ejemplo

[Descargar el texto original](https://tapebytes.lucasciacca.com/examples/tapebytes-demo.txt)
[Descargar el WAV de prueba](https://tapebytes.lucasciacca.com/examples/tapebytes-demo.wav)

## ¿Qué hay dentro de un WAV?

El WAV contiene los números necesarios para reproducir un sonido. Cada número representa el nivel de la señal en un instante y se llama muestra. La cabecera indica cómo leer esos valores.

TapeBytes genera tonos a partir de los datos y guarda sus muestras directamente. Esta representación se llama PCM. Un reproductor reconstruye el sonido y TapeBytes interpreta además sus tonos para recuperar el texto.

## ¿Qué significan 48 kHz y 16 bits?

A 48 kHz se guardan 48.000 muestras por segundo y canal. Un ciclo de un tono de 1.200 Hz ocupa 40 muestras y un ciclo a 2.400 Hz ocupa 20.

Cada muestra de 16 bits ocupa dos bytes. En mono hay un valor por instante. En estéreo se guarda primero el izquierdo y luego el derecho, cuatro bytes en total. El gráfico amplía las primeras muestras de uno de los tonos del ejemplo.

![Gráfico de las primeras 24 muestras de uno de los tonos del WAV de prueba.](https://tapebytes.lucasciacca.com/guide-figures/wav-pcm-es.webp)

Cada punto es un valor guardado en el WAV. La línea guía la vista entre las muestras consecutivas.

## ¿Cómo encuentra el reproductor el comienzo del audio?

El formato agrupa la información en secciones con nombre y tamaño. RIFF abre el archivo, fmt describe las muestras y data las contiene.

En el WAV de prueba hay 44 bytes antes de las muestras. Otros WAV válidos pueden incluir más secciones. El reproductor sigue sus tamaños para encontrar data.

![En el WAV de prueba, RIFF parte del byte 0, fmt del 12, data del 36 y las muestras comienzan en el 44.](https://tapebytes.lucasciacca.com/guide-figures/wav-header-es.webp)

El reproductor encuentra primero cómo leer el sonido. El byte 44 es el primero de los 385.280 bytes de muestras.

## ¿Por qué el WAV ocupa tanto más que el texto?

Multiplica 48.000 instantes por segundo por dos bytes en mono o cuatro en estéreo. Obtienes 96.000 o 192.000 bytes por segundo. El WAV guarda también los tonos iniciales y los datos de control.

El ejemplo mono contiene 192.640 muestras. Con dos bytes por muestra y 44 bytes iniciales, son 385.324 bytes. Los 15 bytes del texto se recuperan al interpretar los tonos.

| PCM a 48 kHz y 16 bits | Bytes por instante | Bytes de audio por segundo |
| --- | --- | --- |
| Mono | 2 | 96.000 |
| Stereo | 4 | 192.000 |

## ¿Cómo guardo una captura de cinta?

Exporta en WAV PCM y mantén separados los canales de una grabación estéreo. La compresión de audio con pérdida y la reducción de ruido pueden cambiar los tonos que necesita TapeBytes.

Si la interfaz capturó a 44.100 muestras por segundo, conserva esa frecuencia en el archivo. TapeBytes puede adaptar las muestras. Cambiar solo el valor declarado a 48.000 aceleraría el sonido.

## Fuentes

- [Microsoft, referencia de RIFF y WAVE](https://learn.microsoft.com/en-us/windows/win32/xaudio2/resource-interchange-file-format--riff-)
- [Microsoft, campos de WAVEFORMATEX](https://learn.microsoft.com/en-us/windows/win32/wmdm/-waveformatex)
- [Biblioteca del Congreso, formato WAVE con PCM lineal](https://www.loc.gov/preservation/digital/formats/fdd/fdd000002.shtml)
- [Creación de WAV y tono de referencia en TapeBytes](https://github.com/Silverkron/tapebytes/blob/main/src/assets/reference.js)

## Guías relacionadas

- [Cómo convierte TapeBytes un archivo en audio para casete](https://tapebytes.lucasciacca.com/es/guide/convertir-archivos-en-audio/)
- [Cómo recuperar archivos de un WAV de casete](https://tapebytes.lucasciacca.com/es/guide/decodificar-wav-de-casete/)
- [Cómo funcionan FSK y 4-FSK en audio para casete](https://tapebytes.lucasciacca.com/es/guide/modulacion-fsk-4fsk/)
- [Canales del casete: datos estéreo, referencia y mono](https://tapebytes.lucasciacca.com/es/guide/canales-estereo-referencia-mono/)

[Estimar capacidad en Codificar](https://tapebytes.lucasciacca.com/es/encode/)
