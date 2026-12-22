import React, {type ReactNode, useEffect, useState} from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {PlayCircle} from 'lucide-react';

/**
 * Video tutorial de una página de tarea.
 *
 * - Con `src` (un MP4 en `static/videos/`, por ejemplo `/videos/pagar-con-yape.mp4`) lo muestra con
 *   el reproductor del navegador; `poster` es la imagen de portada (opcional, en la misma carpeta).
 * - `vertical` (opcional) es la versión 9:16 del mismo video (`/videos/vertical/…`): en un celular (menos de
 *   600 px) se reproduce esa, y debajo queda el enlace para abrirla o compartirla.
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
  vertical?: string;
  titulo: string;
};

function usePhone(): boolean {
  const [phone, setPhone] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 599px)');
    const on = () => setPhone(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return phone;
}

export default function VideoTutorial({id, src, poster, vertical, titulo}: Props): ReactNode {
  const videoId = (id ?? '').trim();
  const {siteConfig} = useDocusaurusContext();
  const ver = String(siteConfig.customFields?.assetVersion ?? '');
  const bust = (u: string) => (u && ver ? `${u}?v=${ver}` : u);
  const file = bust(useBaseUrl((src ?? '').trim()));
  const cover = bust(useBaseUrl((poster ?? '').trim()));
  const tall = bust(useBaseUrl((vertical ?? '').trim()));
  const phone = usePhone();
  if ((src ?? '').trim()) {
    const useTall = phone && !!(vertical ?? '').trim();
    const shown = useTall ? tall : file;
    return (
      <figure className="video-tutorial">
        <video
          key={shown}
          className={useTall ? 'video-tutorial__video video-tutorial__video--vertical' : 'video-tutorial__video'}
          controls
          preload="metadata"
          playsInline
          poster={poster && !useTall ? cover : undefined}>
          <source src={shown} type="video/mp4" />
          Tu navegador no puede mostrar este video. <a href={shown}>Descárgalo aquí</a>.
        </video>
        <figcaption className="video-tutorial__caption">
          {titulo}
          {(vertical ?? '').trim() ? (
            <>
              {' · '}
              <a href={useTall ? file : tall} target="_blank" rel="noopener">
                {useTall ? 'Ver en horizontal' : 'Versión para celular'}
              </a>
            </>
          ) : null}
        </figcaption>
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
