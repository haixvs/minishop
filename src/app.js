import express from 'express';
import { PUBLIC_DIR, VIEWS_DIR } from './config/paths.js';
import logger from './middlewares/logger.js';
import setLocals from './middlewares/setLocals.js';
import notFound from './middlewares/notFound.js';
import errorHandler from './middlewares/errorHandler.js';
import homeRouter from './routes/web/home.routes.js';
import productRouter from './routes/web/product.routes.js';
import categoryRouter from './routes/web/category.routes.js';
import adminRouter from './routes/web/admin.routes.js';

const app = express();
app.set('view engine', 'ejs'); // dùng EJS làm template engine
app.set('views', VIEWS_DIR);    // thư mục chứa các file .ejs

app.locals.shopName = 'MiniShop';
app.locals.formatPrice = (value) => `${value.toLocaleString('vi-VN')} ₫`;

// 1. Application-level middleware (chạy cho mọi request)
app.use(logger);
app.use(express.static(PUBLIC_DIR));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(setLocals);

// 2. Gắn (mount) các router theo tiền tố đường dẫn
app.use('/', homeRouter);
app.use('/products', productRouter);
app.use('/categories', categoryRouter);
app.use('/admin', adminRouter);

// 3. 404 và xử lý lỗi: luôn đặt CUỐI CÙNG
app.use(notFound);
app.use(errorHandler);

export default app;
