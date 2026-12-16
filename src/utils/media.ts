/** Đường dẫn tới file trong public/media, có tính base path của Vite. */
export function mediaUrl(dir: string, file: string) {
  return `${import.meta.env.BASE_URL}media/${dir}/${file}`;
}

/** Tên playlist HLS. Bản xem thử trên Claude dùng index.txt (VITE_PLAYLIST). */
export const PLAYLIST: string = import.meta.env.VITE_PLAYLIST || 'index.m3u8';
