const jwt = require('jsonwebtoken')

const SECRET = process.env.JWT_SECRET 

const verificarToken = (req,res,next) => {
    const authHeader = req.headers['authorization']
    
    if(!authHeader) {
        return res.status(401).json({error:'Token no proporcionado'})
    }
    
    // Estudiar esta parte cuando se agrego el []
    const token = authHeader.split(' ')[1] 

    if (!token) {
        return res.status(401).json({erro:'Token invalido'})
    }
    
    jwt.verify(token, SECRET,(error,decode)=> {
        if (error) {
            res.status(403).json({error:'Token invalido o expirado'})
        }

        req.usuario =decode 

        next()
    })
}


module.exports = {
    verificarToken,
    SECRET
}