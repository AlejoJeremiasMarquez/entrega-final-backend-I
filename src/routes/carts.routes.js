import { Router } from 'express';
import {
    createCart,
    getCartById,
    addProductToCart,
    updateCart,
    updateProductQuantity,
    removeProductFromCart,
    clearCart
} from '../controllers/carts.controller.js';

const router = Router();

// POST /api/carts - Crear nuevo carrito
router.post('/', createCart);

// GET /api/carts/:cid - Obtener carrito por ID
router.get('/:cid', getCartById);

// POST /api/carts/:cid/products/:pid - Agregar producto al carrito
router.post('/:cid/products/:pid', addProductToCart);

// PUT /api/carts/:cid - Actualizar todos los productos del carrito
router.put('/:cid', updateCart);

// PUT /api/carts/:cid/products/:pid - Actualizar cantidad de un producto
router.put('/:cid/products/:pid', updateProductQuantity);

// DELETE /api/carts/:cid/products/:pid - Eliminar producto del carrito
router.delete('/:cid/products/:pid', removeProductFromCart);

// DELETE /api/carts/:cid - Vaciar carrito
router.delete('/:cid', clearCart);

export default router;