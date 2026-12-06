import { useState, type CSSProperties, type ReactNode } from "react";

/**
 * Fotos subidas con el botón "Subir foto" de cada casillero del portfolio.
 * En la web real quedan solo en el navegador de quien las sube y no se
 * pueden reencuadrar. (La vista previa reemplaza este archivo por una
 * versión que las guarda y permite ajustarlas.)
 */
export function useSlotUploads() {
  const [uploads, setUploads] = useState<Record<string, string>>({});
  const [videos, setVideos] = useState<Record<string, boolean>>({});
  const busy: Record<string, boolean> = {};

  const upload = (key: string, file?: File) => {
    if (!file || !/^(image\/(png|jpe?g)|video\/(mp4|quicktime|webm))$/.test(file.type)) return;
    setUploads((prev) => ({ ...prev, [key]: URL.createObjectURL(file) }));
    setVideos((prev) => ({ ...prev, [key]: file.type.startsWith("video/") }));
  };

  const frameStyle = (_key: string): CSSProperties | undefined => undefined;
  const renderAdjust = (_key: string): ReactNode => null;

  const editingKey = null as string | null;

  const isVideo = (key: string) => Boolean(videos[key]);

  return { uploads, busy, upload, frameStyle, renderAdjust, editingKey, isVideo };
}
