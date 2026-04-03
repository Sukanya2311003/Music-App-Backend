require("dotenv").config(); // is a command used to load environment variables from a .env file into the process.env object

const app = require("./src/app");
const connectDB= require("./src/db/db");
connectDB(); // to connect to the database before starting the server

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
