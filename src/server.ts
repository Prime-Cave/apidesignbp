import express from "express";
import router from "./router";
import morgan from "morgan";
import cors from "cors";
import { protect } from "./modules/auth";
import { createNewUser, signin } from "./handlers/user";

const app = express();

app.use(cors()); // this is used to check if the request is coming from the same origin
app.use(morgan("dev")); // this is used to log the request that is made to the server and calls the next middleware in the stack
app.use(express.json()); // this is used to parse the request body and convert it to json
app.use(express.urlencoded({ extended: true })); // this is used to parse the request body and convert it to urlencoded, and turn the params to an object

app.get("/", (req, res, next) => {
  res.json({message:'hello'})
});

app.use("/api",protect, router); // this is used to mount the router to the /api path and the protect middleware is used to check if the request is authorized

app.post('/user', createNewUser);
app.post('/signin', signin);

app.use((err,req,res,next)=>{
  if(err.type == 'auth'){
    res.status(401).json({message: 'unauthorized'})
  } else if (err.type == 'input'){
    res.status(400).json({message: 'invalid input'})
  } else {
    res.status(500).json({message: 'oops'})
  }
})

export default app;
