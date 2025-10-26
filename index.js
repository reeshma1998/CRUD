require('dotenv').config()
const cors=require('cors')
const express=require('express')
require('./db/connectingdb')
const router=require('./routers/route')
const pfserver=express()
pfserver.use(cors())

pfserver.use(express.json())
pfserver.use(router)
const PORT=process.env.PORT||3000

pfserver.listen(PORT,()=>{
    console.log(`pfserver using port ${PORT} running`);
    
})
