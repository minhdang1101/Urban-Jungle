const Product = require('../../models/Product');

const getAllProducts = async (queryString) => {
    const { keyword, category, minPrice, maxPrice, sortBy } = queryString;

    let queryObject = {};

    if (keyword) {
        queryObject.name = { $regex: keyword, $options: 'i' };
    }

    if (category) {
        queryObject.category = { $regex: category, $options: 'i' };
    }

    if (minPrice != null || maxPrice != null) {
        queryObject.price = {};
        if (minPrice != null) {
            queryObject.price.$gte = Number(minPrice);
        }
        if (maxPrice != null) {
            queryObject.price.$lte = Number(maxPrice);
        }
    }

    let sortOption = {};
    if (sortBy) {
        const [field, order] = sortBy.split(':');
        sortOption[field] = order === 'desc' ? -1 : 1;
    }

    const products = await Product.find(queryObject).sort(sortOption);
    return products;
};

const getProductById = async (productId) => {
    if (!productId) {
        throw new Error('Product ID is required');
    }
    const product = await Product.findById(productId);
    return product;
};

const createProduct = async (productData) => {
    if (productData.price == null || productData.price === undefined) {
        throw new Error('Price is required');
    }
    if (productData.price < 0) {
        throw new Error('Price cannot be negative');
    }

    if (!productData.name || !productData.image || !productData.category || !productData.description) {
        throw new Error('Please fill all required fields');
    }

    const product = new Product({
        name: productData.name,
        image: productData.image,
        category: productData.category,
        price: productData.price,
        countInStock: productData.countInStock,
        description: productData.description,
        user: "65a12391830912"
    });
    const createdProduct = await product.save();
    return createdProduct;
};

const updateProduct = async (productId, updateData) => {
    const product = await Product.findById(productId);
    if (!product) {
        throw new Error('Product not found');
    }

    const { name, image, category, price, countInStock, description } = updateData;

    if (price == null || price === undefined) {
        throw new Error('Price is required');
    }
    if (price < 0) {
        throw new Error('Price cannot be negative');
    }

    if (!name || !image || !category || !description) {
        throw new Error('Please fill all required fields');
    }

    product.name = name || product.name;
    product.image = image || product.image;
    product.category = category || product.category;
    product.price = price || product.price;
    product.countInStock = countInStock || product.countInStock;
    product.description = description || product.description;

    const updatedProduct = await product.save();
    return updatedProduct;
};

const deleteProduct = async (productId) => {
    const product = await Product.findByIdAndDelete(productId);
    if (!product) {
        throw new Error('Product not found');
    }
    return product;
};

const getCategories = async () => {
    const categories = await Product.aggregate([
        {
            $group: {
                _id: "$category",
                count: { $sum: 1 }
            }
        },
        {
            $project: {
                _id: 0,
                name: "$_id",
                count: 1
            }
        },
        {
            $sort: { name: 1 }
        }
    ]);
    return categories;
};

const createProductReview = async (productId, reviewData) => {
    const { rating, comment } = reviewData;
    const product = await Product.findById(productId);

    if (product) {
        const alreadyReviewed = product.reviews.find((review) => review.user.toString() === reviewData.user.toString());
        if (alreadyReviewed) {
            throw new Error('Product already reviewed');
        }
        const review = {
            name: reviewData.name,
            rating: Number(rating),
            comment: comment,
            user: reviewData.user
        };
        product.reviews.push(review);
        product.numReviews = product.reviews.length;
        product.rating = product.reviews.reduce((acc, review) => acc + review.rating, 0) / product.reviews.length;
        await product.save();
        return product;
    } else {
        throw new Error('Product not found');
    }
};

module.exports = {
    getProductById,
    getAllProducts,
    createProduct,
    updateProduct,
    deleteProduct,
    getCategories,
    createProductReview
};