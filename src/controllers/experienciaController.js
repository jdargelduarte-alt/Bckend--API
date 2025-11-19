// src/controllers/experienciaController.js
const Experiencia = require('../models/Experiencia');

// @route   GET /api/experiencias
// @desc    Obtener todas las experiencias profesionales
// @access  Public
exports.getExperiencias = async (req, res) => {
    try {
        const experiencias = await Experiencia.find().sort({ fechaInicio: -1 });
        res.json(experiencias);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Error del servidor');
    }
};

// @route   GET /api/experiencias/:id
// @desc    Obtener una experiencia por ID
// @access  Public
exports.getExperienciaById = async (req, res) => {
    try {
        const experiencia = await Experiencia.findById(req.params.id);
        if (!experiencia) {
            return res.status(404).json({ msg: 'Experiencia no encontrada' });
        }
        res.json(experiencia);
    } catch (err) {
        console.error(err.message);
        if (err.kind === 'ObjectId') { // Manejar IDs inválidos de MongoDB
            return res.status(400).json({ msg: 'ID de experiencia inválido' });
        }
        res.status(500).send('Error del servidor');
    }
};

// @route   POST /api/experiencias
// @desc    Crear una nueva experiencia profesional
// @access  Public (en un caso real, esto sería privado/autenticado)
exports.createExperiencia = async (req, res) => {
    const { titulo, empresa, ciudad, fechaInicio, fechaFin, esActual, descripcion } = req.body;

    try {
        const nuevaExperiencia = new Experiencia({
            titulo,
            empresa,
            ciudad,
            fechaInicio,
            fechaFin: esActual ? undefined : fechaFin, // Si es actual, no se guarda fechaFin
            esActual: esActual || false,
            descripcion
        });

        const experiencia = await nuevaExperiencia.save();
        res.status(201).json(experiencia);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Error del servidor');
    }
};

// @route   PUT /api/experiencias/:id
// @desc    Actualizar una experiencia profesional
// @access  Public (en un caso real, esto sería privado/autenticado)
exports.updateExperiencia = async (req, res) => {
    const { titulo, empresa, ciudad, fechaInicio, fechaFin, esActual, descripcion } = req.body;

    // Construir objeto de campos a actualizar
    const experienciaFields = {};
    if (titulo) experienciaFields.titulo = titulo;
    if (empresa) experienciaFields.empresa = empresa;
    if (ciudad) experienciaFields.ciudad = ciudad;
    if (fechaInicio) experienciaFields.fechaInicio = fechaInicio;
    experienciaFields.esActual = esActual || false; // Asegúrate de que esActual siempre se setee
    if (descripcion) experienciaFields.descripcion = descripcion;

    // Lógica para fechaFin basada en esActual
    if (experienciaFields.esActual) {
        experienciaFields.fechaFin = undefined; // Si es actual, elimina fechaFin
    } else if (fechaFin) {
        experienciaFields.fechaFin = fechaFin;
    } else if (Object.prototype.hasOwnProperty.call(req.body, 'fechaFin') && req.body.fechaFin === null) {
        // Permite explícitamente setear fechaFin a null si se envía null
        experienciaFields.fechaFin = null;
    }


    try {
        let experiencia = await Experiencia.findById(req.params.id);

        if (!experiencia) {
            return res.status(404).json({ msg: 'Experiencia no encontrada' });
        }

        experiencia = await Experiencia.findOneAndUpdate(
            { _id: req.params.id },
            { $set: experienciaFields },
            { new: true, runValidators: true } // 'new: true' devuelve el documento actualizado; 'runValidators' ejecuta validaciones del esquema
        );

        res.json(experiencia);
    } catch (err) {
        console.error(err.message);
        if (err.kind === 'ObjectId') {
            return res.status(400).json({ msg: 'ID de experiencia inválido' });
        }
        res.status(500).send('Error del servidor');
    }
};

// @route   DELETE /api/experiencias/:id
// @desc    Eliminar una experiencia profesional
// @access  Public (en un caso real, esto sería privado/autenticado)
exports.deleteExperiencia = async (req, res) => {
    try {
        const experiencia = await Experiencia.findById(req.params.id);

        if (!experiencia) {
            return res.status(404).json({ msg: 'Experiencia no encontrada' });
        }

        await Experiencia.deleteOne({ _id: req.params.id }); // Mongoose 6+ usa deleteOne o deleteMany
        res.json({ msg: 'Experiencia eliminada' });
    } catch (err) {
        console.error(err.message);
        if (err.kind === 'ObjectId') {
            return res.status(400).json({ msg: 'ID de experiencia inválido' });
        }
        res.status(500).send('Error del servidor');
    }
};