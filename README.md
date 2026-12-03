# API de productos y usuarios

API REST sencilla desarrollada con Express. Permite consultar productos y usuarios mediante respuestas JSON.

## Iniciar el servidor

Necesitas Node.js y npm instalados. Desde la carpeta del proyecto, ejecuta:

```bash
npm install
npm run correr
```

El servidor queda disponible en `http://localhost:3500`. El comando `correr` reinicia el servidor automáticamente cuando se modifica un archivo.

## Endpoints disponibles

| Método | Ruta | Respuesta |
|---|---|---|
| `GET` | `/productos` | Lista de productos |
| `GET` | `/usuarios` | Lista de usuarios, sin contraseñas |

### Consultar productos

```javascript
const respuesta = await fetch("http://localhost:3500/productos");
const productos = await respuesta.json();

console.log(productos);
```

La respuesta es un arreglo de productos. Cada elemento incluye `id`, `title`, `price`, `description`, `category`, `image` y `rating` (`rate` y `count`).

```json
[
  {
    "id": 1,
    "title": "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
    "price": 109.95,
    "category": "men's clothing",
    "image": "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png",
    "rating": {
      "rate": 3.9,
      "count": 120
    }
  }
]
```

### Consultar usuarios

```javascript
const respuesta = await fetch("http://localhost:3500/usuarios");
const usuarios = await respuesta.json();

console.log(usuarios);
```

La respuesta es un arreglo de usuarios con `correo` y `usuario`. Las contraseñas no se incluyen.

```json
[
  {
    "correo": "patricio@correo.py",
    "usuario": "patricio"
  },
  {
    "correo": "jose@gmail.com",
    "usuario": "Jose Manuel"
  }
]
```

## Notas

- Los datos de productos están definidos en `datos.js`; los usuarios están definidos en memoria en `index.js`. No se utiliza una base de datos.
- CORS está habilitado, por lo que un frontend en otro origen puede hacer estas solicitudes.
- Las rutas devuelven JSON y usan el puerto `3500`.
