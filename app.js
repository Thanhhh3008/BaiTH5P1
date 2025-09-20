// app.js
require('dotenv').config();
const express = require('express');
const path = require('path');
const connectDB = require('./config/db');

const supplierRoutes = require('./routes/supplier.routes');
const productRoutes = require('./routes/product.routes');

const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');

const app = express();
const PORT = process.env.PORT || 3000;

// connect db
connectDB();

// view engine
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// middlewares
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// routes (views)
app.use('/suppliers', supplierRoutes);
app.use('/products', productRoutes);

// API docs (Swagger)
const swaggerDocument = YAML.load('./docs/swagger.yaml');
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// home redirect
app.get('/', (req, res) => res.redirect('/suppliers'));

// error handler (simple)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Something broke!');
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
