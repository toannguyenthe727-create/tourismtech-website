// ========== DỮ LIỆU MẪU ==========

// Danh sách địa điểm du lịch
let destinations = [
    { id: 1, name: "Vịnh Hạ Long", location: "Quảng Ninh", price: 2500000, image: "https://images.unsplash.com/photo-1558449028-b53a89d2a8b6?w=400", description: "Kỳ quan thiên nhiên thế giới" },
    { id: 2, name: "Phố cổ Hội An", location: "Quảng Nam", price: 1500000, image: "https://images.unsplash.com/photo-1558799400-87f5fd8ad8c5?w=400", description: "Di sản văn hóa thế giới" },
    { id: 3, name: "Sa Pa", location: "Lào Cai", price: 3000000, image: "https://images.unsplash.com/photo-1558799400-87f5fd8ad8c5?w=400", description: "Thị trấn sương mờ" },
    { id: 4, name: "Đà Lạt", location: "Lâm Đồng", price: 2200000, image: "https://images.unsplash.com/photo-1558799400-87f5fd8ad8c5?w=400", description: "Thành phố ngàn hoa" },
    { id: 5, name: "Phú Quốc", location: "Kiên Giang", price: 3500000, image: "https://images.unsplash.com/photo-1558449028-b53a89d2a8b6?w=400", description: "Đảo ngọc" }
];

// Danh sách người dùng
let users = [
    { id: 1, username: "admin", password: "admin123", role: "admin", email: "admin@tourismtech.com", fullname: "Quản trị viên", phone: "0987654321" },
    { id: 2, username: "user1", password: "user123", role: "user", email: "user1@example.com", fullname: "Nguyễn Văn A", phone: "0912345678" }
];

// Danh sách bài viết
let posts = [
    { id: 1, title: "Xu hướng du lịch thông minh 2025", content: "Nội dung bài viết...", date: "2025-01-15", image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=400" }
];

// Danh sách đặt tour
let bookings = [];

// Lưu dữ liệu vào localStorage
function saveDataToStorage() {
    localStorage.setItem('destinations', JSON.stringify(destinations));
    localStorage.setItem('posts', JSON.stringify(posts));
    localStorage.setItem('users', JSON.stringify(users));
    localStorage.setItem('bookings', JSON.stringify(bookings));
}

// Load dữ liệu từ localStorage
function loadDataFromStorage() {
    const savedUsers = localStorage.getItem('users');
    if (savedUsers) users = JSON.parse(savedUsers);
}

// Kiểm tra đăng nhập
function isLoggedIn() {
    return localStorage.getItem('currentUser') !== null;
}

function getCurrentUser() {
    return JSON.parse(localStorage.getItem('currentUser'));
}

function isAdmin() {
    const user = getCurrentUser();
    return user && user.role === 'admin';
}

// Cập nhật navbar
function updateNavbar() {
    const authNav = document.getElementById('authNav');
    if (authNav) {
        if (isLoggedIn()) {
            const user = getCurrentUser();
            authNav.innerHTML = `<a class="nav-link" href="#" onclick="logout()">Đăng xuất (${user.username})</a>`;
        } else {
            authNav.innerHTML = '<a class="nav-link" href="login.html">Đăng nhập</a>';
        }
    }
}

// Đăng xuất
function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}

// Hiển thị địa điểm
function displayDestinations(containerId) {
    const container = document.getElementById(containerId);
    if (container && destinations.length > 0) {
        container.innerHTML = destinations.map(dest => `
            <div class="col-md-4 mb-4">
                <div class="card h-100">
                    <img src="${dest.image}" class="card-img-top" style="height: 200px; object-fit: cover;">
                    <div class="card-body">
                        <h5 class="card-title">${dest.name}</h5>
                        <p>${dest.location}</p>
                        <p class="text-primary fw-bold">${dest.price.toLocaleString()} VND</p>
                        <a href="booking.html" class="btn btn-primary">Đặt tour</a>
                    </div>
                </div>
            </div>
        `).join('');
    }
}

// Khởi tạo khi trang load
document.addEventListener('DOMContentLoaded', function() {
    loadDataFromStorage();
    updateNavbar();
    
    if (document.getElementById('destinationsContainer')) {
        displayDestinations('destinationsContainer');
    }
    if (document.getElementById('featuredDestinations')) {
        displayDestinations('featuredDestinations');
    }
});