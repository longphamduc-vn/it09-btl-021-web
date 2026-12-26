# Website Tóm tắt môn học IT09.BTL.021

Website HTML tĩnh (đã tách nhỏ từng tệp theo chuyên đề) kèm **local server Python** để xem, tìm kiếm nhanh và quản lý nội dung môn học **IT09 – Lập trình hướng sự kiện (Đề 09)**.

## Cấu trúc thư mục

```text
web_tom_tat/
├── index.html                  # Trang chủ & bảng điều khiển tổng quan
├── server.py                   # Local HTTP server (map ảnh & API /api/info)
├── start_server.sh             # Script chạy nhanh local server
├── assets/
│   ├── css/
│   │   ├── style.css           # Biến màu, typography, layout sidebar + topbar
│   │   └── components.css      # Card, table, badge, code, search modal, lightbox
│   └── js/
│       ├── data.js             # Cấu trúc menu & chỉ mục tìm kiếm nhanh (Ctrl+K)
│       └── app.js              # Logic chung (sidebar, dark mode, search, lightbox, copy)
└── pages/
    ├── kien-thuc.html          # Tóm tắt lý thuyết môn học IT09
    ├── quy-trinh.html          # Quy trình 7 bước, phân công Nhóm 9, BFD
    ├── csdl.html               # 8 bảng CSDL, đối chiếu đề bài, RB01–RB19, quy ước SP
    ├── chuong-trinh.html       # Kiến trúc 4 tầng WinForms, Form, phím tắt, mẫu code
    ├── bao-cao.html            # 5 mẫu Crystal Reports, sơ đồ ERD/UML & ảnh màn hình
    └── kiem-thu.html           # Kết quả kiểm thử, tài khoản mẫu, checklist nộp bài
```

## Chạy Local Server

```bash
cd web_tom_tat
python3 server.py
# hoặc đổi cổng:
python3 server.py --port 8090
# hoặc dùng script bash:
./start_server.sh 8090
```

Mở trình duyệt tại `http://127.0.0.1:8080`.

### Vì sao nên chạy qua `server.py`?
- Tự động phục vụ ảnh từ `../03_Bao_Cao/images/` qua đường dẫn `/project-images/<tên_ảnh>.png` (không cần sao chép trùng ảnh).
- Cung cấp API `/api/info` trả về số lượng tệp `.sql`, `.cs`, `.rpt`, `.png`, `.tex` thật trong thư mục dự án.
- Tắt cache trình duyệt (`Cache-Control: no-store`) để bạn chỉnh sửa HTML/CSS/JS rồi nhấn F5 là thấy ngay.

## Thêm trang mới
1. Tạo tệp HTML mới trong `pages/`.
2. Copy khung `<aside id="sidebar">` / `<header class="topbar">` từ một trang có sẵn và đặt `data-page="<id>"`, `data-root=".."`.
3. Khai báo thêm mục mới trong `assets/js/data.js` (`nav` và `searchIndex`).
