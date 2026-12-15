import { Router } from 'express';
import * as adminController from '../../controllers/web/admin.controller.js';
import * as productController from '../../controllers/web/admin-product.controller.js';
import validateId from '../../middlewares/validateId.js';

const router = Router();

// Router-level middleware (buổi 10 sẽ kiểm tra đăng nhập Admin tại đây)
router.use((req, res, next) => {
  console.log('→ Đang vào khu vực quản trị');
  next();
});

router.get('/', adminController.dashboard);

// CRUD sản phẩm
router.get('/products', productController.index);
router.get('/products/create', productController.create);
router.post('/products', productController.store);
router.get('/products/:id/edit', validateId, productController.edit);
router.put('/products/:id', validateId, productController.update);
router.delete('/products/:id', validateId, productController.destroy);

export default router;
