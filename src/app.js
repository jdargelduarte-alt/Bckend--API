// src/app.js
const express = require('express');
const connectDB = require('./config/db');
const cors = require('cors');
const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');
require('dotenv').config(); // Cargar variables de entorno

const app = express();

// Conectar a la base de datos
connectDB();

// Middleware para CORS (permitir solicitudes desde tu front-end)
app.use(cors());

// Middleware para parsear JSON
app.use(express.json());

// Definición de las opciones de Swagger/OpenAPI
const swaggerOptions = {
    swaggerDefinition: {
        openapi: '3.0.0',
        info: {
            title: 'API de Hoja de Vida - Experiencias Profesionales',
            version: '1.0.0',
            description: 'API para gestionar las experiencias profesionales en una hoja de vida',
            contact: {
                name: 'Jose Daniel Argel Duarte',
                email: 'jdargelduarte@gmail.com'
            }
        },
        servers: [
            {
                url: `http://localhost:${process.env.PORT || 5000}`,
                description: 'Servidor de desarrollo local'
            }
        ],
        components: {
            schemas: {
                Experiencia: {
                    type: 'object',
                    properties: {
                        _id: { type: 'string', description: 'ID único de la experiencia' },
                        titulo: { type: 'string', description: 'Título del puesto' },
                        empresa: { type: 'string', description: 'Nombre de la empresa' },
                        ciudad: { type: 'string', description: 'Ciudad donde se realizó la experiencia' },
                        fechaInicio: { type: 'string', format: 'date', description: 'Fecha de inicio (YYYY-MM-DD)' },
                        fechaFin: { type: 'string', format: 'date', description: 'Fecha de fin (YYYY-MM-DD)', nullable: true },
                        esActual: { type: 'boolean', description: 'Indica si es la experiencia actual', default: false },
                        descripcion: {
                            type: 'array',
                            items: { type: 'string' },
                            description: 'Lista de responsabilidades o logros'
                        },
                        createdAt: { type: 'string', format: 'date-time', description: 'Fecha de creación del registro' },
                        updatedAt: { type: 'string', format: 'date-time', description: 'Fecha de última actualización del registro' }
                    },
                    required: ['titulo', 'empresa', 'fechaInicio']
                },
                ExperienciaInput: {
                    type: 'object',
                    properties: {
                        titulo: { type: 'string', description: 'Título del puesto' },
                        empresa: { type: 'string', description: 'Nombre de la empresa' },
                        ciudad: { type: 'string', description: 'Ciudad donde se realizó la experiencia' },
                        fechaInicio: { type: 'string', format: 'date', description: 'Fecha de inicio (YYYY-MM-DD)' },
                        fechaFin: { type: 'string', format: 'date', description: 'Fecha de fin (YYYY-MM-DD)', nullable: true },
                        esActual: { type: 'boolean', description: 'Indica si es la experiencia actual', default: false },
                        descripcion: {
                            type: 'array',
                            items: { type: 'string' },
                            description: 'Lista de responsabilidades o logros'
                        }
                    },
                    required: ['titulo', 'empresa', 'fechaInicio']
                }
            }
        }
    },
    apis: ['./src/routes/*.js'] // Rutas donde Swagger encontrará las definiciones
};

const swaggerDocs = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocs));


// Definir rutas
app.use('/api/experiencias', require('./routes/experienciaRoutes'));

// Manejador de ruta por defecto
app.get('/', (req, res) => {
    res.send('API de Experiencias Profesionales funcionando...');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Servidor Express corriendo en el puerto ${PORT}`));