import Product from '../models/product.js';

export const getProducts = async (req, res) => {
    try {
        const { limit = 10, page = 1, sort, query } = req.query;

        // Configurar opciones de paginación
        const options = {
        limit: parseInt(limit),
        page: parseInt(page),
        sort: sort === 'asc' ? { price: 1 } : sort === 'desc' ? { price: -1 } : {},
        lean: true
        };

        // Construir filtros de búsqueda
        let filter = {};
        
        if (query) {
        // Búsqueda por categoría o disponibilidad
        if (query === 'available') {
            filter.status = true;
        } else {
            filter.category = query;
        }
        }

        const result = await Product.paginate(filter, options);

        // Construir URLs para navegación
        const baseUrl = `${req.protocol}://${req.get('host')}${req.baseUrl}`;
        const buildUrl = (p) => {
        const params = new URLSearchParams();
        params.append('limit', limit);
        params.append('page', p);
        if (sort) params.append('sort', sort);
        if (query) params.append('query', query);
        return `${baseUrl}?${params.toString()}`;
        };

        // Formatear respuesta
        const response = {
        status: 'success',
        payload: result.docs,
        totalPages: result.totalPages,
        prevPage: result.prevPage,
        nextPage: result.nextPage,
        page: result.page,
        hasPrevPage: result.hasPrevPage,
        hasNextPage: result.hasNextPage,
        prevLink: result.hasPrevPage ? buildUrl(result.prevPage) : null,
        nextLink: result.hasNextPage ? buildUrl(result.nextPage) : null
        };

        res.json(response);
    } catch (error) {
        res.status(500).json({
        status: 'error',
        message: error.message
        });
    }
    };

    export const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.pid);
        
        if (!product) {
        return res.status(404).json({
            status: 'error',
            message: 'Producto no encontrado'
        });
        }

        res.json({
        status: 'success',
        payload: product
        });
    } catch (error) {
        res.status(500).json({
        status: 'error',
        message: error.message
        });
    }
    };

    export const createProduct = async (req, res) => {
    try {
        const product = new Product(req.body);
        await product.save();

        res.status(201).json({
        status: 'success',
        payload: product
        });
    } catch (error) {
        res.status(400).json({
        status: 'error',
        message: error.message
        });
    }
    };

    export const updateProduct = async (req, res) => {
    try {
        const product = await Product.findByIdAndUpdate(
        req.params.pid,
        req.body,
        { new: true, runValidators: true }
        );

        if (!product) {
        return res.status(404).json({
            status: 'error',
            message: 'Producto no encontrado'
        });
        }

        res.json({
        status: 'success',
        payload: product
        });
    } catch (error) {
        res.status(400).json({
        status: 'error',
        message: error.message
        });
    }
    };

    export const deleteProduct = async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.pid);

        if (!product) {
        return res.status(404).json({
            status: 'error',
            message: 'Producto no encontrado'
        });
        }

        res.json({
        status: 'success',
        message: 'Producto eliminado correctamente'
        });
    } catch (error) {
        res.status(500).json({
        status: 'error',
        message: error.message
        });
    }
};