import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import mongoose from 'mongoose';
import http from 'http';
import { Server } from 'socket.io';
import classRoutes from './routes/class_route.js'

dotenv.config();


const PORT = process.env.PORT || 5000;
const app=express();
const server=http.createServer(app);


app.use(cors());
app.use(express.json());
app.use('/api', classRoutes);


const io= new Server(server, {
    cors:{
        origin:"http://localhost:5173",
        methods:["GET", "POST"],
    },
});

io.on("connection",  (socket)=>{
    console.log(`User connected: ${socket.id}`);

    socket.on("broadCast", (data)=>{
        console.log("Braodcasted:", data);
        io.emit("broadCast", data);
    });

    socket.on("disconnect", ()=>{
        console.log(`User disconnected: ${socket.id}`);
    });
});



mongoose.connect(process.env.MONGO_URI, {dbName:'blackboard'}).then(()=>console.log("Connected to database"))
.catch((err)=>console.error('Error connecting to database'));

app.get("/", (req, res) => {
  res.send("Hello from Express + MongoDB 🚀");
});

server.listen(PORT,()=> console.log("Server is running on 5000"));