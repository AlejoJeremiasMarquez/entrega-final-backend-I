export const validateProduct = (req, res, next) => {
    const { title, price, code } = req.body;
    if (!title || !price || !code) {
        return res.status(400).json({
            status: 'error',
            message: 'Faltan campos requeridos'
        });
    }
    next();
};
