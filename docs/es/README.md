# TapeBytes — guardar archivos digitales en una cinta de casete

[English](../../README.md) · [Italiano](../it/README.md) · **Español** · [Deutsch](../de/README.md) · [Français](../fr/README.md)

**Convierte archivos pequeños en audio, grábalos en un casete y recupéralos desde el navegador.** TapeBytes es una aplicación gratuita para aficionados a la retroinformática y a la transmisión de datos mediante sonido. Genera señales FSK/4-FSK en WAV y verifica CRC32 y SHA-256 antes de ofrecer los archivos recuperados.

[Abrir TapeBytes en español](https://tapebytes.lucasciacca.com/es/) · [Guías técnicas ilustradas](https://tapebytes.lucasciacca.com/es/guide/#technical-guide-index) · [Guía práctica y problemas comunes](guia.md) · [Referencia técnica en inglés](../README.md)

![Casete animado de TapeBytes con detalles violetas e indicadores azules](../assets/cassette-preview.gif)

*Animación decorativa de la interfaz, no una captura real de cinta. [Imagen fija](../assets/cassette-preview.jpg).*

## Prueba sin grabadora

En Codificar, usa el archivo de ejemplo. Mantén Stereo y Tono de referencia activados; puedes quitar la introducción hablada. Genera el WAV, abre Decodificar, elige la fuente de archivo y verifica el WAV generado. Descarga el archivo cuando pase los controles de integridad. Esta prueba valida el software, no la grabación física.

## Modos de audio

| Modo | Izquierdo | Derecho |
| --- | --- | --- |
| Estéreo con referencia, predeterminado | Datos | Tono de 3 kHz para corregir variaciones de velocidad |
| Estéreo sin referencia | Bloques de datos | Otros bloques de datos |
| Mono | Datos | Sin uso |

FSK ofrece 300/600/1.200 bit/s y 4-FSK 1.200/2.400 bit/s, con 1/2/3/5 copias. Con dos copias estéreo, cada bloque se repite en el canal opuesto en otro momento. No mezcles ambos canales para obtener mono.

Una C60 tiene 30 minutos por cara y una C90 tiene 45. Con 4-FSK a 2.400 bit/s por canal, una C90 con datos estéreo admite unos **1,19 MB por cara con una copia** o **595 kB con dos**, antes de descontar metadatos e introducción hablada. Consulta la estimación de Codificar.

Para nuevos WAV estéreo, TapeBytes usa TVBLK005 si cruzar los últimos bloques acorta la grabación. El decodificador lee grabaciones anteriores y puede recuperar la sincronización sin la referencia de 3 kHz.

El [prototipo C60 DQPSK estéreo](../audio-modes.md#experimental-c60-prototype) estima **4,28 MB de datos empaquetados** entre ambas caras a 6.000 bit/s por canal. Es un cálculo de software que debe verificarse con la pletina y la cinta.

## Requisitos y límites

Usa una pletina con LINE IN/OUT y una interfaz estéreo para el modo de referencia. La captura necesita HTTPS o localhost y permiso de audio. El piloto ayuda con la velocidad, pero no repara muestras perdidas ni saturación. Conserva los originales. TapeBytes no es un conversor de música a MP3 ni un decodificador universal de cintas de ordenadores antiguos.

```sh
git clone https://github.com/Silverkron/tapebytes.git
cd tapebytes
npm run build
npm test
npm run dev
```

Requiere Node.js 22+ y Python 3; no necesita instalar paquetes npm. Abre [localhost:8765/es/](http://127.0.0.1:8765/es/).

El procesamiento de archivos es local, pero la configuración del sitio incluye Google Tag Manager. [Privacidad, en inglés](../privacy.md). Esta introducción y la guía están traducidas; la referencia técnica completa está en inglés. No hay actualmente una licencia general del proyecto: un repositorio público no concede por sí solo una licencia de código abierto.
