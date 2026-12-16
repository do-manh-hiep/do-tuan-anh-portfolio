import { useEffect, useState } from 'react';

interface VideoMeta {
  poster: string;
  aspectRatio: string;
  isVertical: boolean;
}

const metaCache = new Map<string, VideoMeta>();

export function useAutoVideoPoster(videoSrc?: string, fallbackPoster?: string): VideoMeta {
  const [meta, setMeta] = useState<VideoMeta>(() => {
    if (videoSrc && metaCache.has(videoSrc)) {
      return metaCache.get(videoSrc)!;
    }
    return {
      poster: fallbackPoster || '',
      aspectRatio: '16 / 10',
      isVertical: false,
    };
  });

  useEffect(() => {
    if (!videoSrc) return;
    if (metaCache.has(videoSrc)) {
      const cachedMeta = metaCache.get(videoSrc)!;
      queueMicrotask(() => setMeta(cachedMeta));
      return;
    }

    let cancelled = false;
    const tempVideo = document.createElement('video');
    tempVideo.src = videoSrc;
    tempVideo.muted = true;
    tempVideo.playsInline = true;
    tempVideo.preload = 'auto';

    const captureFrame = () => {
      if (cancelled) return;
      const w = tempVideo.videoWidth || 16;
      const h = tempVideo.videoHeight || 10;
      let generatedPoster = fallbackPoster || '';

      try {
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(tempVideo, 0, 0, w, h);
          generatedPoster = canvas.toDataURL('image/jpeg', 0.82);
        }
      } catch {
        // Bỏ qua nếu video từ domain ngoài chặn CORS
      }

      const result: VideoMeta = {
        poster: generatedPoster,
        aspectRatio: `${w} / ${h}`,
        isVertical: h > w,
      };
      metaCache.set(videoSrc, result);
      setMeta(result);
    };

    const handleLoadedData = () => {
      if (tempVideo.duration && tempVideo.duration > 0.15) {
        tempVideo.currentTime = 0.1;
      } else {
        captureFrame();
      }
    };

    tempVideo.addEventListener('loadeddata', handleLoadedData, { once: true });
    tempVideo.addEventListener('seeked', captureFrame, { once: true });

    return () => {
      cancelled = true;
      tempVideo.removeEventListener('loadeddata', handleLoadedData);
      tempVideo.removeEventListener('seeked', captureFrame);
      tempVideo.src = '';
    };
  }, [videoSrc, fallbackPoster]);

  return meta;
}