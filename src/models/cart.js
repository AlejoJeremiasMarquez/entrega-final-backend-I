import mongoose from 'mongoose';

const cartSchema = new mongoose.Schema({
        products: [{
            product: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Product',
            required: true
            },
            quantity: {
            type: Number,
            required: true,
            min: 1,
            default: 1
            }
        }]
    }, {
    timestamps: true
});

// Middleware pre para popular productos automáticamente
cartSchema.pre(/^find/, function(next) {
    this.populate({
        path: 'products.product',
        select: 'title price thumbnail stock category'
    });
    next();
});

const Cart = mongoose.model('Cart', cartSchema);

export default Cart;