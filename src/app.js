const cookieParser = require("cookie-parser");
const userRoutes = require("./routes/user.routes");
const bookRoutes = require("./routes/book.routes");
const authorRoutes = require("./routes/author.routes");
const categoryRouter = require("./routes/category.routes");
const cors = require("cors");
const express = require("express");

const app = express();

app.use( cors( { origin: "http://localhost:5173", credentials: true,  } ) , );

app.use(cookieParser());
app.use(express.json());
app.use("/api/auth", userRoutes);
app.use("/api/book", bookRoutes);
app.use("/api/author", authorRoutes);
app.use("/api/category", categoryRouter);

module.exports = app;