express = require("express");
dotenv = require("dotenv");
const cors = require('cors');
const connectDB = require("./config/connectDB");
const authRoutes = require("./routes/authRoutes");

app = express();

connectDB();
app.use(cors());
app.use(express.json());

app.use("/auth", authRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {console.log(`Server listening on Port ${PORT}`)});