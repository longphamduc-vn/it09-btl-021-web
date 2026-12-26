/* ==========================================================================
   data.js — Cấu trúc menu điều hướng và chỉ mục tìm kiếm nhanh
   Tách riêng để dễ thêm trang mới hoặc cập nhật từ khóa
   ========================================================================== */

window.SITE_DATA = {
  title: "IT09.BTL.021",
  subtitle: "Lập trình hướng sự kiện",
  nav: [
    {
      group: "Tổng quan",
      items: [
        { id: "home", label: "Trang chủ", icon: "⌂", href: "index.html" },
        { id: "kien-thuc", label: "Kiến thức môn học", icon: "📚", href: "pages/kien-thuc.html" },
        { id: "quy-trinh", label: "Quy trình & Phân công", icon: "🗂", href: "pages/quy-trinh.html" },
      ],
    },
    {
      group: "Bài tập lớn – Đề 09",
      items: [
        { id: "csdl", label: "Cơ sở dữ liệu (SQL)", icon: "🗄", href: "pages/csdl.html" },
        { id: "chuong-trinh", label: "Chương trình (WinForms)", icon: "💻", href: "pages/chuong-trinh.html" },
        { id: "bao-cao", label: "Báo cáo & Sơ đồ", icon: "📊", href: "pages/bao-cao.html" },
        { id: "kiem-thu", label: "Kiểm thử & Nộp bài", icon: "✓", href: "pages/kiem-thu.html" },
      ],
    },
    {
      group: "Hướng dẫn bảo vệ",
      items: [
        { id: "pham-duc-long", label: "Phạm Đức Long (Bản D09)", icon: "★", href: "pages/pham-duc-long.html" },
        { id: "luong-xu-ly", label: "Luồng xử lý các nút (D09)", icon: "⇄", href: "pages/luong-xu-ly.html" },
      ],
    },
  ],

  searchIndex: [
    { title: "Trang chủ – Tổng quan IT09.BTL.021", desc: "Đề 09: Quản lý nhân khẩu của một quận, Nhóm 9 CNT223, thống kê dự án trực tiếp từ server.", href: "index.html" },
    { title: "Lập trình hướng sự kiện & .NET Framework", desc: "Sự kiện, delegate, CLR, kiến trúc .NET, Visual Studio.", href: "pages/kien-thuc.html#chuong-1" },
    { title: "Windows Forms & Điều khiển cơ bản", desc: "Form, Label, Button, TextBox, ComboBox, ListBox, CheckBox, RadioButton.", href: "pages/kien-thuc.html#chuong-2" },
    { title: "DataGridView, ListView & Cơ chế sự kiện", desc: "ComboBox gắn dữ liệu, phân loại sự kiện, đăng ký event/delegate.", href: "pages/kien-thuc.html#chuong-3" },
    { title: "ADO.NET & Truy cập CSDL", desc: "SqlConnection, SqlCommand, SqlParameter, SqlDataReader, DataTable, Stored Procedure.", href: "pages/kien-thuc.html#chuong-4" },
    { title: "Crystal Reports & SQL Server", desc: "Báo cáo Push/Pull, Parameter, Group, Summary, View, SP, Trigger, 3NF.", href: "pages/kien-thuc.html#chuong-6" },
    { title: "Phân tích & Thiết kế hệ thống (BFD, DFD, ERD)", desc: "Sơ đồ ngữ cảnh, BFD, ma trận thực thể-chức năng, DFD, giả mã, bảng quyết định.", href: "pages/kien-thuc.html#chuong-9" },
    { title: "Quy trình 7 bước làm BTL IT09", desc: "Khảo sát, phân tích, thiết kế CSDL, cài đặt SQL, WinForms, Crystal Reports, kiểm thử & nộp.", href: "pages/quy-trinh.html#quy-trinh" },
    { title: "Bảng phân công Nhóm 9 (CNT223)", desc: "Khang, Khởi, Lưu Hoàng Long, Phạm Đức Long, Nguyễn Thành Nam — chia dọc theo phân hệ.", href: "pages/quy-trinh.html#phan-cong" },
    { title: "Khung chức năng BFD (20 Use-case)", desc: "5 nhóm chức năng: Quản trị hệ thống, Danh mục, Nhân khẩu-Hộ, Biến động, Tra cứu-Báo cáo.", href: "pages/quy-trinh.html#bfd" },
    { title: "Thiết kế 8 bảng CSDL QuanLyNhanKhau_N9", desc: "tblNhanVien, tblPhuong, tblToDanPho, tblQuanHe, tblNhanKhau, tblHoKhau, tblNguoiPhuThuoc, tblLichSuBienDong.", href: "pages/csdl.html#bang" },
    { title: "Đối chiếu 4 bảng gợi ý của đề bài", desc: "Lý do tách tblNhankhau thành tblNhanKhau + tblHoKhau và tối ưu tblNguoiPhuThuoc.", href: "pages/csdl.html#doi-chieu" },
    { title: "19 Ràng buộc toàn vẹn (RB01–RB19)", desc: "CHECK, UNIQUE, Trigger, SP Transaction, RB19 chủ hộ đủ 18 tuổi (fn_TuoiNhanKhau).", href: "pages/csdl.html#rang-buoc" },
    { title: "Quy ước Stored Procedure, View, Trigger & Mã lỗi", desc: "THROW 51xxx–55xxx, JSON parameter, ChayTatCa.cmd, ThuTu.txt.", href: "pages/csdl.html#quy-uoc" },
    { title: "Kiến trúc 4 tầng C# WinForms", desc: "DTO, DAL (Ket), BUS (GoiCSDL, KiemTra), GUI (GiaoDien, KieuHien).", href: "pages/chuong-trinh.html#kien-truc" },
    { title: "Danh sách Form theo phân hệ", desc: "frmDangNhap, frmChinh, frmPhuong, frmToDanPho, frmNhanKhau, frmHoKhau, frmTachHo, frmBaoTu...", href: "pages/chuong-trinh.html#forms" },
    { title: "Hệ thống phím tắt chung", desc: "Ctrl+1..6, Ctrl+H, Ctrl+R, Ctrl+T/G/D/B/K/M/U/E, F2, F5, Delete, Enter, Esc.", href: "pages/chuong-trinh.html#phim-tat" },
    { title: "5 mẫu Crystal Reports (Q1–Q6)", desc: "TongHopPhuong, DanhSachToDanPho, PhieuCuTruHo, BienDongToDanPho, DanhSachNhanVien.", href: "pages/bao-cao.html#danh-sach-bc" },
    { title: "Sơ đồ ERD, Activity, Sequence & Ảnh chụp màn hình", desc: "Xem trực tiếp erd.png, activity_tachho.png, sequence_baotu.png, ct_*.png.", href: "pages/bao-cao.html#so-do" },
    { title: "Kết quả kiểm thử & Tài khoản mẫu", desc: "28/28 ca CSDL, 45/45 ca BUS, 35 ảnh UI, admin / Admin@123, cskv01 / Cskv@123.", href: "pages/kiem-thu.html#ket-qua" },
    { title: "Checklist trước khi nộp bài", desc: "Xóa bin/obj/.vs, kiểm tra bàn phím, chạy ChayTatCa.cmd trên CSDL trống.", href: "pages/kiem-thu.html#checklist" },
    { title: "Phạm Đức Long – Hướng dẫn bảo vệ (Bản IT09_PhamDucLong_N09_D09)", desc: "QuanLyHoKhau.sln, CSDL QuanLyHoKhau_N09: phân công, demo, luồng NutLuu_Click & code thêm trường FK.", href: "pages/pham-duc-long.html" },
    { title: "Luồng chạy NutLuu_Click (frmTachHo, frmBaoTu)", desc: "GUI -> BUS (DieuLeHoKhau/DieuLeNhanKhau) -> DAL (KhoHoKhau) -> SP sp_NghiepVu_TachHo (65301–65307).", href: "pages/pham-duc-long.html#muc-3" },
    { title: "Code thêm trường mới liên kết bảng CSDL (FK)", desc: "6 bước trên bản D09: ALTER TABLE REFERENCES -> SP -> ThucThe.cs -> KhoHoKhau -> DieuLeHoKhau -> GUI.", href: "pages/pham-duc-long.html#muc-4" },
    { title: "Chức năng & Giao diện thật (Bản D09)", desc: "Ảnh màn hình thật (gồm 4 hộp thoại Tách/Nhập/Chuyển đi/Báo tử) & sơ đồ ngay trong trang Phạm Đức Long.", href: "pages/pham-duc-long.html#muc-2-giao-dien" },
    { title: "Chi tiết nghiệp vụ & luồng xử lý các nút (D09)", desc: "Toàn bộ luồng GUI → BUS → DAL → SQL cho frmHoKhau, Tách hộ, Nhập hộ, Chuyển đi, Báo tử, Khai sinh, Lịch sử, Báo cáo & bảng mã lỗi 65xxx.", href: "pages/luong-xu-ly.html" },
    { title: "Bảng tra mã lỗi SQL THROW 65101–65314", desc: "Ý nghĩa từng mã lỗi ở sp_NghiepVu_TachHo, NhapHo, ChuyenDi, BaoTu, KhaiSinh.", href: "pages/luong-xu-ly.html#ma-loi" },
  ],
};
