import express from 'express';
import { engine } from 'express-handlebars';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import connectDB from './config/database.js';
import productsRouter from './routes/products.routes.js';
import cartsRouter from './routes/carts.routes.js';
import viewsRouter from './routes/views.routes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = process.env.PORT || 8080;

// MongoDB
connectDB();

// Handlebars
app.engine('handlebars', engine({
    defaultLayout: 'main',
    layoutsDir: join(__dirname, 'views', 'layouts'),
    helpers: {
        multiply: (a, b) => a * b,
        eq: (a, b) => a === b,
        add: (a, b) => a + b,
        subtract: (a, b) => a - b
    }
}));
app.set('view engine', 'handlebars');
app.set('views', join(__dirname, 'views'));

// Directorio de vistas
app.set('views', join(__dirname, 'views'));

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(join(__dirname, 'public')));

// Rutas API
app.use('/api/products', productsRouter);
app.use('/api/carts', cartsRouter);

// Rutas de vistas
app.use('/', viewsRouter);

// Ruta de inicio
app.get('/', (req, res) => {
    res.redirect('/products');
});

// Manejo de errores 404
app.use((req, res) => {
    res.status(404).render('error', {
        title: 'Error 404',
        message: 'Página no encontrada'
    });
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});