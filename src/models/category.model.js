import {Schema, model} from 'mongoose';

const categorySchema = new Schema(
    {
        name: {
            type: String,
            required: [true, 'Vui lòng nhập tên danh mục'],
            trim: true,
            minlength: [2, 'Tên danh mục phải từ 2 đến 50 ký tự'],
            maxlength: [50, 'Tên danh mục phải từ 2 đến 50 ký tự'],
        },
        slug: {
            type: String,
            unique: true,
            lowercase: true,
            trim: true,
        },
        description: {
            type: String,
            trim: true,
            maxLength: [255, 'Mô tả tối đa 255 ký tự'],
            default: ''
        }
    },
    {timestamps: true}
);

const Category = model('Category', categorySchema);

export default Category;