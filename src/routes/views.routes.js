import { Router } from 'express';
import Product from '../models/product.js';
import Cart from '../models/cart.js';

const router = Router();

// GET /products - Vista de productos con paginación
router.get('/products', async (req, res) => {
    try {
        const { limit = 10, page = 1, sort, query } = req.query;

        const options = {
        limit: parseInt(limit),
        page: parseInt(page),
        sort: sort === 'asc' ? { price: 1 } : sort === 'desc' ? { price: -1 } : {},
        lean: true
        };

        let filter = {};
        if (query) {
        filter = query === 'available' 
            ? { status: true } 
            : { category: query };
        }

        const result = await Product.paginate(filter, options);

        res.render('products', {
        title: 'Productos',
        products: result.docs,
        hasPrevPage: result.hasPrevPage,
        hasNextPage: result.hasNextPage,
        prevPage: result.prevPage,
        nextPage: result.nextPage,
        page: result.page,
        totalPages: result.totalPages,
        query: query || '',
        sort: sort || '',
        limit
        });
    } catch (error) {
        res.status(500).render('error', {
        title: 'Error',
        message: error.message
        });
    }
    });

    // GET /products/:pid - Vista de detalle de producto
    router.get('/products/:pid', async (req, res) => {
    try {
        const product = await Product.findById(req.params.pid).lean();
        
        if (!product) {
        return res.status(404).render('error', {
            title: 'Error',
            message: 'Producto no encontrado'
        });
        }

        res.render('product-detail', {
        title: product.title,
        product
        });
    } catch (error) {
        res.status(500).render('error', {
        title: 'Error',
        message: error.message
        });
    }
    });

    // GET /carts/:cid - Vista de carrito específico
    router.get('/carts/:cid', async (req, res) => {
    try {
        const cart = await Cart.findById(req.params.cid).lean();
        
        if (!cart) {
        return res.status(404).render('error', {
            title: 'Error',
            message: 'Carrito no encontrado'
        });
        }

        // Calcular total del carrito
        const total = cart.products.reduce((sum, item) => {
        return sum + (item.product.price * item.quantity);
        }, 0);

        res.render('cart', {
        title: 'Carrito de Compras',
        cart,
        total: total.toFixed(2),
        cartId: req.params.cid
        });
    } catch (error) {
        res.status(500).render('error', {
        title: 'Error',
        message: error.message
        });
    }
});

export default router;