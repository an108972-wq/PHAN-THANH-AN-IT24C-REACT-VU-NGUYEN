const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const app = express();

const PORT = process.env.PORT || 5000;
const DB_FILE = path.join(__dirname, 'database.json');

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// ============================================================
// 1. KHO ẢNH CHẤT LƯỢNG CAO (Không bao giờ lỗi)
// ============================================================
const IMAGES = {
    sapa: "https://images.unsplash.com/photo-1504457047772-27faf1c00561?w=800&auto=format&fit=crop",
    hagiang: "https://images.unsplash.com/photo-1528127220108-1e6fb526c1d5?w=800&auto=format&fit=crop", // Mượn tạm ảnh núi non hùng vĩ
    halong: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&auto=format&fit=crop", // Vịnh
    ninhbinh: "https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=800&auto=format&fit=crop", // Sông nước
    danang: "https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?w=800&auto=format&fit=crop", // Cầu Vàng/Bà Nà
    hoian: "https://images.unsplash.com/photo-1557750255-c76072a7aad1?w=800&auto=format&fit=crop", // Phố cổ
    hue: "https://images.unsplash.com/photo-1590259677334-754641957248?w=800&auto=format&fit=crop", // Đại nội (tượng trưng)
    nhatrang: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop", // Biển
    dalat: "https://images.unsplash.com/photo-1625409579339-4d8253106e23?w=800&auto=format&fit=crop", // Thông/Rừng
    phuquoc: "https://images.unsplash.com/photo-1540202404-a6f29645756d?w=800&auto=format&fit=crop", // Đảo/Resort
    japan: "https://images.unsplash.com/photo-1528164344705-475426879f93?w=800&auto=format&fit=crop", // Nhật
    korea: "https://images.unsplash.com/photo-1538485399081-7191377e8241?w=800&auto=format&fit=crop", // Hàn
    thailand: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=800&auto=format&fit=crop", // Thái
    europe: "https://images.unsplash.com/photo-1499856831947-94275f75e5f3?w=800&auto=format&fit=crop", // Cầu/Châu Âu
    dubai: "https://images.unsplash.com/photo-1512453979798-5ea904ac22ac?w=800&auto=format&fit=crop", // Dubai
    singapore: "https://images.unsplash.com/photo-1565967511849-76a60a516170?w=800&auto=format&fit=crop" // Sing
};

// ============================================================
// 2. DANH SÁCH ĐỊA ĐIỂM MẪU (Để nhân bản lên 130 tour)
// ============================================================
const TOUR_TEMPLATES = [
    { name: "Hà Giang - Mùa Hoa Tam Giác Mạch", cat: "Miền Bắc", img: IMAGES.hagiang, price: 2500000 },
    { name: "Sapa - Chinh Phục Fansipan", cat: "Miền Bắc", img: IMAGES.sapa, price: 3200000 },
    { name: "Hạ Long - Du Thuyền 5 Sao", cat: "Miền Bắc", img: IMAGES.halong, price: 4500000 },
    { name: "Ninh Bình - Tràng An Bái Đính", cat: "Miền Bắc", img: IMAGES.ninhbinh, price: 1800000 },
    { name: "Đà Nẵng - Bà Nà Hills - Cầu Vàng", cat: "Miền Trung", img: IMAGES.danang, price: 3990000 },
    { name: "Hội An - Ký Ức Thời Gian", cat: "Miền Trung", img: IMAGES.hoian, price: 3500000 },
    { name: "Huế - Mộng Mơ Cố Đô", cat: "Miền Trung", img: IMAGES.hue, price: 2900000 },
    { name: "Nha Trang - Thiên Đường Biển Đảo", cat: "Miền Trung", img: IMAGES.nhatrang, price: 4200000 },
    { name: "Đà Lạt - Săn Mây Cầu Đất", cat: "Miền Trung", img: IMAGES.dalat, price: 2800000 },
    { name: "Phú Quốc - Grand World", cat: "Miền Nam", img: IMAGES.phuquoc, price: 5500000 },
    { name: "Nhật Bản - Mùa Hoa Anh Đào", cat: "Quốc Tế", img: IMAGES.japan, price: 25900000 },
    { name: "Hàn Quốc - Seoul - Nami", cat: "Quốc Tế", img: IMAGES.korea, price: 18900000 },
    { name: "Thái Lan - Bangkok - Pattaya", cat: "Quốc Tế", img: IMAGES.thailand, price: 7900000 },
    { name: "Pháp - Thụy Sĩ - Ý", cat: "Quốc Tế", img: IMAGES.europe, price: 55900000 },
    { name: "Dubai - Sa Mạc Safari", cat: "Quốc Tế", img: IMAGES.dubai, price: 32900000 },
    { name: "Singapore - Đảo Sentosa", cat: "Quốc Tế", img: IMAGES.singapore, price: 12900000 }
];

// ============================================================
// 3. HÀM TẠO 130 DATA TỰ ĐỘNG
// ============================================================
const createNewData = () => {
    console.log("🔄 Đang tạo mới 130 tour với ảnh chuẩn...");
    let tours = [];
    let idCounter = 100;

    // Chúng ta cần 130 tour. Lặp vòng tròn qua danh sách mẫu
    for (let i = 0; i < 130; i++) {
        // Lấy mẫu tour theo thứ tự (quay vòng)
        const template = TOUR_TEMPLATES[i % TOUR_TEMPLATES.length];
        
        // Tạo biến thể cho tên tour đỡ nhàm chán
        let variantName = template.name;
        let variantDays = "3N2Đ";
        
        if (i >= 16) { // Các tour sau sẽ có tên khác đi chút
            const types = ["Cao Cấp", "Giá Rẻ", "Trọn Gói", "Mùa Hè", "Mùa Thu", "Tết 2025", "VIP", "Tiết Kiệm"];
            const randomType = types[Math.floor(Math.random() * types.length)];
            variantName = `${template.name} (${randomType})`;
            variantDays = (3 + Math.floor(Math.random() * 3)) + "N" + (2 + Math.floor(Math.random() * 3)) + "Đ";
        }

        // Tạo giá ngẫu nhiên chênh lệch chút xíu
        const randomPrice = template.price + (Math.floor(Math.random() * 20) - 10) * 50000;

        tours.push({
            id: idCounter++,
            name: variantName,
            cat: template.cat,
            price: randomPrice,
            oldPrice: randomPrice * 1.3, // Giá cũ cao hơn 30%
            days: variantDays,
            start: template.cat === "Miền Bắc" ? "Hà Nội" : (template.cat === "Miền Nam" ? "HCM" : "Đà Nẵng/HN/HCM"),
            img: template.img, // Ảnh chuẩn từ mẫu
            desc: `Trải nghiệm hành trình ${variantName} đẳng cấp. Dịch vụ tiêu chuẩn 4-5 sao, hướng dẫn viên nhiệt tình.`
        });
    }

    // Đánh dấu 8 tour đầu tiên là HOT
    for(let i=0; i<8; i++) {
        tours[i].isFeatured = true;
    }

    return {
        users: [{ id: 1, username: 'admin', password: '123', role: 'admin', fullname: 'Admin Quản Trị' }],
        tours: tours,
        bookings: []
    };
};

// ============================================================
// 4. DATABASE HANDLING
// ============================================================

const initDB = () => {
    const data = createNewData();
    try {
        fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
        console.log("✅ Database đã được tạo mới thành công!");
    } catch (err) {
        console.error("Lỗi tạo DB:", err);
    }
    return data;
};

const getDB = () => {
    try {
        if (!fs.existsSync(DB_FILE)) return initDB();
        const data = JSON.parse(fs.readFileSync(DB_FILE, 'utf-8'));
        if (!data.tours || data.tours.length === 0) return initDB();
        return data;
    } catch (e) {
        return initDB();
    }
};

const saveDB = (data) => {
    try { fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2)); } catch(e){}
};

// ============================================================
// 5. API ROUTES
// ============================================================

// Lấy danh sách tour
app.get('/api/tours', (req, res) => {
    const { q } = req.query;
    let tours = getDB().tours;
    if (q) tours = tours.filter(t => t.name.toLowerCase().includes(q.toLowerCase()));
    res.json(tours);
});

// Lấy chi tiết 1 tour
app.get('/api/tours/:id', (req, res) => {
    const tour = getDB().tours.find(t => t.id == req.params.id);
    if (tour) res.json(tour);
    else res.status(404).json({ message: "Không tìm thấy tour" });
});

// Đặt tour
app.post('/api/bookings', (req, res) => {
    const db = getDB();
    const newBooking = {
        id: Date.now(),
        date: new Date().toLocaleDateString('vi-VN'),
        status: 'Chờ xác nhận',
        ...req.body
    };
    db.bookings.unshift(newBooking);
    saveDB(db);
    res.json({ success: true, msg: "Đặt tour thành công!" });
});

// Admin: Login
app.post('/api/auth/login', (req, res) => {
    const { username, password } = req.body;
    const user = getDB().users.find(u => u.username === username && u.password === password);
    res.json(user ? { success: true, user } : { success: false });
});

// Đăng ký tài khoản
app.post('/api/auth/register', (req, res) => {
    const { username, password, fullname, email } = req.body;
    const db = getDB();
    
    // Kiểm tra username đã tồn tại chưa
    if (db.users.find(u => u.username === username)) {
        return res.json({ success: false, msg: "Tên đăng nhập đã tồn tại!" });
    }
    
    // Tạo user mới
    const newUser = {
        id: Date.now(),
        username,
        password,
        fullname,
        email,
        role: 'user'
    };
    
    db.users.push(newUser);
    saveDB(db);
    res.json({ success: true, user: newUser });
});

// Admin: Update booking status
app.put('/api/admin/bookings/:id', (req, res) => {
    const { status } = req.body;
    const db = getDB();
    const booking = db.bookings.find(b => b.id == req.params.id);
    if (booking) {
        booking.status = status;
        saveDB(db);
        res.json({ success: true });
    } else {
        res.status(404).json({ success: false, msg: "Không tìm thấy booking" });
    }
});

// Admin: Get dashboard data
app.get('/api/admin/dashboard', (req, res) => {
    const db = getDB();
    res.json({
        tours: db.tours,
        bookings: db.bookings,
        users: db.users,
        stats: {
            revenue: db.bookings.filter(b => b.status === 'Đã xác nhận').reduce((sum, b) => sum + (parseInt(b.price)||0), 0),
            totalBookings: db.bookings.length,
            confirmedBookings: db.bookings.filter(b => b.status === 'Đã xác nhận').length,
            pendingBookings: db.bookings.filter(b => b.status === 'Chờ xác nhận').length,
            cancelledBookings: db.bookings.filter(b => b.status === 'Đã hủy').length,
            totalTours: db.tours.length
        }
    });
});

app.get('/api/admin/stats', (req, res) => {
    const db = getDB();
    // Chỉ tính doanh thu từ bookings đã xác nhận
    const confirmedBookings = db.bookings.filter(b => b.status === 'Đã xác nhận');
    res.json({
        revenue: confirmedBookings.reduce((sum, b) => sum + (parseInt(b.price)||0), 0),
        totalBookings: db.bookings.length,
        confirmedBookings: confirmedBookings.length,
        pendingBookings: db.bookings.filter(b => b.status === 'Chờ xác nhận').length,
        cancelledBookings: db.bookings.filter(b => b.status === 'Đã hủy').length,
        totalTours: db.tours.length
    });
});

app.listen(PORT, () => {
    console.log(`Server đang chạy tại http://localhost:${PORT}`);
});