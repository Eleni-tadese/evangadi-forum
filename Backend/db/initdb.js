// Creates the database tables by running db/schema.sql against the
// configured database. Run once with:  npm run initdb
const fs = require("fs");
const path = require("path");
const dbconnect = require("./dbconfig");

async function init() {
  try {
    const sql = fs.readFileSync(path.join(__dirname, "schema.sql"), "utf8");
    await dbconnect.query(sql);
    console.log("✅ Tables created (users, questions, answers).");
  } catch (err) {
    console.error("❌ Failed to create tables:", err.message);
    process.exitCode = 1;
  } finally {
    await dbconnect.end();
  }
}

init();
