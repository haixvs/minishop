import { categories } from '../data/categories.js';

const CategoryModel = {
  findAll: async () => [...categories],

  findById: async (id) => categories.find((c) => c.id === id) ?? null,
};

export default CategoryModel;
