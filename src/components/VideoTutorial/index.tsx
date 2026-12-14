import React, {type ReactNode} from 'react';
import {PlayCircle} from 'lucide-react';

/**
 * Video tutorial de una página de tarea.
 *
 * - Con `id` (el id de YouTube, por ejemplo `dQw4w9WgXcQ`) incrusta el video.
 * - Sin `id` muestra el aviso «Video próximamente», para que la página ya tenga su lugar y
 *   solo falte pegar el id cuando el video exista.
 *
 * Está registrado en `src/theme/MDXComponents.tsx`: en cualquier página `.md`/`.mdx` se usa
 * sin importarlo, así: `<VideoTutorial id="" titulo="Cómo abrir la caja en Loble" />`.
 * La lista de videos que faltan y su guion está en `interno/videos-pendientes.md`.
 */
type Props = {
  id?: string;
  titulo: string;
};

export default function VideoTutorial({id, titulo}: Props): ReactNode {
  const videoId = (id ?? '').trim();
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
