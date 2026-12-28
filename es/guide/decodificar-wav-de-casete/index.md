<!-- Language: es -->

Source: https://tapebytes.lucasciacca.com/es/guide/decodificar-wav-de-casete/

Cómo recuperar archivos de un WAV de casete — TapeBytes

Prueba el WAV de ejemplo y descubre qué comprueba TapeBytes cuando recupera un archivo o detecta un bloque que falta.

[Guías técnicas](https://tapebytes.lucasciacca.com/es/guide/)

# Cómo recuperar archivos de un WAV de casete

Tienes un WAV que suena como una serie de pitidos. Veamos cómo TapeBytes vuelve del sonido al archivo original y qué puedes comprobar si la recuperación se queda a medias.

## En esta página

- [¿Qué WAV abro primero?](https://tapebytes.lucasciacca.com/es/guide/decodificar-wav-de-casete/#section-1)
- [¿Cómo encuentra TapeBytes el inicio de los datos?](https://tapebytes.lucasciacca.com/es/guide/decodificar-wav-de-casete/#section-2)
- [¿Cómo recupera los bytes a partir de los tonos?](https://tapebytes.lucasciacca.com/es/guide/decodificar-wav-de-casete/#section-3)
- [¿Qué significa 115 de 116 bloques?](https://tapebytes.lucasciacca.com/es/guide/decodificar-wav-de-casete/#section-4)
- [¿Cuándo puedo descargar el resultado?](https://tapebytes.lucasciacca.com/es/guide/decodificar-wav-de-casete/#section-5)
- [¿Qué reviso cuando falta un bloque?](https://tapebytes.lucasciacca.com/es/guide/decodificar-wav-de-casete/#section-6)

## Comprueba el ejemplo

[Descargar el texto original](https://tapebytes.lucasciacca.com/examples/tapebytes-demo.txt)
[Descargar el WAV de prueba](https://tapebytes.lucasciacca.com/examples/tapebytes-demo.wav)

## ¿Qué WAV abro primero?

Descarga el WAV de prueba. En Decodificar, selecciona Mono y ábrelo en Desde archivo. Deberías obtener tapebytes-demo.txt, de 15 bytes.

Para probar la cinta, usa un WAV capturado durante la reproducción. Si grabaste en estéreo, conserva izquierda y derecha por separado. El canal derecho puede llevar datos o un tono de referencia que ayuda a seguir la velocidad de la cinta.

## ¿Cómo encuentra TapeBytes el inicio de los datos?

Busca una secuencia breve de tonos, el preámbulo, que marca el inicio de cada bloque o pieza numerada. La cabecera identifica la pieza y dice cómo leer los tonos que siguen.

TapeBytes recalcula un valor de control llamado CRC. Si no coincide con el grabado, descarta la lectura. Si no encuentra una cabecera, puede volver a buscar cerca de las posiciones calculadas a partir de otros bloques válidos.

## ¿Cómo recupera los bytes a partir de los tonos?

En el ejemplo, un sonido grave indica 0 y uno agudo indica 1. TapeBytes decide qué tono hay en cada intervalo y reúne los bits de ocho en ocho para formar bytes.

Los intervalos pueden cambiar de duración en la cinta. TapeBytes puede seguir un tono de referencia o intentar alinear la lectura con los propios tonos de datos. Acepta el nuevo bloque si supera la comprobación.

## ¿Qué significa 115 de 116 bloques?

El contador indica cuántas piezas distintas se han recuperado. El bloque 7 ocupa un solo lugar aunque lo hayas grabado dos veces. Si una copia falla, TapeBytes puede usar otra que pase el control.

Con 115 de 116 todavía falta una pieza. Volver a leer un bloque que ya era válido deja el contador en 115.

![Primera copia: se leen A y C. Segunda copia: se leen A y B. El resultado contiene A, B y C una vez cada uno.](https://tapebytes.lucasciacca.com/guide-figures/missing-block-es.webp)

Cuenta las columnas. La segunda copia aporta el B que faltaba. A ya era válido y el contador solo lo cuenta una vez.

## ¿Cuándo puedo descargar el resultado?

Cuando tiene todos los bloques, TapeBytes reconstruye el paquete y lo comprueba. Los nombres y tamaños que contiene permiten separar los archivos.

TapeBytes calcula una huella del contenido de cada archivo con SHA-256 y la compara con la que se guardó al codificar. Si coincide, puedes descargarlo. El ejemplo contiene «TapeBytes demo» y un salto de línea.

![Ruta desde el audio hasta la búsqueda de bloques, la elección de una copia válida y la comprobación del archivo.](https://tapebytes.lucasciacca.com/guide-figures/decode-audio-es.webp)

Sigue el recorrido desde la captura. El CRC comprueba el bloque y SHA-256 comprueba el contenido al terminar de reconstruir el archivo.

## ¿Qué reviso cuando falta un bloque?

Prueba primero el WAV generado y después la captura de la cinta. Comprueba que grabaste hasta el final, que los canales previstos siguen separados y que la entrada no aplanó los picos del sonido.

Guarda los dos WAV para compararlos. Si otra captura pierde los mismos bloques, prueba una grabación corta con menor velocidad de datos o una copia adicional. Comprueba el contador y el archivo recuperado.

## Fuentes

- [Código de TapeBytes para la codificación FSK y los bloques](https://github.com/Silverkron/tapebytes/blob/main/src/assets/codec.js)
- [Alineación de los tonos FSK en TapeBytes](https://github.com/Silverkron/tapebytes/blob/main/src/assets/fsk-timing.js)
- [Creación de WAV y tono de referencia en TapeBytes](https://github.com/Silverkron/tapebytes/blob/main/src/assets/reference.js)
- [GNU Radio, sincronización de símbolos](https://wiki.gnuradio.org/index.php/Symbol_Sync)

## Guías relacionadas

- [Cómo convierte TapeBytes un archivo en audio para casete](https://tapebytes.lucasciacca.com/es/guide/convertir-archivos-en-audio/)
- [Qué guardan WAV y PCM en el audio para casete](https://tapebytes.lucasciacca.com/es/guide/formato-wav-pcm/)
- [Cómo afecta la velocidad de la cinta a la recuperación](https://tapebytes.lucasciacca.com/es/guide/velocidad-de-cinta-wow-flutter/)
- [Cómo recupera y verifica TapeBytes los datos de un casete](https://tapebytes.lucasciacca.com/es/guide/copias-crc-reed-solomon/)

[Abre el decodificador de audio de casete](https://tapebytes.lucasciacca.com/es/decode/)
