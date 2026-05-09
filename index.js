const express = require("express");
require("dotenv").config();

const connectDB = require("./config/config");

const bukuRoutes = require("./routes/bukuRoutes");
const peminjamanRoutes = require("./routes/peminjamanRoutes");

const app = express();

connectDB();

app.use(express.json());

app.use("/buku", bukuRoutes);
app.use("/peminjaman", peminjamanRoutes);

app.listen(process.env.PORT, () => {
    console.log(`Server berjalan di port ${process.env.PORT}`);
});