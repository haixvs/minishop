import { Router } from 'express';
import * as adminController from '../../controllers/web/admin.controller.js';
import * as productController from '../../controllers/web/admin-product.controller.js';
import validateId from '../../middlewares/validateId.js';
import createHttpError from '../../utils/createHttpError.js';

const router = Router();

// Router-level middleware (buổi 10 sẽ kiểm tra đăng nhập Admin tại đây)
router.use((req, res, next) => {
  console.log('→ Đang vào khu vực quản trị');
  next();
});

// Chức năng chưa chuyển sang MongoDB → 501 Not Implemented (làm ở bài tập)
const todo = (req, res, next) => {
  next(createHttpError(501, 'Chức năng đang được chuyển sang MongoDB (bài tập buổi 8)'));
};

router.get('/', adminController.dashboard);

// CRUD sản phẩm
router.get('/products', productController.index);
router.get('/products/create', productController.create);
router.post('/products', productController.store);
router.get('/products/:id/edit', validateId, todo);
router.put('/products/:id', validateId, todo);
router.delete('/products/:id', validateId, todo);

// CRUD danh mục: toàn bộ là bài tập
router.get('/categories', todo);
router.get('/categories/create', todo);
router.post('/categories', todo);
router.get('/categories/:id/edit', validateId, todo);
router.put('/categories/:id', validateId, todo);
router.delete('/categories/:id', validateId, todo);

export default router;
