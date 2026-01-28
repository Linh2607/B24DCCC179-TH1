# Hướng Dẫn Trò Chơi Đoán Số (Guess Game)

## 📋 Tổng Quan

Đây là một trò chơi đoán số được xây dựng trên nền tảng Umi React. Người chơi sẽ có 10 lượt để đoán một số ngẫu nhiên từ 1 đến 100.

## 🎮 Các Yêu Cầu Được Thực Hiện

✅ Hệ thống sinh ra số ngẫu nhiên từ 1 đến 100
✅ Người chơi có 10 lượt dự đoán mỗi ván chơi
✅ Sau mỗi lần đoán, hệ thống phản hồi:
  - "Bạn đoán quá thấp!" nếu số dự đoán < số bí mật
  - "Bạn đoán quá cao!" nếu số dự đoán > số bí mật
  - "Chúc mừng! Bạn đã đoán đúng!" nếu người chơi đoán đúng
✅ "Bạn đã hết lượt! Số đúng là [số]." nếu hết 10 lượt không đoán đúng
✅ Chia component hợp lý
✅ Code có comment rõ ràng

## 📁 Cấu Trúc Thư Mục

```
src/pages/GuessGame/
├── index.tsx              # Component chính quản lý game state
├── index.less             # Styling cho trang chính
└── components/
    ├── GameBoard.tsx      # Hiển thị lịch sử dự đoán
    ├── GameBoard.less     # Styling bảng
    ├── GuessInput.tsx     # Component nhập số dự đoán
    ├── GuessInput.less    # Styling input
    ├── GameResult.tsx     # Hiển thị thông báo kết quả
    ├── GameResult.less    # Styling kết quả
    ├── GameStats.tsx      # Hiển thị thống kê trò chơi
    └── GameStats.less     # Styling thống kê
```

## 🏗️ Các Component

### 1. **GuessGame (index.tsx)** - Component Chính
- **Chức năng**: Quản lý toàn bộ game state
- **State quản lý**:
  - `secretNumber`: Số bí mật được sinh ngẫu nhiên
  - `guesses`: Mảng lưu các dự đoán của người chơi
  - `gameStatus`: Trạng thái trò chơi (playing/won/lost)
  - `message`: Thông báo phản hồi
- **Hàm chính**:
  - `startNewGame()`: Khởi tạo trò chơi mới
  - `handleGuess(guess)`: Xử lý dự đoán của người chơi

### 2. **GameBoard (GameBoard.tsx)** - Bảng Dự Đoán
- **Chức năng**: Hiển thị toàn bộ lịch sử dự đoán
- **Tính năng**:
  - Hiển thị từng dự đoán với màu khác nhau:
    - 🟢 Xanh: Dự đoán đúng
    - 🔵 Xanh dương: Dự đoán quá thấp
    - 🔴 Đỏ: Dự đoán quá cao
  - Hiển thị số bí mật khi game kết thúc

### 3. **GuessInput (GuessInput.tsx)** - Nhập Dự Đoán
- **Chức năng**: Cho phép người chơi nhập số dự đoán
- **Tính năng**:
  - Input field chỉ chấp nhận số từ 1-100
  - Nút gửi dự đoán
  - Hỗ trợ Enter để gửi nhanh
  - Thông báo lỗi nếu input không hợp lệ

### 4. **GameResult (GameResult.tsx)** - Thông Báo Kết Quả
- **Chức năng**: Hiển thị thông báo phản hồi dự đoán
- **Tính năng**:
  - Alert thay đổi màu theo trạng thái:
    - 🟢 Xanh: Dự đoán đúng
    - 🔴 Đỏ: Game over
    - 🔵 Xanh dương: Game đang diễn ra

### 5. **GameStats (GameStats.tsx)** - Thống Kê Trò Chơi
- **Chức năng**: Hiển thị thông tin thống kê game
- **Hiển thị**:
  - Số lượt dự đoán đã thực hiện
  - Số lượt còn lại
  - Thanh tiến độ trực quan
  - Thông tin hữu ích cho người chơi

## 🎯 Luồng Trò Chơi

1. **Khởi tạo**: Component mount → Sinh số ngẫu nhiên
2. **Người chơi nhập số**: GuessInput nhận input
3. **Xử lý dự đoán**: GuessGame xử lý logic game
4. **Hiển thị kết quả**: GameResult hiển thị phản hồi
5. **Cập nhật trạng thái**: GameBoard và GameStats cập nhật
6. **Kết thúc**: Nếu đúng/hết lượt → Nút "Chơi Lại"

## 🎨 Styling

- **Framework**: Less (CSS Preprocessor)
- **Responsive**: Hỗ trợ mobile, tablet, desktop
- **Màu chính**: 
  - Gradient: #667eea → #764ba2 (tím)
  - Success: #52c41a (xanh)
  - Warning: #faad14 (vàng)
  - Error: #ff4d4f (đỏ)

## 🚀 Cách Sử Dụng

### Truy cập trang game:
```
http://localhost:8000/guess-game
```

### Trong menu:
Menu chính sẽ hiển thị "Guess Game" với icon 🎮

## 📝 Ví Dụ Từng Bước

1. **Bắt đầu**: Click "Guess Game" hoặc vào `/guess-game`
2. **Dự đoán lần 1**: Nhập số (ví dụ: 50)
3. **Nhận phản hồi**: 
   - Nếu < 50: "Bạn đoán quá thấp!"
   - Nếu > 50: "Bạn đoán quá cao!"
   - Nếu = 50: "Chúc mừng! Bạn đã đoán đúng!"
4. **Tiếp tục**: Nhập dự đoán tiếp theo hoặc chơi lại

## 💡 Tính Năng Đặc Biệt

- **Visual Feedback**: Màu sắc và icon rõ ràng
- **Progress Tracking**: Thanh tiến độ + số liệu thống kê
- **Input Validation**: Kiểm tra input hợp lệ
- **Keyboard Support**: Hỗ trợ Enter key
- **Responsive Design**: Thích ứng mọi kích thước màn hình
- **Component Separation**: Chia nhỏ component để tái sử dụng

## 🔧 Công Nghệ Sử Dụng

- **React**: Framework chính
- **Umi**: Meta framework cho React
- **Ant Design**: UI Components
- **TypeScript**: Type safety
- **Less**: Styling

## 📌 Lưu Ý Phát Triển

- Tất cả component đều có JSDoc comments
- Tên biến và hàm rõ ràng, dễ hiểu
- Xử lý lỗi input phù hợp
- Styling modular và dễ bảo trì
- Responsive design cho mobile first

## 🎓 Bài Học

Dự án này minh họa:
- State management trong React
- Component composition
- Event handling
- Conditional rendering
- Styling trong React (Less)
- Input validation
- Game logic implementation

---

**Tác giả**: Sinh viên  
**Ngày tạo**: 28/01/2026  
**Status**: ✅ Hoàn tất
