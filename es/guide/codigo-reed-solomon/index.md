<!-- Language: es -->

Source: https://tapebytes.lucasciacca.com/es/guide/codigo-reed-solomon/

Qué es Reed–Solomon y cómo recupera datos perdidos — TapeBytes

Entiende cómo la corrección Reed–Solomon recupera datos de redes, códigos QR y cintas. Incluye diagramas y bibliotecas de referencia.

[Guías técnicas](https://tapebytes.lucasciacca.com/es/guide/)

# Qué es Reed–Solomon y cómo recupera datos perdidos

El 24 de enero de 1986, Voyager 2 sobrevoló Urano. Cuando la señal de radio llegó a las antenas en la Tierra, habían pasado unas dos horas y 45 minutos desde que la sonda la había enviado. Por esa señal débil viajaban las imágenes del planeta, número a número. Si una parte llegaba alterada, pedir un reenvío y recibir la respuesta habría supuesto otras cinco horas y media de viaje de la señal. El equipo de la misión había preparado una forma de reparar los datos en tierra. Se llamaba Reed–Solomon.

## En esta página

- [¿Cómo recuperas un mensaje sin pedir que lo envíen otra vez?](https://tapebytes.lucasciacca.com/es/guide/codigo-reed-solomon/#section-1)
- [¿Cómo se reconstruyen los valores sin sus copias?](https://tapebytes.lucasciacca.com/es/guide/codigo-reed-solomon/#section-2)
- [¿En qué se distingue una pérdida de un error?](https://tapebytes.lucasciacca.com/es/guide/codigo-reed-solomon/#section-3)
- [¿Qué hace la comprobación y qué hace la reparación?](https://tapebytes.lucasciacca.com/es/guide/codigo-reed-solomon/#section-4)
- [¿Dónde se usa y cuánto cuesta?](https://tapebytes.lucasciacca.com/es/guide/codigo-reed-solomon/#section-5)
- [¿Cómo se aplica en una cinta de TapeBytes?](https://tapebytes.lucasciacca.com/es/guide/codigo-reed-solomon/#section-6)
- [¿Qué biblioteca conviene usar?](https://tapebytes.lucasciacca.com/es/guide/codigo-reed-solomon/#section-7)

## ¿Cómo recuperas un mensaje sin pedir que lo envíen otra vez?

El problema era anterior a Voyager. En los años cincuenta, Irving Reed y Gustave Solomon trabajaban en el Lincoln Laboratory para que los datos de radar llegaran intactos a través de enlaces con interferencias. Un método consistía en enviar el mismo mensaje varias veces y quedarse con el valor más frecuente en cada posición. Cada repetición ocupaba el enlace, y la mayoría aún podía equivocarse. En 1960, Reed y Solomon publicaron otra idea: calcular información adicional a partir de los datos originales y enviarla con el mensaje para poder repararlo al llegar.

Para verlo, imagina que envías el brillo de dos puntos de una imagen. El primero vale 1 y el segundo, 3. Antes de enviarlos añades un tercer número, la suma: 4. Llegan el primer valor y la suma. Falta el segundo, pero el receptor calcula 4 − 1 y recupera 3 con lo que ya tiene.

Quita ahora los dos valores originales. Queda el 4, que puede venir de 1 + 3 o de 2 + 2. Para elegir la respuesta correcta hace falta una segunda pista que aporte algo distinto sobre los mismos datos. Estos valores adicionales, calculados antes del envío, se llaman valores de paridad. En el siguiente ejemplo, dos valores de paridad permiten recuperar ambos originales.

![La primera recepción tarda dos horas y 45 minutos. En un reenvío hipotético, la petición y la segunda señal sumarían otras cinco horas y media.](https://tapebytes.lucasciacca.com/guide-figures/reed-solomon-resend-es.webp)

Compara el primer trayecto con los dos adicionales. Si en la Tierra ya hay suficiente información de reparación, se puede recuperar lo perdido sin esperar el reenvío.

## ¿Cómo se reconstruyen los valores sin sus copias?

En un gráfico, coloca el índice de la pieza en el eje horizontal y su valor en el vertical. Los datos originales son los puntos (0, 1) y (1, 3). Dibuja la recta que pasa por ambos y prolóngala a las posiciones 2 y 3. Sus valores de reparación son 5 y 7.

Supón ahora que solo llegan (2, 5) y (3, 7). Dibuja la recta que pasa por ellos y lee su altura en las posiciones 0 y 1. Recuperas 1 y 3. La información estaba en la relación entre los puntos, aunque faltaran los dos originales.

El dibujo utiliza una recta normal para hacer visible el principio. Reed–Solomon calcula en un cuerpo finito, un conjunto limitado de valores con reglas aritméticas definidas. La idea se amplía con polinomios, fórmulas capaces de describir curvas además de rectas.

![En el primer gráfico, los valores originales 1 y 3 definen los valores de reparación 5 y 7. El segundo reconstruye la recta y los originales con 5 y 7.](https://tapebytes.lucasciacca.com/guide-figures/reed-solomon-es.webp)

Lee la altura de la recta en 0 y 1 en el gráfico de la derecha. Solo hacen falta los dos puntos de reparación para recuperar 1 y 3.

## ¿En qué se distingue una pérdida de un error?

Si el receptor sabe qué posición es ilegible, tiene un borrado. Si llega un 6 en lugar de un 3 y parece normal, hay un error de posición desconocida. El decodificador tiene que descubrir tanto el lugar como el valor correcto.

Con dos valores de paridad, un decodificador que admite ambos casos corrige dos borrados o un error de posición desconocida. Dentro del grupo, cada error de posición desconocida consume dos unidades de redundancia y cada borrado, una. Algunas bibliotecas requieren que se marquen primero las piezas perdidas.

![Se envía 1, 3, 5, 7. Una fila muestra dos huecos. La otra contiene un 6 en lugar de un 3, resaltado para quien lee el gráfico.](https://tapebytes.lucasciacca.com/guide-figures/reed-solomon-loss-es.webp)

Las dos filas tienen dos valores de paridad. En la primera se conocen los huecos. En la última, el color te indica el 6 alterado. El receptor tiene que averiguar qué valor está mal.

## ¿Qué hace la comprobación y qué hace la reparación?

Un sistema real puede añadir a cada pieza un valor de control como un CRC. El receptor vuelve a calcularlo con los datos que llegaron. Si no coincide y se conoce el índice, el sistema puede descartar la pieza y tratarla como un borrado.

La paridad aporta la información necesaria para reconstruir el contenido. Añadirla con antelación es un ejemplo de corrección de errores hacia adelante (FEC, por sus siglas en inglés). Si llegan suficientes piezas válidas, el receptor puede completar el grupo sin esperar otro envío.

## ¿Dónde se usa y cuánto cuesta?

En una red con varios receptores, la paridad puede compensar paquetes perdidos. En almacenamiento distribuido ayuda a reconstruir fragmentos de un disco no disponible. En un código QR ayuda a corregir datos mal interpretados durante la lectura.

La protección consume espacio, ancho de banda o tiempo. Cuatro piezas de datos y dos de reparación suman seis, un 50 % más que los datos solos. La capacidad de reparación se aplica por grupo. Las pérdidas repartidas entre grupos cuentan por separado.

## ¿Cómo se aplica en una cinta de TapeBytes?

El prototipo C60 en modo DQPSK agrupa hasta 64 bloques de datos y añade ocho bloques de reparación por grupo. En un grupo completo, 60 bloques de datos válidos y al menos cuatro de reparación permiten recuperar los cuatro que faltan.

Con nueve bloques de datos perdidos, el grupo sigue incompleto incluso con los ocho bloques de reparación. En un grupo completo, esos ocho bloques añaden un 12,5 % al número de bloques de datos. Cada formato usa además espacio para sus señales de sincronización. En el modo FSK estándar, TapeBytes recupera bloques de las copias grabadas.

## ¿Qué biblioteca conviene usar?

Empieza por lo que recibe el sistema. Si el formato o un control separado identifica qué piezas descartar, busca una biblioteca para borrados. Si pueden llegar valores alterados que parecen normales, busca un decodificador que también corrija errores de posición desconocida.

Los enlaces llevan a los proyectos o a la documentación de sus responsables. Antes de combinar bibliotecas, comprueba los parámetros del código, el orden de los datos y la paridad, y la representación de las piezas.

| Lenguaje o entorno | Proyecto | Qué admite |
| --- | --- | --- |
| Java | [Backblaze JavaReedSolomon](https://github.com/Backblaze/JavaReedSolomon) | decodeMissing reconstruye piezas marcadas como perdidas. |
| JavaScript / TypeScript | [reed-solomon-erasure.wasm](https://github.com/autonomys/reed-solomon-erasure.wasm) | Recuperación de borrados con WebAssembly, en Node.js y navegadores. |
| Python | [reedsolo](https://pypi.org/project/reedsolo/) | Corrige errores y borrados. Sirve para comparar ambos casos. |
| Rust | [reed-solomon-erasure](https://docs.rs/reed-solomon-erasure/latest/reed_solomon_erasure/) | Genera paridad y reconstruye piezas perdidas. |
| Go | [klauspost/reedsolomon](https://github.com/klauspost/reedsolomon) | Reconstruct recupera piezas marcadas como perdidas. |
| Deno | [ZXing · @zxing/library](https://github.com/zxing-js/library/blob/master/src/index.ts#L550-L557) | Corrección de símbolos con parámetros QR. Probada en Deno con la importación predeterminada desde npm:@zxing/library@0.23.0. |
| PHP | [chillerlan/php-qrcode](https://github.com/chillerlan/php-qrcode) | Ejemplo de codificación y corrección Reed–Solomon en el formato QR. |

## Fuentes

- [MIT Lincoln Laboratory, el problema que dio origen a Reed–Solomon](https://www.ll.mit.edu/impact/empowering-digital-communications)
- [Reed y Solomon, artículo original de 1960](https://epubs.siam.org/doi/10.1137/0108018)
- [NASA, Reed–Solomon durante el sobrevuelo de Urano](https://ntrs.nasa.gov/citations/19860056298)
- [NASA, tiempo de viaje de la señal durante el sobrevuelo](https://ntrs.nasa.gov/api/citations/19910073731/downloads/19910073731.pdf#page=124)
- [Carnegie Mellon, introducción a los códigos Reed–Solomon](https://www.cs.cmu.edu/~guyb/realworld/reedsolomon/reed_solomon_codes.html)
- [RFC 5510, esquemas de corrección hacia adelante](https://www.rfc-editor.org/rfc/rfc5510.html)
- [Implementación Reed–Solomon del prototipo TapeBytes](https://github.com/Silverkron/tapebytes/blob/main/src/assets/turbo-archive.js)
- [Deno, importar módulos de npm](https://docs.deno.com/examples/npm/)
- [Backblaze JavaReedSolomon](https://github.com/Backblaze/JavaReedSolomon)
- [reed-solomon-erasure.wasm](https://github.com/autonomys/reed-solomon-erasure.wasm)
- [reedsolo](https://pypi.org/project/reedsolo/)
- [reed-solomon-erasure](https://docs.rs/reed-solomon-erasure/latest/reed_solomon_erasure/)
- [klauspost/reedsolomon](https://github.com/klauspost/reedsolomon)
- [ZXing · @zxing/library](https://github.com/zxing-js/library/blob/master/src/index.ts#L550-L557)
- [chillerlan/php-qrcode](https://github.com/chillerlan/php-qrcode)

## Guías relacionadas

- [Cómo recupera y verifica TapeBytes los datos de un casete](https://tapebytes.lucasciacca.com/es/guide/copias-crc-reed-solomon/)
- [Cómo funciona el prototipo C60 en DQPSK estéreo](https://tapebytes.lucasciacca.com/es/guide/prototipo-c60-dqpsk-estereo/)
- [Cómo recuperar archivos de un WAV de casete](https://tapebytes.lucasciacca.com/es/guide/decodificar-wav-de-casete/)

[Estimar capacidad en Codificar](https://tapebytes.lucasciacca.com/es/encode/)
