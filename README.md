# Portfolio Đỗ Tuấn Anh

Vite + React + TypeScript. Không còn phụ thuộc Webflow.

## Chạy
```
npm install
npm run dev      # xem thử
npm run build    # xuất ra dist/ (base: /do-tuan-anh-portfolio/ trong vite.config.ts)
```

## Sửa nội dung
Toàn bộ chữ nằm trong `src/data/`:
- `profile.ts`: tên, email, hero, proof bar, contact. `EXPERIENCE_YEARS` đổi số năm cho cả trang.
- `work.ts`: 4 case study video (mùa vụ, hook, brief, idea, beat sheet, bài học).
- `sections.ts`: How I work, Hook library, About, Experience, FAQ.
- `seo.ts`: title, description, ảnh chia sẻ.

## Video
Video phát từ `public/media/<tên>/`: HLS cắt đoạn 2–4 giây, mã hoá AES-128, có watermark tên.
Không có file mp4 nào được đưa lên web. Thêm video mới:
```
bash tools/make-hls.sh input.mp4 public/media/<ten-moi> <giây-lấy-poster>
```
rồi thêm một mục vào `WORK_CASES` trong `src/data/work.ts` với `mediaDir: '<ten-moi>'`.

Lưu ý: đây là rào cản, không phải DRM. Người xem vẫn quay màn hình được; watermark giữ tên tác giả.
Muốn chặn mạnh hơn (link hết hạn), chuyển video sang Cloudflare Stream hoặc Bunny Stream có signed URL.
