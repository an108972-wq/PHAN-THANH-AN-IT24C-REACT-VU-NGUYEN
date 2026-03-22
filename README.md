# ✈️ Evo Travel - Hệ Thống Đặt Tour Du Lịch

Chào mừng đến với dự án **Evo Travel**. Đây là một website đặt tour du lịch hoàn chỉnh với đầy đủ tính năng cho Khách hàng và Quản trị viên (Admin).

Dự án sử dụng **Node.js** làm Backend và **HTML/React (CDN)** làm Frontend.

---

## 🚀 Tính Năng Nổi Bật

### 1. Hệ thống dữ liệu thông minh
* **Tự động sinh dữ liệu:** Nếu chưa có dữ liệu, hệ thống tự động tạo ra **130 Tour** (30 Tour trong nước + 100 Tour quốc tế).
* **Database dạng file (JSON):** Dễ dàng quản lý, không cần cài đặt SQL hay Mongo.

### 2. Dành cho Khách Hàng
* Xem danh sách tour, tìm kiếm tour.
* Đăng ký / Đăng nhập tài khoản.
* **Đặt Tour:** Chọn tour và đặt vé.
* **Lịch sử đặt tour:** Xem lại trạng thái các tour đã đặt (Chờ xác nhận, Đã hủy...).
* Hủy tour nếu muốn.

### 3. Dành cho Admin (Quản Trị)
* **Thống kê doanh thu thực:** Chỉ tính tiền từ các đơn hàng thành công.
* Xem báo cáo số lượng đơn chờ, đơn hủy, tổng khách hàng.
* **Quản lý Tour:** Thêm tour mới, Xóa tour cũ.
* **Duyệt đơn hàng:** Chuyển trạng thái đơn từ "Chờ xử lý" sang "Đã xác nhận" hoặc "Hủy".

---

## 🛠 Yêu Cầu Cài Đặt

Máy tính của bạn cần cài sẵn:
* [Node.js](https://nodejs.org/) (Phiên bản 14 trở lên).

---

## ⚙️ Hướng Dẫn Chạy Dự Án (Cực Quan Trọng)

Vì để tối ưu dung lượng, code trên GitHub không bao gồm thư viện (`node_modules`). Bạn hãy làm theo các bước sau để chạy:

### Bước 1: Cài đặt thư viện
Mở Terminal (hoặc CMD/PowerShell) tại thư mục dự án và chạy lệnh:
```bash
npm install
```

### Bước 2: Chạy server
Sau khi cài đặt xong, chạy lệnh:
```bash
npm start
```

Server sẽ khởi động trên `http://localhost:5000`. Mở trình duyệt và truy cập địa chỉ này để sử dụng ứng dụng.

### Bước 3: Truy cập ứng dụng
- **Khách hàng:** Sử dụng giao diện chính để xem tour, đăng ký/đăng nhập, đặt tour.
- **Admin:** Đăng nhập với tài khoản `admin` / `123` để truy cập dashboard quản trị.

---

## 🛠 Công Nghệ Sử Dụng

- **Backend:** Node.js + Express.js
- **Frontend:** React (CDN) + HTML/CSS/JavaScript
- **UI Framework:** Tailwind CSS
- **Icons:** Font Awesome
- **HTTP Client:** Axios
- **Database:** JSON file (database.json - tự động tạo)

---

## 📁 Cấu Trúc Dự Án

```
d:\ReactJS\
├── server.js          # Backend server với API
├── index.html         # Frontend React app
├── package.json       # Dependencies và scripts
├── database.json      # Database tự động tạo (không commit)
├── README.md          # Tài liệu này
└── .gitignore         # Loại trừ node_modules và database.json
```

---

## 🔧 API Endpoints

### Tour Management
- `GET /api/tours` - Lấy danh sách tour (có tìm kiếm với query `q`)
- `GET /api/tours/:id` - Lấy chi tiết tour

### Booking Management
- `POST /api/bookings` - Đặt tour mới

### Authentication
- `POST /api/auth/login` - Đăng nhập
- `POST /api/auth/register` - Đăng ký tài khoản mới

### Admin (yêu cầu đăng nhập admin)
- `GET /api/admin/stats` - Thống kê tổng quan

---

## 📝 Lưu Ý

- Database `database.json` sẽ tự động tạo khi server chạy lần đầu nếu chưa có.
- Mật khẩu admin mặc định: `admin` / `123`.
- Dự án sử dụng port 5000, đảm bảo port này không bị chiếm dụng.

Chúc bạn sử dụng dự án thành công! 🎉