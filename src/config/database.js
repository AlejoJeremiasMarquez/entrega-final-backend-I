import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI, {
            // Opciones eliminadas: useNewUrlParser y useUnifiedTopology
        });
        console.log('Conexión exitosa a MongoDB Atlas');
    } catch (error) {
        console.error('Error de conexión MongoDB:', {
            message: error.message,
            code: error.code,
            stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
        });
        process.exit(1); // Finalizar el proceso si la conexión falla
    }
};

export default connectDB;