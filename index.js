const express = require("express");
require("dotenv").config();
const dbConnection = require("./config/dbconnection.config");
const dealRoutes = require("./routes/deals.routes");

const app = express();

app.use(express.json());
app.use("/deals", dealRoutes);

dbConnection();
app.listen(process.env.port, () => {
    console.log(`Server running on port ${process.env.port}`);
});