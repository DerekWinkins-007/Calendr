const express = require("express"); //Import the express library
const app = express(); //Used to create the app
/*const createDB = require("../db-config/database.js");
const db = createDB();*/
const db = require("../db-config/database.js");
const calendr = require("../models/Calendr.js");

/* app.use("/", (req, res, next) =>{
    console.log("Logging..")
    next()
});
*/ //Middleware

app.get("/", (req, res) =>{ 
    res.send("Praise the LORD!")
}); //Route definition, req: Request Object, res: Response Object, "/": The URL
//Both req and res object required, otherwise an error will occur, and order must be maintained

/*
app.listen(7000, () => {
    console.log("Server running on port 7000")
}); //Serve starter
*/ //Was used for initial development of the server

const port = process.env.PORT || 7000; //To check it with the PORT Value:
//nodemon --exec "node --env-file=.env" index.js
app.listen(port, () => {
    console.log(`Server running on port ${port}`)
});

/*Note: package.json was modified to ensure 'npm start' could start the server.
The modification made was under the 'scripts' section, where "start" was added, and
made to do "node index.js", and later, once nodemon was installed, 'script' section was
once again modified for 'dev' to run nodemon --exec "node --env-file=.env" index.js*/