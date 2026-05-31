// API de peliculas  
require('dotenv').config()

const express = require('express')
const morgan = require('morgan')
const helmet = require('helmet')
const cors = require('cors')
const rateLimit= require('express-rate-limit')
const app = express()

const PORT = process.env.PORT || 3000

const limiter =rateLimit({
    windowMs :15 *60 *1000, //  15 minutos en milisengundos 
    max : 5, 
    message: "Has superado el límite de solicitudes. Por favor , inténtalo de nuevo más tarde."
})
const productosRoutes = require('./routes/productos')
const authRoutes = require('./routes/auth')

app.use(express.json())
app.use(morgan('dev'))
app.use(helmet())
app.use(cors())
app.use(limiter)

/* Para bloquear con cors 

app.use(cors({
    origin:'http://localhost:5500',
    methods: ['GET','POST','PUT', 'DELETE']
}))*/

app.use('/peliculas', productosRoutes)
app.use("/",authRoutes)

app.listen(PORT, ()=> {
    console.log('Servidor corriendo en http://localhost:'+PORT)
})