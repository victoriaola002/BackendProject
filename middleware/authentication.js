const jwt = require("jsonwebtoken")

const auth = async(req, res)=>{
     if (!authStudent || !authStudent.startsWith("Bearer ")){
        return res.status(401).json({success: false, msg: "Authentication failed"})
    }
        const token = authStudent.split(" ")[1]
         try {
       const payload = jwt.verify(token, process.env.jwt_secret)
       req.user = {userId: payload.userId, fullname: payload.fullname}
       next() 
    } catch (error) {
        res.send(401).json({success: false, msg:"Auth failed"})
    }
}


module.exports = auth