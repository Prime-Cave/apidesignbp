import * as dotenv from 'dotenv';
dotenv.config(); // Load .env file into process.env so that we can access it in our code
import config from './config'
import app from './server';

// process.on('uncaughtException',()=>{ // Do this to catch uncaught errors in node

// })


app.listen(config.port, ()=>{
  console.log("Hello on the http://loclahost");
}) // this is used to start the server on port 