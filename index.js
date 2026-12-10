import express from "express";
import cors from "cors";
import { productos } from "./datos.js";

const aplicacion = express()
aplicacion.use(cors({
    exposedHeaders: ["X-Total-Count", "X-Total-Pages", "X-Current-Page", "X-Page-Size"]
}))
aplicacion.use(express.json())
aplicacion.use(express.urlencoded({ extended: true }))
let productosVariables = productos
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


/* Apartado de productos */

aplicacion.get("/productos", function (peticion, respuesta) {
    const paginaQuery = peticion.query.pagina
    const pagina = paginaQuery === undefined ? 1 : Number(paginaQuery)
    const cantidadPorPagina = 20

    if (
        (paginaQuery !== undefined && typeof paginaQuery !== "string") ||
        !Number.isSafeInteger(pagina) ||
        pagina < 1 ||
        !Number.isSafeInteger((pagina - 1) * cantidadPorPagina)
    ) {
        return respuesta.status(400).json({
            mensaje: "El parámetro pagina debe ser un entero positivo."
        })
    }

    const inicio = (pagina - 1) * cantidadPorPagina
    const total = productosVariables.length
    const totalPaginas = Math.ceil(total / cantidadPorPagina)
    const productosPagina = productosVariables.slice(inicio, inicio + cantidadPorPagina)

    respuesta.set({
        "X-Total-Count": String(total),
        "X-Total-Pages": String(totalPaginas),
        "X-Current-Page": String(pagina),
        "X-Page-Size": String(cantidadPorPagina)
    })
    respuesta.json(productosPagina)
})

aplicacion.get("/productos/:id", function (peticion, respuesta) {
    const { id } = peticion.params
    const resultado = productosVariables.filter(function (item) {
        return item.id === parseInt(id)
    })
    respuesta.send(...resultado)
})


// Cuando el MÉTODO ES POST, su codigo de respuesta por defecto es 201
aplicacion.post("/productos", function (peticion, respuesta) {
    // Iphone 18 Pro Max
    const {usuario, titulo, precio, descripcion, categoria, imagen} = peticion.body
    const nuevoProducto = {
        // si la cantidad actual de productos es 8
        // el ultimo id antes de agregar este nuevo era 7
        id: productos.length + 1,
        title: titulo,
        price: precio,
        description: descripcion,
        category: categoria,
        image: imagen,
        creador: usuario,
        rating: {
            rate: 0,
            count: 0
        }
    }
    productosVariables.push(nuevoProducto)
    respuesta.status(201).json({"mensaje": "Se ha creado el producto", detalles: nuevoProducto})
})

//Ahora vamos a eliminar el producto... mediante su ID
aplicacion.delete("/productos/:id", function (peticion, respuesta) {

    const { id } = peticion.params
    productosVariables = productosVariables.filter(
        function(item){
            return item.id !== parseInt(id)
        }
    )
    respuesta.send(productosVariables)
})


//Ahora vamos a editar el producto... mediante su ID y el cuerpo (si, como si fuera un POST)
aplicacion.put("/productos/:id", function (peticion, respuesta) {

    const { id } = peticion.params
    const { usuario, titulo, descripcion, categoria, imagen, precio } = peticion.body
    const posicion = productosVariables.findIndex(function (item) {
        return parseInt(id) === item.id
    })
    productosVariables[posicion] = {
        ...productosVariables[posicion],
        title: titulo,
        price: precio,
        description: descripcion,
        category: categoria,
        image: imagen,
        creador: usuario,
    }
    respuesta.send(productosVariables[posicion])
})

/* 
"id": 1,
"title": "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
"price": 109.95,
"description": "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday",
"category": "men's clothing",
"image": "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png",
"rating": {
    "rate": 3.9,
    "count": 120
}
*/


aplicacion.listen(3500, () => {
    console.log(`Hola, estamos en la url ---> http://localhost:3500`);

})