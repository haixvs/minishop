# MiniShop

Dự án xuyên suốt khóa học Backend Web Development with Node.js & Express.

## Cách chạy

```bash
npm install
npm run dev
```

Mở http://localhost:3000

## Cấu trúc thư mục (buổi 4, Mốc 1)

```text
minishop/
├── public/css/style.css       (CSS riêng, Bootstrap phục vụ tại /vendor/bootstrap)
├── src/
│   ├── config/paths.js        (các đường dẫn thư mục)
│   ├── controllers/web/       (home, product, category, admin, admin-product, admin-category)
│   ├── data/                  (dữ liệu tạm trong bộ nhớ, chỉ Model được dùng)
│   ├── middlewares/           (logger, notFound, errorHandler, validateId, setLocals)
│   ├── models/                (product.model, category.model)
│   ├── routes/web/            (home, product, category, admin)
│   ├── utils/                 (createHttpError, slugify)
│   ├── validators/            (product.validator, category.validator)
│   ├── views/                 (EJS: partials, storefront, admin, errors)
│   └── app.js                 (cấu hình ứng dụng Express)
├── demos/                     (các ví dụ nhỏ trong bài)
├── server.js                  (khởi động server)
└── package.json
```

## Danh sách route

| Method | Đường dẫn | Mô tả |
|---|---|---|
| GET | `/` | Trang chủ, sản phẩm nổi bật |
| GET | `/about`, `/contact` | Giới thiệu, liên hệ |
| GET | `/products` | Danh sách sản phẩm, lọc bằng `?categoryId=` |
| GET | `/products/:id` | Chi tiết sản phẩm |
| GET | `/categories` | Danh sách danh mục |
| GET | `/categories/:id` | Danh mục và lưới sản phẩm |
| GET | `/admin` | Trang tổng quan quản trị |
| GET | `/admin/products` | Bảng quản lý sản phẩm |
| GET | `/admin/products/create` | Form thêm sản phẩm |
| POST | `/admin/products` | Lưu sản phẩm mới |
| GET | `/admin/products/:id/edit` | Form sửa sản phẩm |
| PUT | `/admin/products/:id` | Lưu thay đổi sản phẩm |
| DELETE | `/admin/products/:id` | Xóa sản phẩm |
| GET | `/admin/categories` | Bảng quản lý danh mục |
| GET | `/admin/categories/create` | Form thêm danh mục |
| POST | `/admin/categories` | Lưu danh mục mới |
| GET | `/admin/categories/:id/edit` | Form sửa danh mục |
| PUT | `/admin/categories/:id` | Lưu thay đổi danh mục |
| DELETE | `/admin/categories/:id` | Xóa danh mục (không xóa được nếu còn sản phẩm) |

Form HTML gửi `PUT`, `DELETE` qua `POST ...?_method=PUT` nhờ `method-override`.
