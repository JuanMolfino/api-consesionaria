const Cart = require("../models/Cart");

class CartManager {
  constructor() {
  }

  async createCart() {
    const newCart = new Cart({ products: [] });
    await newCart.save();
    return newCart;
  }

  async getCartById(cid) {
    try {
      const cart = await Cart.findById(cid).populate("products.product");
      return cart || null;
    } catch (error) {
      return null;
    }
  }

  async addProductToCart(cid, pid) {
    const cart = await Cart.findById(cid);
    
    if (!cart) {
      return null;
    }

    const existingProductIndex = cart.products.findIndex(
      (p) => p.product.toString() === pid.toString()
    );

    if (existingProductIndex !== -1) {
      cart.products[existingProductIndex].quantity += 1;
    } else {
      cart.products.push({
        product: pid,
        quantity: 1
      });
    }

    await cart.save();
    return cart;
  }
}

module.exports = CartManager;

