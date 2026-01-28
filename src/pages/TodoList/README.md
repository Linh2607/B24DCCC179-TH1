# TodoList - Danh Sách Công Việc

## 📋 Tổng Quan

Đây là một ứng dụng quản lý danh sách công việc (Todo List) được xây dựng trên nền tảng Umi React. Ứng dụng cho phép người dùng thêm mới, chỉnh sửa, xóa, và quản lý danh sách công việc của mình. Tất cả dữ liệu được lưu trữ trong localStorage.

## ✅ Các Yêu Cầu Được Thực Hiện

✅ Đọc và hiển thị danh sách todoList từ localStorage  
✅ Thêm mới todo list  
✅ Chỉnh sửa todo list  
✅ Xóa todo list  
✅ Lưu tất cả thay đổi vào localStorage  
✅ Chia component hợp lý  
✅ Code có comment rõ ràng  

## 📁 Cấu Trúc Thư Mục

```
src/pages/TodoList/
├── index.tsx              # Component chính quản lý todo state
├── index.less             # Styling cho trang chính
└── components/
    ├── TodoForm.tsx       # Form thêm/sửa todo
    ├── TodoForm.less      # Styling form
    ├── TodoList.tsx       # Component hiển thị danh sách
    ├── TodoList.less      # Styling danh sách
    ├── TodoItem.tsx       # Component mỗi todo item
    ├── TodoItem.less      # Styling todo item
    ├── TodoStats.tsx      # Component thống kê
    └── TodoStats.less     # Styling thống kê
```

## 🏗️ Các Component

### 1. **TodoListPage (index.tsx)** - Component Chính
- **Chức năng**: Quản lý toàn bộ todo state từ localStorage
- **State quản lý**:
  - `todos`: Mảng các todo items
  - `isFormVisible`: Hiển thị/ẩn form
  - `editingTodo`: Todo đang chỉnh sửa
  - `isLoading`: Trạng thái đang tải
- **Hàm chính**:
  - `loadTodosFromStorage()`: Tải todos từ localStorage
  - `saveTodosToStorage()`: Lưu todos vào localStorage
  - `handleAddTodo()`: Thêm todo mới
  - `handleUpdateTodo()`: Cập nhật todo
  - `handleDeleteTodo()`: Xóa todo
  - `handleToggleComplete()`: Đánh dấu hoàn thành

### 2. **TodoForm (TodoForm.tsx)** - Form Thêm/Sửa
- **Chức năng**: Form để thêm hoặc chỉnh sửa todo
- **Tính năng**:
  - Input cho tiêu đề (max 100 ký tự)
  - Textarea cho mô tả (max 500 ký tự)
  - Validation form
  - Nút Save/Update và Cancel
  - Hiển thị số ký tự nhập

### 3. **TodoList (TodoList.tsx)** - Danh Sách Todo
- **Chức năng**: Hiển thị tất cả todos
- **Tính năng**:
  - Hiển thị số todo hoàn thành/tổng
  - Scroll lớn (max-height 600px)
  - Custom scrollbar

### 4. **TodoItem (TodoItem.tsx)** - Mỗi Todo Item
- **Chức năng**: Hiển thị một todo riêng lẻ
- **Tính năng**:
  - Checkbox đánh dấu hoàn thành
  - Hiển thị tiêu đề, mô tả
  - Tag "Hoàn thành" khi done
  - Hiển thị ngày tạo/sửa
  - Nút Edit và Delete (với xác nhận)
  - Hover effect

### 5. **TodoStats (TodoStats.tsx)** - Thống Kê
- **Chức năng**: Hiển thị thống kê công việc
- **Hiển thị**:
  - Tổng số công việc
  - Số công việc hoàn thành (%)
  - Số công việc còn lại
  - Thông báo động

## 💾 localStorage

**Key**: `todo_list_data`

**Cấu trúc dữ liệu**:
```typescript
interface Todo {
  id: string;              // ID duy nhất (timestamp)
  title: string;           // Tiêu đề (max 100 ký tự)
  description: string;     // Mô tả (max 500 ký tự)
  completed: boolean;      // Trạng thái hoàn thành
  createdAt: number;       // Timestamp tạo
  updatedAt: number;       // Timestamp cập nhật cuối
}
```

## 🎯 Luồng Ứng Dụng

1. **Khởi tạo**: Component mount → Load todos từ localStorage
2. **Hiển thị**: Render danh sách todos và stats
3. **Thêm mới**: Click nút "Thêm Mới" → Form hiện → Submit → Lưu localStorage
4. **Chỉnh sửa**: Click Edit → Form hiện với dữ liệu cũ → Submit → Lưu localStorage
5. **Xóa**: Click Delete → Xác nhận → Xóa khỏi state → Lưu localStorage
6. **Toggle**: Click Checkbox → Cập nhật completed status → Lưu localStorage

## 🎨 Styling

- **Framework**: Less (CSS Preprocessor)
- **Responsive**: Hỗ trợ mobile, tablet, desktop
- **Màu chính**:
  - Gradient: #667eea → #764ba2 (tím)
  - Success: #52c41a (xanh)
  - Warning: #faad14 (vàng)
  - Info: #1890ff (xanh dương)
  - Error: #ff4d4f (đỏ)

## 🚀 Cách Sử Dụng

### Truy cập trang todo list:
```
http://localhost:8000/todo-list
```

### Các tính năng:
1. **Thêm mới**: Nhập tiêu đề + mô tả → Nhấn "Thêm Mới"
2. **Chỉnh sửa**: Nhấn icon Edit → Chỉnh sửa → Nhấn "Cập Nhật"
3. **Hoàn thành**: Nhấn checkbox để đánh dấu hoàn thành
4. **Xóa**: Nhấn icon Delete → Xác nhận → Xóa

## 📝 Ví Dụ Dữ Liệu

```json
{
  "id": "1706424000000",
  "title": "Học React Hooks",
  "description": "Tìm hiểu về useState, useEffect, useContext, useReducer...",
  "completed": false,
  "createdAt": 1706424000000,
  "updatedAt": 1706424000000
}
```

## 💡 Tính Năng Đặc Biệt

- **Persistent Storage**: Tất cả dữ liệu tự động lưu vào localStorage
- **Real-time Stats**: Thống kê cập nhật tức thời
- **Input Validation**: Validate form trước khi submit
- **Confirmation Dialog**: Xác nhận trước khi xóa
- **Responsive Design**: Thích ứng mọi kích thước màn hình
- **Smooth Animations**: Transition effects khi hover
- **Character Counter**: Hiển thị số ký tự nhập
- **Date Formatting**: Hiển thị ngày giờ chi tiết

## 🔧 Công Nghệ Sử Dụng

- **React**: Framework chính
- **Umi**: Meta framework cho React
- **Ant Design**: UI Components
- **TypeScript**: Type safety
- **Less**: Styling
- **localStorage**: Client-side storage

## 📌 Lưu Ý Phát Triển

- Tất cả component đều có JSDoc comments
- Tên biến và hàm rõ ràng, dễ hiểu
- localStorage được cập nhật sau mỗi hành động
- Error handling khi read/write localStorage
- Validation form đầy đủ
- Responsive design cho mobile first
- Custom scrollbar styling

## 🎓 Bài Học

Dự án này minh họa:
- State management trong React
- localStorage API
- Component composition
- Form handling và validation
- Conditional rendering
- List rendering với keys
- Date formatting
- Responsive CSS
- Ant Design usage

---

**Status**: ✅ Hoàn tất  
**Tính năng**: Quản lý todo đầy đủ  
**Storage**: localStorage (tự động lưu)
