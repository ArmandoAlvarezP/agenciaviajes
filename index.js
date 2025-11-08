// Con sintaxis common JS
//const express = require('express');

// Con sintaxis de modulos (Requiere configuración en el package.json)
import express from 'express';
import router from './routes/index.js';
import db from './config/db.js';

const app = express();

// Conectar la BD 
db.authenticate()
    .then( () => console.log('Base de Datos Conectada') )
    .catch( error => console.log(error) );

// Definir puerto 
const port = process.env.PORT || 4000;

// Habilitar PUG
app.set('view engine', 'pug');

// Obtener el año actual 
app.use( (req, res, next) => {
    const year = new Date();

    res.locals.actualYear = year.getFullYear();

    res.locals.nombreSitio = 'Agencia de Viajes';

    return next();
});

// Agregar body parser para leer los datos del formulario 
app.use(express.urlencoded({extended:true}));

// Definir la carpeta pública 
app.use(express.static('public')); 

// Agregar router
app.use('/', router);

app.listen(port, () => {
    console.log(`Servidor corriendo en el puerto ${port}`);
});

