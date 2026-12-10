const listado = [
    {id: 1, titulo: "Es un título"},
    {id: 2, titulo: "Es un título 7"},
    {id: 3, titulo: "Es un título 4"},
    {id: 4, titulo: "Es un título #5"},
]

let idBuscar = 2
let listadoVariable = listado

const indice = listadoVariable.findIndex(function (item) {
    return item.id === idBuscar
})

console.log(listado[indice], "indice:", indice);
listado[indice] = {...listado[indice], titulo: "Esto es nuevo"}
console.log("Mira esto", listado);

// {id: 2, titulo: "Es un título 7"}
/**
{...{id: 2, titulo: "Es un título 7"}, titulo: "Esto es nuevo"}
{ id: 2, titulo: "Es un título 7", titulo: "Esto es nuevo"}
{ id: 2, titulo: "Esto es nuevo"}
 */