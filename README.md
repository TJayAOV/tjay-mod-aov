# TJay Mod AOV — Website UI v1.0

Giao diện tĩnh ban đầu cho website TJay Mod AOV.

## Cấu trúc
- `index.html`: Trang chủ
- `mods/index.html`: Thư viện mod
- `post/index.html?id=mod-full-skin`: Trang bài viết mẫu
- `admin/index.html`: Bản xem trước giao diện quản trị
- `assets/css/style.css`: CSS dùng chung
- `assets/js/data.js`: Dữ liệu bài viết mẫu
- `assets/js/app.js`: Render trang chủ, thư viện, tìm kiếm
- `assets/js/post.js`: Render bài viết chi tiết

## Chạy thử
Mở `index.html` bằng trình duyệt hoặc deploy toàn bộ thư mục lên Cloudflare Pages.

## Thêm bài viết mẫu
Chỉnh `window.TJAY_POSTS` trong `assets/js/data.js`. Mỗi bài viết cần có `id` duy nhất, `title`, `category`, `version`, `date`, `status`, `excerpt` và `content`.

## Trạng thái tính năng
Đây mới là frontend tĩnh. Admin chưa có đăng nhập thật; dữ liệu chưa lưu vào database; YouTube Like/Subscribe chưa được xác minh; nút download chưa được kết nối với file thật. Các chức năng này cần backend, xác thực và cấu hình API an toàn ở giai đoạn tiếp theo.
