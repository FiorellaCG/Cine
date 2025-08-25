import { getPeliculas } from "../services/servicesPelis.js";

console.log(getPeliculas)

async function datosPeliculas() {
    const datosPeliculasRecibidas = await getPeliculas()
    console.log(datosPeliculasRecibidas)
}

datosPeliculas