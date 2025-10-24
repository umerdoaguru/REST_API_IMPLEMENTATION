const express = require("express");
const dotenv = require("dotenv");
dotenv.config();
const Router = require("./routes/employeeRoutes");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());
const PORT = process.env.PORT;

app.use("/api", Router);


app.listen(PORT, () => {
  console.log(`server started on port ${PORT}`);
});
