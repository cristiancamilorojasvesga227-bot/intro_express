const express = require('express');  
const app = express();  
const port = 3000; 

app.use(express.json());

// Configuración para que ignore mayúsculas/minúsculas en las rutas de la URL
app.set('case sensitive routing', false);

// Base de datos local (Array de objetos con ID único)
const listaPersonas = [
    {
        "id": 1,
        "nombre": "Juan",
        "edad": 21,
        "correo": "juan.camilo@email.com",
        "imgPerfil": ""
    },
    {
        "id": 2,
        "nombre": "Maria",
        "edad": 19,
        "correo": "maria.paula@email.com",
        "imgPerfil": ""
    },
    {
        "id": 3,
        "nombre": "Carlos",
        "edad": 24,
        "correo": "carlos.andres@email.com",
        "imgPerfil": ""
    }
];


app.get("/", (req, res) => { 
    res.send("Hola, estamos aprendiendo express con la ficha 3407184"); 
});  


app.get("/aprendices", (req, res) => {
    res.json(listaPersonas);
});


app.get("/aprendices/:id", (req, res) => {
    const idBuscado = parseInt(req.params.id);
    const aprendiz = listaPersonas.find(p => p.id === idBuscado);

    if (!aprendiz) {
        return res.status(404).json({ 
            error: "Aprendiz no encontrado",
            mensaje: `No existe ningún registro con el ID ${idBuscado}`
        });
    }

    res.json(aprendiz);
});

app.get("/aprendices/nombre/:nombreRecibido", (req, res) => {
    const nombreBuscado = req.params.nombreRecibido;
    const aprendizEncontrado = listaPersonas.find(
        p => p.nombre.toLowerCase() === nombreBuscado.toLowerCase()
    );


    if (!aprendizEncontrado) {
        return res.status(404).json({ 
            error: "Aprendiz no encontrado",
            mensaje: `No se encontró a nadie llamado '${nombreBuscado}'`
        });
    }

    res.json(aprendizEncontrado);
});

app.post("/aprendices", (req, res) => {
    const datosAprendiz = req.body;
    
    // Validar que tenga los campos necesarios
    if (!datosAprendiz.nombre || !datosAprendiz.edad || !datosAprendiz.correo) {
        return res.status(400).json({ 
            error: "Campos incompletos",
            mensaje: "Debe proporcionar nombre, edad y correo"
        });
    }
    
    // Validar que el nombre tenga mínimo 3 letras
    if (datosAprendiz.nombre.length < 3) {
        return res.status(400).json({ 
            error: "Nombre inválido",
            mensaje: "El nombre debe tener mínimo 3 letras"
        });
    }
    
    // Validar que el correo sea un email válido
    const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexCorreo.test(datosAprendiz.correo)) {
        return res.status(400).json({ 
            error: "Correo inválido",
            mensaje: "El correo debe ser un email válido (ejemplo: usuario@email.com)"
        });
    }
    
    // Generar nuevo ID (mayor que el último)
    const nuevoId = Math.max(...listaPersonas.map(p => p.id)) + 1;
    
    // Crear nuevo aprendiz
    const nuevoAprendiz = {
        id: nuevoId,
        nombre: datosAprendiz.nombre,
        edad: datosAprendiz.edad,
        correo: datosAprendiz.correo,
        imgPerfil: datosAprendiz.imgPerfil || ""
    };
    
    // Agregar a la lista
    listaPersonas.push(nuevoAprendiz);
    
    res.status(201).json({
        mensaje: "Aprendiz creado exitosamente",
        aprendiz: nuevoAprendiz
    });
});

// Inicio del servidor HTTP
app.listen(port, () => { 
    console.log(`Servidor en funcionamiento en: http://localhost:${port}`); 
});
