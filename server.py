#!/usr/bin/env python3
"""
Local HTTP Server cho website tóm tắt môn học IT09.BTL.021.
- Phục vụ tĩnh toàn bộ thư mục web_tom_tat/
- Tự động map /project-images/<tên_file> -> ../03_Bao_Cao/images/<tên_file>
  (không cần nhân đôi ảnh)
- Cung cấp API nhẹ /api/info để hiển thị thống kê tệp thật của dự án
- Tắt cache trình duyệt để sửa HTML/CSS/JS rồi F5 thấy ngay

Cách chạy:
  python3 server.py
  python3 server.py --port 8090
"""

from __future__ import annotations

import argparse
import functools
import http.server
import json
import mimetypes
import os
import urllib.parse
from pathlib import Path

WEB_DIR = Path(__file__).resolve().parent
PROJECT_DIR = WEB_DIR.parent
IMAGES_DIR = PROJECT_DIR / "03_Bao_Cao" / "images"
D09_IMAGES_DIR = PROJECT_DIR / "IT09_PhamDucLong_N09_D09" / "05_Hinh_Anh"


def count_files(root: Path, suffix: str) -> int:
    if not root.exists():
        return 0
    return sum(
        1
        for p in root.rglob(f"*{suffix}")
        if p.is_file() and "bin" not in p.parts and "obj" not in p.parts and "packages" not in p.parts
    )


class IT09Handler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self) -> None:
        self.send_header("Cache-Control", "no-store, must-revalidate")
        super().end_headers()

    def do_GET(self) -> None:
        parsed = urllib.parse.urlparse(self.path)
        path = urllib.parse.unquote(parsed.path)

        if path == "/api/info":
            payload = {
                "project_dir": PROJECT_DIR.name,
                "sql_count": count_files(PROJECT_DIR / "04_CSDL", ".sql"),
                "cs_count": count_files(PROJECT_DIR / "05_Chuong_Trinh", ".cs"),
                "rpt_count": count_files(PROJECT_DIR / "05_Chuong_Trinh", ".rpt"),
                "image_count": count_files(IMAGES_DIR, ".png"),
                "tex_count": count_files(PROJECT_DIR / "03_Bao_Cao", ".tex"),
            }
            data = json.dumps(payload, ensure_ascii=False).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(data)))
            self.end_headers()
            self.wfile.write(data)
            return

        if path.startswith("/project-images/") or path.startswith("/d09-images/"):
            if path.startswith("/project-images/"):
                base_dir = IMAGES_DIR
                rel = path[len("/project-images/") :]
            else:
                base_dir = D09_IMAGES_DIR
                rel = path[len("/d09-images/") :]
            target = (base_dir / rel).resolve()
            if not str(target).startswith(str(base_dir.resolve())) or not target.is_file():
                self.send_error(404, "Image not found")
                return
            mime, _ = mimetypes.guess_type(str(target))
            data = target.read_bytes()
            self.send_response(200)
            self.send_header("Content-Type", mime or "application/octet-stream")
            self.send_header("Content-Length", str(len(data)))
            self.end_headers()
            self.wfile.write(data)
            return

        super().do_GET()

    def log_message(self, format: str, *args) -> None:
        print(f"[IT09 Server] {self.address_string()} - {format % args}")


def main() -> None:
    parser = argparse.ArgumentParser(description="Local server cho web tóm tắt IT09.BTL.021")
    parser.add_argument("--host", default="127.0.0.1", help="Địa chỉ bind (mặc định: 127.0.0.1)")
    parser.add_argument(
        "--port",
        type=int,
        default=int(os.environ.get("PORT", "8080")),
        help="Cổng HTTP (mặc định: 8080)",
    )
    args = parser.parse_args()

    handler = functools.partial(IT09Handler, directory=str(WEB_DIR))
    server = http.server.ThreadingHTTPServer((args.host, args.port), handler)
    print(f"Website IT09.BTL.021 đang chạy tại: http://{args.host}:{args.port}")
    print(f"Thư mục web: {WEB_DIR}")
    print(f"Nguồn ảnh:   {IMAGES_DIR}")
    print("Nhấn Ctrl+C để dừng server.")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nĐã dừng server.")
        server.server_close()


if __name__ == "__main__":
    main()
