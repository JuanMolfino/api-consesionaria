const Product = require("../models/Product");

class ProductManager {
  constructor() {
  }

  async getProducts(options = {}) {
    const {
      limit = 10,
      page = 1,
      sort,
      query = {}
    } = options;

    const filter = {};

    if (query.category) {
      filter.categoria = query.category;
    }

    if (query.availability !== undefined) {
      filter.disponibilidad = query.availability === 'true' || query.availability === true;
    }

    const skip = (page - 1) * limit;
    const sortOption = {};

    if (sort === 'asc') {
      sortOption.precio = 1;
    } else if (sort === 'desc') {
      sortOption.precio = -1;
    }

    const [products, total] = await Promise.all([
      Product.find(filter)
        .sort(sortOption)
        .skip(skip)
        .limit(limit)
        .lean(),
      Product.countDocuments(filter)
    ]);

    const totalPages = Math.ceil(total / limit);
    const hasPrevPage = page > 1;
    const hasNextPage = page < totalPages;
    const prevPage = hasPrevPage ? page - 1 : null;
    const nextPage = hasNextPage ? page + 1 : null;

    const baseUrl = '/api/products';
    const queryParams = new URLSearchParams();
    if (limit !== 10) queryParams.append('limit', limit);
    if (query.category) queryParams.append('category', query.category);
    if (query.availability !== undefined) queryParams.append('availability', query.availability);
    if (sort) queryParams.append('sort', sort);

    const queryString = queryParams.toString();
    const separator = queryString ? '&' : '?';

    const prevLink = hasPrevPage 
      ? `${baseUrl}${queryString ? '?' + queryString : ''}${separator}page=${prevPage}`
      : null;
    const nextLink = hasNextPage
      ? `${baseUrl}${queryString ? '?' + queryString : ''}${separator}page=${nextPage}`
      : null;

    return {
      status: 'success',
      payload: products,
      totalPages,
      prevPage,
      nextPage,
      page,
      hasPrevPage,
      hasNextPage,
      prevLink,
      nextLink
    };
  }

  async getProductById(pid) {
    try {
      const product = await Product.findById(pid);
      return product || null;
    } catch (error) {
      return null;
    }
  }

  async addProduct(productData) {
    const newProduct = new Product(productData);
    await newProduct.save();
    return newProduct;
  }

  async updateProduct(pid, updateData) {
    const { _id, ...dataToUpdate } = updateData;
    const updatedProduct = await Product.findByIdAndUpdate(
      pid,
      dataToUpdate,
      { new: true }
    );
    return updatedProduct;
  }

  async deleteProduct(pid) {
    const result = await Product.findByIdAndDelete(pid);
    return result !== null;
  }
}

module.exports = ProductManager;

