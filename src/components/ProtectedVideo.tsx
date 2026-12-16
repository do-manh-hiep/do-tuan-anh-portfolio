import { useEffect, useRef } from 'react';
import type Hls from 'hls.js';

interface Props {
  src: string;
  poster: string;
  title: string;
}

/**
 * Phát video dạng HLS mã hoá AES-128 (các đoạn .ts nhỏ, không có file mp4 trần).
 * Safari/iOS phát HLS trực tiếp; trình duyệt khác dùng hls.js qua MediaSource,
 * nên "Lưu video" chỉ trả về blob rỗng. Đây là rào cản, không phải DRM.
 */
export function ProtectedVideo({ src, poster, title }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    let hls: Hls | null = null;
    let cancelled = false;

    const tryPlay = () => {
      video.play().catch(() => {
        /* trình duyệt chặn autoplay có tiếng: người xem bấm Play */
      });
    };

    const isApple =
      /iPad|iPhone|iPod/.test(navigator.userAgent) ||
      (/Safari/.test(navigator.userAgent) && !/Chrome|Chromium|Edg/.test(navigator.userAgent));

    if (isApple && !src.endsWith('.txt') && video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = src;
      tryPlay();
    } else {
      import('hls.js/light').then(({ default: HlsLib }) => {
        if (cancelled) return;
        if (HlsLib.isSupported()) {
          hls = new HlsLib({ enableWorker: true, maxBufferLength: 20 });
          hls.loadSource(src);
          hls.attachMedia(video);
          hls.on(HlsLib.Events.MANIFEST_PARSED, tryPlay);
        } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
          video.src = src;
          tryPlay();
        }
      });
    }

    return () => {
      cancelled = true;
      hls?.destroy();
      video.removeAttribute('src');
      video.load();
    };
  }, [src]);

  return (
    <div className="pvideo" onContextMenu={(e) => e.preventDefault()}>
      <video
        ref={videoRef}
        poster={poster}
        controls
        playsInline
        preload="none"
        aria-label={title}
        controlsList="nodownload noplaybackrate noremoteplayback"
        disablePictureInPicture
        disableRemotePlayback
        onContextMenu={(e) => e.preventDefault()}
        onDragStart={(e) => e.preventDefault()}
      />
    </div>
  );
}
