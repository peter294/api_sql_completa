const express = require('express')
const router = express.Router()
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')


const {buscarUsuarios, crearUsuarios} = require ('../models/authModel')
const {SECRET} = require('../middleware/authMiddleware')

router.post('/register', (req,res)=>{
    const {username, password} = req.body 

    if(!username || !password) {
        return res.status(400).json({error: 'Username y Password requeridos'})
    }

    const passwordHasd = bcrypt.hashSync(password,10)

    crearUsuarios(username,passwordHasd, (error, resultado)=>{
        if(error ){
            if(error.code === 'ER_DUP_ENTRY'){
                return res.status(409).json({error: 'El usuario ya existe'})
            }

            return res.status(500).json({error: 'Error creando el usuario'})
        }

        res.status(201).json({msg : 'Usuario creado'})
    })

})

router.post('/login', (req,res)=>{
    const{username, password} = req.body

    if(!username || !password){
        return res.status(400).json({error: 'Username y Password requeridos'})
    }

    buscarUsuarios(username, (error,resultados)=>{
        if(error){
            return res.status(500).json({error :'Error en el servidor'})
        }

        if (resultados.length === 0) {
            return res.status(500).json({error: 'Credenciales invalidas'})
        }

        const usuario = resultados[0]

        const passwordValido = bcrypt.compareSync(password,usuario.password)
        
        if(!passwordValido) {
            return res.status(401).json({error:'Credenciales invalidas'})
        }

        const token = jwt.sign(
            {id: usuario.id, username: usuario.username},
            SECRET,
            {expiresIn: '2h'}
        )

        res.json({token})
    })
})

module.exports= router