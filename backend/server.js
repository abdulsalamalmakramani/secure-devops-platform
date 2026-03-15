const express = require('express')
const cors = require('cors')
const jwt = require('jsonwebtoken')

const app = express()

app.use(cors())
app.use(express.json())

const SECRET = "zerotrustsecret"

let users = [
 {username:"admin",password:"admin123"}
]

let accessLogs = []
let securityAlerts = []

let failedAttempts = 0

/* REGISTER USER */

app.post('/register',(req,res)=>{

 const {username,password} = req.body

 const existing = users.find(u=>u.username===username)

 if(existing){
  return res.json({message:"User already exists"})
 }

 users.push({username,password})

 res.json({message:"User registered successfully"})

})


/* LOGIN */

app.post('/login',(req,res)=>{

 const {username,password} = req.body

 const user = users.find(u => u.username===username && u.password===password)

 if(!user){

 failedAttempts++

 securityAlerts.push({
  type:"Failed Login Attempt",
  username:username,
  time:new Date()
 })

 if(failedAttempts >= 3){

  securityAlerts.push({
   type:"Brute Force Attack Detected",
   time:new Date()
  })

 }

 console.log("⚠ SECURITY ALERT: Invalid login attempt:",username)

 return res.status(401).json({message:"Unauthorized"})
}

  

 const token = jwt.sign({username},SECRET)

 failedAttempts = 0

 // log login access
 accessLogs.push({
  user:username,
  time:new Date()
 })

 console.log("User logged in:",username)

 res.json({token})

})


/* ZERO TRUST SECURITY */

function verifyToken(req,res,next){

 const token = req.headers.authorization

 if(!token){

  securityAlerts.push({
   type:"Unauthorized Dashboard Access",
   time:new Date()
  })

  return res.status(403).json({message:"Access denied"})
 }

 try{

  jwt.verify(token,SECRET)

  next()

 }catch{

  res.status(401).json({message:"Invalid token"})

 }

}


/* PROTECTED DASHBOARD API */

app.get('/logs',verifyToken,(req,res)=>{

 let alert = "no suspicious activity"

 if(securityAlerts.length > 0){
  alert = securityAlerts[securityAlerts.length-1].type
 }

 res.json({
  system:"running",
  alerts:alert,
  time:new Date()
 })

})






/* ADMIN ACCESS LOGS */

app.get('/admin/logins',(req,res)=>{
 res.json(accessLogs)
})


/* SECURITY ALERTS */

app.get('/admin/alerts',(req,res)=>{
 res.json(securityAlerts)
})


app.listen(5000,()=>{
 console.log("Secure backend running on port 5000")
})