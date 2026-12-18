import React, {type ReactNode} from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {PlayCircle} from 'lucide-react';

/**
 * Video tutorial de una página de tarea.
 *
 * - Con `src` (un MP4 en `static/videos/`, por ejemplo `/videos/pagar-con-yape.mp4`) lo muestra con
 *   el reproductor del navegador; `poster` es la imagen de portada (opcional, en la misma carpeta).
 * - Con `id` (el id de YouTube) incrusta el video de YouTube.
 * - Sin ninguno muestra «Video próximamente», para que la página ya tenga su lugar.
 *
 * Está registrado en `src/theme/MDXComponents.tsx`: se usa sin importarlo, así:
 * `<VideoTutorial src="/videos/abrir-caja.mp4" titulo="Cómo abrir la caja en Loble" />`.
 * La lista de videos y su guion está en `interno/videos-pendientes.md`.
 */
type Props = {
  id?: string;
  src?: string;
  poster?: string;
  titulo: string;
};

export default function VideoTutorial({id, src, poster, titulo}: Props): ReactNode {
  const videoId = (id ?? '').trim();
  const file = useBaseUrl((src ?? '').trim());
  const cover = useBaseUrl((poster ?? '').trim());
  if ((src ?? '').trim()) {
    return (
      <figure className="video-tutorial">
        <video className="video-tutorial__video" controls preload="metadata" playsInline poster={poster ? cover : undefined}>
          <source src={file} type="video/mp4" />
          Tu navegador no puede mostrar este video. <a href={file}>Descárgalo aquí</a>.
        </video>
        <figcaption className="video-tutorial__caption">{titulo}</figcaption>
      </figure>
    );
  }
  if (!videoId) {
    return (
      <div className="video-tutorial video-tutorial__pending" role="note">
        <PlayCircle size={22} aria-hidden="true" />
        <span>
          <strong>Video próximamente:</strong> {titulo}
        </span>
      </div>
    );
  }
  return (
    <figure className="video-tutorial">
      <div className="video-tutorial__frame">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}`}
          title={titulo}
          loading="lazy"
          allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
      <figcaption className="video-tutorial__caption">{titulo}</figcaption>
    </figure>
  );
}
