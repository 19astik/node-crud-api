import express from "express";
import nodemon from "nodemon";
import  connectMongoDb  from "./connection.js";
import fs from "fs";
import  userRouter  from "./routes/user_Routes.js";
import { logReqRes } from "./middlewares/index.js";
import controller from "./controllers/usercontroller.js";

import users from "./MOCK_DATA.json" with { type: "json"};
const app = express();
const PORT = 4000;

//connection
 connectMongoDb("mongodb://localhost:27017/Astik-app-1")
 .then(() => console.log("connected to mongodb"))
    .catch((err) => console.log(err));

 
//Middleware - plugin
app.use(express.urlencoded({ extended: false }));
app.use(logReqRes("log.txt"));

// routes
app.use("/api/users", userRouter);


app.listen(PORT, () =>{
     console.log(`server is running at port ${PORT}...`);
});