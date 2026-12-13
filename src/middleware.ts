import jwtfrom "jsonwebtok en"
import {JWT_SECRATE} from "./config.js"
export function userMiddleware(req:Request, res:Response, next:  Function){
     const header = req.body["autherization"];
    

     const decode = jwt.verify(header, JWT_SECRATE)
     if(decode){
          
          req.userId = decode.userId;
          next()
     }else{
          res.status(403).json({
            message: "You are not logged in"
        })
     }
     
}
