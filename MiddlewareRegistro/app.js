const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

app.use((req, res, next) => {
    const fecha = new Date().toISOString();
    console.log(`[${fecha}] ${req.method} ${req.url}`);
    next();
});

const validarUsuario = (req, res, next) => {

    const { nombre, apellido, edad, correo } = req.body;

    if (!nombre || !apellido || !edad || !correo) {
        return res.status(400).json({
            mensaje: "Todos los campos son obligatorios."
        });
    }

    if (typeof nombre !== "string" || nombre.trim() === "") {
        return res.status(400).json({
            mensaje: "El nombre es obligatorio."
        });
    }

    if (typeof apellido !== "string" || apellido.trim() === "") {
        return res.status(400).json({
            mensaje: "El apellido es obligatorio."
        });
    }

    if (isNaN(edad) || Number(edad) < 18) {
        return res.status(400).json({
            mensaje: "La edad debe ser un número mayor o igual a 18."
        });
    }

    const expresionCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!expresionCorreo.test(correo)) {
        return res.status(400).json({
            mensaje: "El correo electrónico no es válido."
        });
    }

    next();
};

app.post("/registro", validarUsuario, (req, res) => {

    const { nombre, apellido, edad, correo } = req.body;

    res.status(201).json({
        mensaje: "Usuario registrado correctamente.",
        usuario: {
            nombre,
            apellido,
            edad,
            correo
        }
    });

});

app.get("/", (req, res) => {
    res.send("Bienvenido a la API de Registro de Usuarios");
});

app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});