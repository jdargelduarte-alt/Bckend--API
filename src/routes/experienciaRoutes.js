// src/routes/experienciaRoutes.js
const express = require('express');
const router = express.Router();
const experienciaController = require('../controllers/experienciaController');

/**
 * @swagger
 * tags:
 *   name: Experiencias
 *   description: Gestión de experiencias profesionales
 */

/**
 * @swagger
 * /api/experiencias:
 *   get:
 *     summary: Obtener todas las experiencias profesionales
 *     tags: [Experiencias]
 *     responses:
 *       200:
 *         description: Lista de experiencias
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Experiencia'
 *       500:
 *         description: Error del servidor
 */
router.get('/', experienciaController.getExperiencias);

/**
 * @swagger
 * /api/experiencias/{id}:
 *   get:
 *     summary: Obtener una experiencia profesional por ID
 *     tags: [Experiencias]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: ID de la experiencia
 *     responses:
 *       200:
 *         description: Información de la experiencia
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Experiencia'
 *       400:
 *         description: ID de experiencia inválido
 *       404:
 *         description: Experiencia no encontrada
 *       500:
 *         description: Error del servidor
 */
router.get('/:id', experienciaController.getExperienciaById);

/**
 * @swagger
 * /api/experiencias:
 *   post:
 *     summary: Crear una nueva experiencia profesional
 *     tags: [Experiencias]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ExperienciaInput'
 *     responses:
 *       201:
 *         description: Experiencia creada exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Experiencia'
 *       500:
 *         description: Error del servidor
 */
router.post('/', experienciaController.createExperiencia);

/**
 * @swagger
 * /api/experiencias/{id}:
 *   put:
 *     summary: Actualizar una experiencia profesional
 *     tags: [Experiencias]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: ID de la experiencia
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ExperienciaInput'
 *     responses:
 *       200:
 *         description: Experiencia actualizada exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Experiencia'
 *       400:
 *         description: ID de experiencia inválido
 *       404:
 *         description: Experiencia no encontrada
 *       500:
 *         description: Error del servidor
 */
router.put('/:id', experienciaController.updateExperiencia);

/**
 * @swagger
 * /api/experiencias/{id}:
 *   delete:
 *     summary: Eliminar una experiencia profesional
 *     tags: [Experiencias]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: ID de la experiencia
 *     responses:
 *       200:
 *         description: Experiencia eliminada exitosamente
 *       400:
 *         description: ID de experiencia inválido
 *       404:
 *         description: Experiencia no encontrada
 *       500:
 *         description: Error del servidor
 */
router.delete('/:id', experienciaController.deleteExperiencia);

module.exports = router;