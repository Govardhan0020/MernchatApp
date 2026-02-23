import http from "http";
import express from "express";
import { Server } from "socket.io";

const app = express();

// console.log(" hello , 4")
const server = http.createServer(app);
const io = new Server(server, {
    cors: {
      //  origin: ["http://localhost:3000"],
      //  origin: ["http://127.0.0.1:3000/"],
        methods: ["GET", "POST"],
    },
})

const userSocketMap = {};

export const getReceiverSocketId = (receiverId) => {
    return userSocketMap[receiverId]
}

io.on("connection", (socket) => {
    console.log("hello ")
    console.log("a user connected ", socket.id)

    const userId = socket.handshake.query.userId;
    console.log(userId, "user id ")
if(userId != "undefined") userSocketMap[userId] = socket.id;

io.emit("getOnlineUsers", Object.keys(userSocketMap));


    socket.on("disconnect", () => {
        console.log(" user disconnected", socket.id)
        delete userSocketMap[userId];
        io.emit("getOnlineUsers", Object.keys(userSocketMap));

    })
})


export { app, io, server }; 