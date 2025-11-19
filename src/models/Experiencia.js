// src/models/Experiencia.js
const mongoose = require('mongoose');

const ExperienciaSchema = new mongoose.Schema({
    titulo: {
        type: String,
        required: true,
        trim: true
    },
    empresa: {
        type: String,
        required: true,
        trim: true
    },
    ciudad: {
        type: String,
        trim: true
    },
    fechaInicio: {
        type: Date,
        required: true
    },
    fechaFin: {
        type: Date
    },
    esActual: {
        type: Boolean,
        default: false
    },
    descripcion: {
        type: [String], // Array de strings para las responsabilidades/logros
        default: []
    }
}, {
    timestamps: true // Añade createdAt y updatedAt automáticamente
});

// Middleware para manejar 'esActual' y 'fechaFin'
ExperienciaSchema.pre('save', function(next) {
    if (this.esActual) {
        this.fechaFin = undefined; // Si es actual, no tiene fecha de fin
    }
    next();
});

ExperienciaSchema.pre('findOneAndUpdate', function(next) {
    const update = this.getUpdate();
    if (update.esActual) {
        update.fechaFin = undefined;
    }
    next();
});


module.exports = mongoose.model('Experiencia', ExperienciaSchema);