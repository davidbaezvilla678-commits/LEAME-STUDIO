/**
 * MÚSICA (pendiente)
 * ──────────────────
 * El video está cortado a ~115 BPM (un golpe cada 0.52 s). Para agregar la
 * música:
 *   1. Copia el archivo a  video/public/audio/musica.mp3  (con licencia de
 *      uso: biblioteca libre de regalías o música propia).
 *   2. Cambia `null` por "audio/musica.mp3" aquí abajo.
 *   3. Vuelve a exportar:  npm run render
 * Ideal: 110–120 BPM, con el primer golpe fuerte justo al inicio.
 */
export const MUSICA: string | null = null;

/* Volumen (0 a 1) y desvanecido al final, en cuadros. */
export const VOLUMEN = 0.9;
export const FADE_OUT = 30;
