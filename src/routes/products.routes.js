import { Router } from 'express';
import {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
} from '../controllers/products.controller.js';

const router = Router();

// GET /api/products - Obtener productos con paginación y filtros
router.get('/', getProducts);

// GET /api/products/:pid - Obtener producto por ID
router.get('/:pid', getProductById);

// POST /api/products - Crear nuevo producto
router.post('/', createProduct);

// PUT /api/products/:pid - Actualizar producto
router.put('/:pid', updateProduct);

// DELETE /api/products/:pid - Eliminar producto
router.delete('/:pid', deleteProduct);

export default router;