const createDB = require("../db-config/database.js");
const db = require("../db-config/database.js");
const sqlQuery = db.run(`
    CREATE TABLE IF NOT EXISTS deadlines (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        source TEXT NOT NULL CHECK(source IN ('LMS', 'Teams', 'Manual')),
        subject_name TEXT NOT NULL,
        course_code TEXT,
        teacher_name TEXT,
        assignment_name TEXT NOT NULL,
        due_at TEXT NOT NULL,
        details TEXT
    )
`, (error) => {
    if (error) return console.log("Error creating table:", error);
    console.log("Deadlines table ready!");
});