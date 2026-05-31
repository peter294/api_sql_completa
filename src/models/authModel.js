const db = require('../db')

const buscarUsuarios = (username, callback) => {
    const sql = 'SELECT * FROM usuarios WHERE username = ?'
    db.query(sql,[username],callback)
}

// password debe ser hash 
const crearUsuarios = (username, passwordHash,callback) => {
    const sql = 'INSERT INTO usuarios (username, password) VALUES(?,?)'
    db.query(sql,[username,passwordHash],callback)
}

module.exports ={
    buscarUsuarios,
    crearUsuarios
}