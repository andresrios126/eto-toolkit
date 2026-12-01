# 🎙️ Canto Pro

App web progresiva (PWA) independiente en español: **curso de canto de nivel avanzado**. Vive en la carpeta `musica/` del repositorio y se publica junto a ETO Toolkit en GitHub Pages (`…/musica/`). Funciona sin internet y se instala en la pantalla de inicio. Todo el progreso se guarda en el dispositivo.

## Módulos

| Módulo | Qué tiene |
|---|---|
| 📚 **Curso** | 8 unidades y 24 lecciones (respiración y apoyo, registros y passaggio, resonancia y formantes, agilidad, dinámica y vibrato, estilos, salud vocal, oído y musicalidad). Cada lección: teoría, puntos clave, práctica enlazada y cuestionario (se supera con 3/4). **Examen final** de 20 preguntas (80 %) al completar 12 lecciones. |
| 🎹 **Vocalizaciones** | 11 ejercicios (escala de 5, arpegios, novena legato, escala rossiniana, octavas en staccato, messa di voce, trino, sirena, intervalos, run pentatónico). El piano toca el patrón y el micrófono corrige la afinación nota por nota; se transpone medio tono por repetición. Modo "Escucha y repite" o "Con piano" (auriculares), tolerancia ±15/25/35 cents, tónicas y tempo ajustables. Al final: % de afinación, tendencia (alto/bajo) y, en la messa di voce, análisis del vibrato. |
| 🎯 **Monitor** | Afinador en vivo con aguja de cents, historial de 8 s y **análisis de vibrato** (velocidad en Hz, extensión en cents, centro y deriva) con diagnóstico (sano, wobble, trémolo). Bordón de referencia. |
| 👂 **Oído** | Reconocer intervalos (hasta la 9ª, ascendentes, descendentes y armónicos), reconocer acordes (tríadas y cuatriadas: maj7, 7, m7, m7♭5, dim7…) y **cantar intervalos** con verificación por micrófono. |
| 📏 **Tesitura** | Mide tu nota más grave y más aguda sostenidas y sugiere el tipo de voz (orientativo) con sus passaggi. Las vocalizaciones usan esta extensión. |
| 📈 **Progreso** | XP, racha, niveles (Calentando → Maestría), meta diaria, gráfica de 14 días, estadísticas por ejercicio, ajustes (Do-Re-Mi o C-D-E, sensibilidad del micrófono) y exportar/importar progreso. |

## Cómo funciona el audio

- **Detección de tono**: algoritmo YIN sobre el micrófono (sin cancelación de eco ni control de ganancia), de ~60 Hz a ~1400 Hz.
- **Puntuación**: se compara la *altura percibida* (media de ~180 ms, el centro del vibrato) con la nota objetivo, ignorando el ataque de cada nota.
- **Vibrato**: se quita la tendencia de la nota, la velocidad sale de los ciclos completos y la extensión del valor eficaz (amplitud = √2 · RMS).
- **Piano**: sintetizado con Web Audio (sin archivos de sonido).

## Desarrollo

Sin dependencias ni compilación: HTML + módulos ES. Para probar en local:

```bash
python3 -m http.server 8000   # desde la raíz del repositorio
# abrir http://localhost:8000/musica/
```

El micrófono requiere HTTPS o `localhost`. Al cambiar cualquier archivo, sube `CACHE_VERSION` en `musica/sw.js`.
