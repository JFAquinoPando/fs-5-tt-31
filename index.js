import express, { response } from "express";
import cors from "cors";
import { productos } from "./datos.js";

const aplicacion = express()
aplicacion.use(cors())
aplicacion.use(express.json())
aplicacion.use(express.urlencoded({ extended: true }))

/*BD Usuarios */
const usuarios = [
    {
        "correo": "patricio@correo.py",
        "clave": "MTIzNDU=",
        "usuario": "patricio"
    },
    {
        "correo": "jose@gmail.com",
        "clave": "NjU0MzIx",
        "usuario": "Jose Manuel"
    }
]

aplicacion.get("/", function (peticion, respuesta) {
    respuesta.send("Hola, bienvenido")
})


aplicacion.get("/usuarios", function (peticion, respuesta) {
    respuesta.send([...usuarios.map(function (item) {
        return {
            correo: item.correo,
            usuario: item.usuario
        }
    })])
})

aplicacion.post("/login", function (peticion, respuesta) {
    console.log(peticion.body);
    
    const { correo, clave } = peticion.body
    const claveCodificada = Buffer.from(clave, 'utf8').toString('base64')

    const pasa = usuarios.filter(
        function (item) {
            return correo === item.correo &&
                claveCodificada === item.clave
        }
    )
    if (pasa.length === 1) {
        respuesta.send({
            login: true,
            mensaje: "Login correcto",
            usuario: pasa[0].usuario,
            correo: pasa[0].correo
        })
    } else {
        respuesta.send({
            login: false,
            mensaje: "usuario no existe",
            usuario: "",
            correo: ""
        })
    }


    // Buffer.from(variable, 'utf8').toString('base64');

})


aplicacion.get("/productos", function (peticion, respuesta) {
    respuesta.send(productos)
})

aplicacion.listen(3500, () => {
    console.log(`Hola, estamos en la url ---> http://localhost:3500`);

})