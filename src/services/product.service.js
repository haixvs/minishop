import Product from '../models/product.model.js';
import createHttpError from '../utils/createHttpError.js';
import { SORT_OPTIONS, buildProductFilter } from '../utils/productQuery.js';
import { toImagePath, removeImages } from '../utils/productImages.js';

// Service KHÔNG biết req, res: nhận dữ liệu thường, trả dữ liệu hoặc ném lỗi.

// Danh sách có tìm kiếm, lọc, sắp xếp, phân trang
export const listProducts = async (filters, pageSize) => {
  const filter = buildProductFilter(filters);
  const total = await Product.countDocuments(filter);
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const page = Math.min(filters.page, totalPages);

  const products = await Product.find(filter)
    .sort(SORT_OPTIONS[filters.sort].sort)
    .skip((page - 1) * pageSize)
    .limit(pageSize)
    .populate('category', 'name')
    .lean(); // chỉ để hiển thị → object thường, nhẹ hơn Document

  return { products, pagination: { page, pageSize, total, totalPages } };
};

// Sản phẩm nổi bật ở trang chủ: đang bán, còn hàng, mới nhất
export const getFeaturedProducts = (limit = 3) =>
  Product.find({ isActive: true, stock: { $gt: 0 } })
    .sort(SORT_OPTIONS.newest.sort)
    .limit(limit)
    .lean();

// Chi tiết cho khách hàng: sản phẩm bị ẩn coi như không tồn tại
export const getActiveProduct = async (id) => {
  const product = await Product.findOne({ _id: id, isActive: true })
    .populate('category', 'name');
  if (!product) throw createHttpError(404, 'Không tìm thấy sản phẩm');
  return product;
};

// Tạo sản phẩm kèm ảnh. files: mảng file của Multer
export const createProduct = async (data, files = []) => {
  const images = files.map(toImagePath);
  try {
    return await Product.create({ ...data, images });
  } catch (err) {
    await removeImages(images); // không lưu được sản phẩm → xóa ảnh vừa tải lên
    throw err;
  }
};
