// src/config/db.js
const mongoose = require('mongoose');
require('dotenv').config(); // Cargar variables de entorno

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI, {
            // useNewUrlParser: true, // Ya no son necesarias en Mongoose 6+
            // useUnifiedTopology: true,
            // useCreateIndex: true, // Ya no es necesaria en Mongoose 6+
            // useFindAndModify: false // Ya no es necesaria en Mongoose 6+
        });
        console.log('MongoDB Conectado...');
    } catch (err) {
        console.error(err.message);
        process.exit(1); // Salir del proceso con fallo
    }
};

module.exports = connectDB;