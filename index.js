const express = require("express")
const app = express()
const dotenv = require("dotenv")
const mongoose = require("mongoose")
async function connectdb(){
   try{
   await  mongoose.connect("mongodb+srv://sivasai:sai123@cluster0.wrjug5y.mongodb.net/sai");
   console.log("connected")
   }
   catch(e){
    console.log("failed")
   }
}
connectdb()
const sschema = new mongoose.Schema({
    Name : {
        type: String,
        required : true,
    },
    Email:{
         type: String,
        required : true,
    },
    Password:{
         type: String,
        required : true,
    }
})
const user = mongoose.model("user",sschema);


dotenv.config()
const port = process.env.port|| 3000
app.use(express.static(__dirname+"/public"))
app.use(express.urlencoded({extended:true}))
//html files serve
app.get('/',(req,res)=>{
    res.sendFile(__dirname+"/public/home.html")
})
app.get('/signup',(req,res)=>{
     res.sendFile(__dirname+"/public/signup.html")
})
app.get('/login',(req,res)=>{
     res.sendFile(__dirname+"/public/login.html")
})
app.get('/reciepe',(req,res)=>{
     res.sendFile(__dirname+"/public/reciepe.html")
})
// perform post 
app.post('/signupSubmit',(req,res)=>{
    const {name,email,password} = req.body
    try{
    user.create({
        Name:name,
        Email:email,
        Password:password
    });
    res.redirect('/login')

}
   catch(e){
    console.log(e);
   }
})
app.post('/loginSubmit',(req,res)=>{
    const {email,password} = req.body
    const cred = user.find({Email:email,Password:password});
    if(cred){
        res.redirect('/reciepe')
    }
    else{
        res.redirect('/login')
    }

})
app.listen(port,()=>{
    console.log(`http://localhost:${port}`)
})