const express = require('express');
const dotenv = require('dotenv');
const morgan = require('morgan');
const cors = require('cors');
const connectDB = require('./backend/config/db');

// Load env vars
dotenv.config();

// Connect to database
const isDBConnected = connectDB();

// Route files
const venues = require('./backend/routes/venueRoutes');

const app = express();

// Body parser
app.use(express.json());

// Enable CORS
app.use(cors());

// Dev logging middleware
if (process.env.NODE_ENV === 'development') {
    app.use(morgan('dev'));
}

// Mount routers
app.use('/api/v1/venues', venues);

const PORT = process.env.PORT || 5000;

const server = app.listen(
    PORT,
    console.log(`Serveur lancé en mode ${process.env.NODE_ENV} sur le port ${PORT}`)
);

// Handle unhandled promise rejections
process.on('unhandledRejection', (err, promise) => {
    console.log(`Erreur : ${err.message}`);
    // Close server & exit process
    server.close(() => process.exit(1));
});
