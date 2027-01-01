const fs = require("fs"); //Required to read/write files
const sqlite3 = require("sqlite3"); //Importing SQLite3
const sqlite = sqlite3.verbose(); //SQLite3 is an object, and verbose is a method

const createDB = (dbDir = "../database", dbName = "calendr.db") => {
    let dbPath;
    if (!fs.existsSync(dbDir)){
        fs.mkdirSync(dbDir);
        dbPath = `${dbDir}/${dbName}`;
    } else{
        dbPath = `${dbDir}/${dbName}`;
    }
    const db = new sqlite.Database(dbPath, (error) => {
        if (error) return console.log(error);
        console.log("Connected to DB successfully!");
    });

    return db;
}

const db = createDB();
module.exports = db;