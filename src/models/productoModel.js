// Este archivo se utiliza para buscar en la base de datos 

const db = require('../db')


//Obtener las peliculas 
const obtenerPeliculas = (callback) => {
    const sql = 'SELECT * FROM peliculas'

    db.query(sql,callback)
}

//Crear pelicula
const crearPeliculas = (peliculas,callback) => {
    const sql = 'INSERT INTO peliculas(titulo,director, ano,genero) VALUES (?,?,?,?)' 

    db.query(
        sql,
        [peliculas.titulo, peliculas.director,peliculas.ano,peliculas.genero],
        callback
    )
}

//Actualizar peliculas 
const actualizarPeliculas = (id, peliculas, callback) => {
    const sql = 'UPDATE peliculas SET titulo = ? , director = ? , ano= ?, genero= ? WHERE id = ?'

    db.query(
        sql,
        [peliculas.titulo,peliculas.director,peliculas.ano,peliculas.genero,id],
        callback
    )
}

//Eliminar Productos 
const eliminarPeliculas = (id,callback) => {
    const sql = 'DELETE FROM peliculas WHERE id = ?'

    db.query(
        sql,
        [id],
        callback
    )
}

module.exports={
    obtenerPeliculas,
    crearPeliculas,
    actualizarPeliculas,
    eliminarPeliculas
}