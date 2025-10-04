import Cart from '../models/cart.js';
import Product from '../models/product.js';

export const createCart = async (req, res) => {
try {
    const cart = new Cart({ products: [] });
    await cart.save();

    res.status(201).json({
    status: 'success',
    payload: cart
    });
} catch (error) {
    res.status(500).json({
    status: 'error',
    message: error.message
    });
}
};

export const getCartById = async (req, res) => {
try {
    const cart = await Cart.findById(req.params.cid);

    if (!cart) {
    return res.status(404).json({
        status: 'error',
        message: 'Carrito no encontrado'
    });
    }

    res.json({
    status: 'success',
    payload: cart
    });
} catch (error) {
    res.status(500).json({
    status: 'error',
    message: error.message
    });
}
};

export const addProductToCart = async (req, res) => {
try {
    const { cid, pid } = req.params;
    
    // Verificar que el producto existe
    const product = await Product.findById(pid);
    if (!product) {
    return res.status(404).json({
        status: 'error',
        message: 'Producto no encontrado'
    });
    }

    // Buscar el carrito
    const cart = await Cart.findById(cid);
    if (!cart) {
    return res.status(404).json({
        status: 'error',
        message: 'Carrito no encontrado'
    });
    }

    // Verificar si el producto ya está en el carrito
    const existingProduct = cart.products.find(
    item => item.product.toString() === pid
    );

    if (product.stock < (existingProduct?.quantity || 0) + 1) {
        return res.status(400).json({
            status: 'error',
            message: 'Stock insuficiente'
        });
    }

    if (existingProduct) {
    existingProduct.quantity += 1;
    } else {
    cart.products.push({ product: pid, quantity: 1 });
    }

    await cart.save();

    res.json({
    status: 'success',
    payload: cart
    });
} catch (error) {
    res.status(500).json({
    status: 'error',
    message: error.message
    });
}
};

export const updateCart = async (req, res) => {
try {
    const { cid } = req.params;
    const { products } = req.body;

    const cart = await Cart.findByIdAndUpdate(
    cid,
    { products },
    { new: true, runValidators: true }
    );

    if (!cart) {
    return res.status(404).json({
        status: 'error',
        message: 'Carrito no encontrado'
    });
    }

    res.json({
    status: 'success',
    payload: cart
    });
} catch (error) {
    res.status(400).json({
    status: 'error',
    message: error.message
    });
}
};

export const updateProductQuantity = async (req, res) => {
try {
    const { cid, pid } = req.params;
    const { quantity } = req.body;

    if (!quantity || quantity < 1) {
    return res.status(400).json({
        status: 'error',
        message: 'La cantidad debe ser un número mayor a 0'
    });
    }

    const cart = await Cart.findById(cid);
    if (!cart) {
    return res.status(404).json({
        status: 'error',
        message: 'Carrito no encontrado'
    });
    }

    const productIndex = cart.products.findIndex(
    item => item.product.toString() === pid
    );

    if (productIndex === -1) {
    return res.status(404).json({
        status: 'error',
        message: 'Producto no encontrado en el carrito'
    });
    }

    cart.products[productIndex].quantity = quantity;
    await cart.save();

    res.json({
    status: 'success',
    payload: cart
    });
} catch (error) {
    res.status(500).json({
    status: 'error',
    message: error.message
    });
}
};

export const removeProductFromCart = async (req, res) => {
try {
    const { cid, pid } = req.params;

    const cart = await Cart.findById(cid);
    if (!cart) {
    return res.status(404).json({
        status: 'error',
        message: 'Carrito no encontrado'
    });
    }

    cart.products = cart.products.filter(
    item => item.product.toString() !== pid
    );

    await cart.save();

    res.json({
    status: 'success',
    payload: cart
    });
} catch (error) {
    res.status(500).json({
    status: 'error',
    message: error.message
    });
}
};

export const clearCart = async (req, res) => {
try {
    const { cid } = req.params;

    const cart = await Cart.findByIdAndUpdate(
    cid,
    { products: [] },
    { new: true }
    );

    if (!cart) {
    return res.status(404).json({
        status: 'error',
        message: 'Carrito no encontrado'
    });
    }

    res.json({
    status: 'success',
    payload: cart
    });
} catch (error) {
    res.status(500).json({
    status: 'error',
    message: error.message
    });
}
};