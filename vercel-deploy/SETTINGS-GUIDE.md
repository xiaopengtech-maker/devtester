# 📖 Hướng dẫn sử dụng Settings

## Tổng quan

Hệ thống bao gồm 2 trang chính:
- **index.html**: Trang tạo link thanh toán MoMo
- **settings.html**: Trang cấu hình ISDN và Token

## 🔧 Cách sử dụng

### Bước 1: Cấu hình ISDN và Token

1. Truy cập trang **Settings** (click nút "⚙️ Cài đặt" trên trang chủ)
2. Nhập thông tin:
   - **ISDN**: Số điện thoại Viettel (bắt đầu bằng 84)
     - Ví dụ: `84866793764`
   - **Token**: Token từ Viettel API
     - Ví dụ: `3c4ac9ef-7566-4601-bfa7-b08649849c60-d2ViXzg0ODY2NzkzNzY0`

3. Click **"💾 Lưu cấu hình"**

### Bước 2: Lấy Token từ Extension

Nếu bạn đã cài đặt Chrome Extension "Viettel Token Getter":

1. Truy cập: https://viettel.vn/vx/nap-tien-qua-tai-khoan-ngan-hang/
2. Extension sẽ tự động bắt token
3. Click vào icon extension để xem token
4. Copy token và ISDN
5. Paste vào trang Settings

### Bước 3: Test API

1. Sau khi lưu cấu hình, click **"🚀 Test kết nối API"**
2. Nếu thành công, bạn sẽ thấy thông báo: "✅ Test API thành công!"
3. Nếu thất bại, kiểm tra lại ISDN và Token

### Bước 4: Tạo Link Thanh Toán

1. Quay lại trang chủ (click "← Quay lại")
2. Click **"Tạo Link Thanh Toán"**
3. Hệ thống sẽ tự động sử dụng cấu hình đã lưu
4. Link thanh toán sẽ được tạo và hiển thị

## 📋 Các tính năng Settings

### 1. Lưu cấu hình
- Cấu hình được lưu vào **localStorage** của trình duyệt
- Không cần đăng nhập
- Tự động load khi mở lại trang

### 2. Cấu hình mặc định
- Click **"🔄 Mặc định"** để reset về cấu hình mẫu
- Hữu ích khi muốn test nhanh

### 3. Xóa cấu hình
- Click **"🗑️ Xóa"** để xóa toàn bộ cấu hình
- Cần xác nhận trước khi xóa

### 4. Preview cấu hình
- Xem cấu hình hiện tại đang được lưu
- Token được hiển thị rút gọn để bảo mật

### 5. Test API
- Kiểm tra kết nối với Viettel API
- Xác nhận ISDN và Token hợp lệ

## 🔒 Bảo mật

### Lưu trữ cục bộ
- Cấu hình được lưu trong **localStorage** của trình duyệt
- Chỉ có thể truy cập từ domain của bạn
- Không được gửi đến server nào khác

### Token bảo mật
- Token được mã hóa trong localStorage
- Không hiển thị đầy đủ trên giao diện
- Chỉ sử dụng khi gọi API

## 🛠️ Troubleshooting

### Lỗi: "ISDN phải bắt đầu bằng 84"
**Nguyên nhân:** ISDN không đúng định dạng

**Giải pháp:**
- Đảm bảo ISDN bắt đầu bằng `84`
- Ví dụ đúng: `84866793764`
- Ví dụ sai: `0866793764` hoặc `866793764`

### Lỗi: "Token không đúng định dạng"
**Nguyên nhân:** Token không hợp lệ

**Giải pháp:**
- Token phải có định dạng: `UUID-base64`
- Ví dụ: `3c4ac9ef-7566-4601-bfa7-b08649849c60-d2ViXzg0ODY2NzkzNzY0`
- Lấy token mới từ extension hoặc trang Viettel

### Lỗi: "Test API thất bại"
**Nguyên nhân:** ISDN hoặc Token không hợp lệ

**Giải pháp:**
1. Kiểm tra lại ISDN và Token
2. Lấy token mới từ trang Viettel
3. Đảm bảo kết nối internet ổn định
4. Xem Console (F12) để biết chi tiết lỗi

### Cấu hình không được lưu
**Nguyên nhân:** localStorage bị vô hiệu hóa

**Giải pháp:**
1. Kiểm tra cài đặt trình duyệt
2. Cho phép cookies và localStorage
3. Không sử dụng chế độ ẩn danh (Incognito)

### Link thanh toán không được tạo
**Nguyên nhân:** Chưa cấu hình hoặc cấu hình sai

**Giải pháp:**
1. Vào Settings và kiểm tra cấu hình
2. Test API để xác nhận cấu hình hợp lệ
3. Lưu lại cấu hình trước khi tạo link

## 📊 Cấu trúc dữ liệu

### localStorage Key
```
viettel_payment_config
```

### Cấu trúc JSON
```json
{
  "isdn": "84866793764",
  "token": "3c4ac9ef-7566-4601-bfa7-b08649849c60-d2ViXzg0ODY2NzkzNzY0",
  "lang": "vi",
  "pay_code": "topup_web"
}
```

## 🔄 Flow hoạt động

```
1. User mở Settings
   ↓
2. Nhập ISDN và Token
   ↓
3. Click "Lưu cấu hình"
   ↓
4. Dữ liệu được lưu vào localStorage
   ↓
5. User quay lại trang chủ
   ↓
6. Click "Tạo Link Thanh Toán"
   ↓
7. index.html đọc config từ localStorage
   ↓
8. Gửi request đến /api/payment với config
   ↓
9. payment.js nhận config và gọi Viettel API
   ↓
10. Trả về link thanh toán
```

## 💡 Tips

### 1. Sử dụng Extension
- Cài đặt Chrome Extension để tự động lấy token
- Tiện lợi hơn việc lấy token thủ công

### 2. Backup cấu hình
- Copy cấu hình từ Preview section
- Lưu vào file text để backup

### 3. Test trước khi sử dụng
- Luôn test API sau khi cấu hình
- Đảm bảo token còn hiệu lực

### 4. Cập nhật token định kỳ
- Token có thể hết hạn
- Lấy token mới khi cần thiết

## 📞 Hỗ trợ

Nếu gặp vấn đề:
1. Kiểm tra Console (F12) để xem log
2. Đọc phần Troubleshooting ở trên
3. Xem file README.md chính

---

**Chúc bạn sử dụng thành công! 🎉**
