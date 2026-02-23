        import express from "express"
        import cookieParser from "cookie-parser";
        import dotenv from "dotenv"
        dotenv.config();
        import authRoutes from "./Routes/auth.routes.js"
        import messagesRoutes from "./Routes/messages.routes.js"
        import userRoutes from "./Routes/user.routes.js"

        import connectToMongoDB from "./db/connectMongodb.js";
        // import user from "./models/user.model.js";
        import { app, server } from "./socket/socket.js"

        // const app = express()
        app.use(express.json());
        app.use(cookieParser());

        let port = process.env.PORT || 5000


        app.use("/api/auth", authRoutes)
        app.use("/api/messages", messagesRoutes)
        app.use("/api/users", userRoutes)



        server.listen(port, () => {
            connectToMongoDB();
            console.log(" server  running ...")
        })