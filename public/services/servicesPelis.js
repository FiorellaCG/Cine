async function getPeliculas() {
    try {
        const response = await fetch('http://localhost:3001/pelicula', {
            method:'GET',
            headers :{
                'Content-Type': 'application/json'
            }
        })
        const pelicula = await response.json()
        return pelicula


    } catch (error) {
        console.error('Error al obtener peliculas:', error);
        throw error;
    }
}

async function postPeliculas(obj) {
    try {
        const response = await fetch("http://localhost:3001/peliculas",{
            method: "POST",
            headers :{
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(obj)
        })
        const respuesta = await response.json()
        console.log(respuesta);
    } catch (error) {
        console.error(error);
    }
}

export{getPeliculas, postPeliculas}