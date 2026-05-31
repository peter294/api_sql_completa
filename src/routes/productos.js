// Este archivo se utiliza para manejar la actualizacion de los datos 
const express = require('express')
const router = express.Router()

const productoModel = require('../models/productoModel')
const {verificarToken} = require('../middleware/authMiddleware')


//Metodo Get de HTTP para consultar 

router.get('/', (req,res) => {

    productoModel.obtenerPeliculas((error,resultado) => {

        if (error) {
            res.status(500).send({error:'Error consultando los productos'})
        }
        else {
            res.json(resultado)
        }

    })
    
})

//Metodo POST para crear 
router.post('/',verificarToken,(req,res) => {
    const peliculas = req.body 
    
    productoModel.crearPeliculas(peliculas, (error, resultado) =>{
        
        if(error) {
            res.status(500).send({error:"Error creando el producto"})
        }
        else {
            peliculas.id = resultado.insertId

            res.status(201).json(peliculas)
        }

    })

})

//Metodo PUT para actualizar 

router.put('/:id',verificarToken, (req,res) =>{
    const id = parseInt(req.params.id)

    const peliculas = req.body 

    productoModel.actualizarPeliculas(id, peliculas, (error, resultado) => {
        
        if(error) {
            
            res.status(500).send({error: 'Error actualizando el producto'})
        }
        else{
            if (resultado.affectedRows === 0) {
                res.status(404).send({error:'Producto no encontrado'})
            }
            else {
                res.send({msg:'Producto Actualizado'})
            }
        }
    })
   

})

//Metodo DELETE del protocolo HTTP para eliminar 

router.delete('/:id',verificarToken, (req,res) => {
    const id =parseInt(req.params.id)
    
    productoModel.eliminarPeliculas(id, (error, resultado)=>{
        
        if (error) {
            res.status(500).send({error:'Error eliminando el producto'})
        }
        else {
            if (resultado.affectedRows === 0) {
                res.status(404).send({error:'Pelicula no encontrada'})
            }
            else {
                res.send({msg:'Pelicula eliminada'})
            }
        }
    })
})

module.exports = router