const express = require("express");
const cors = require("cors");

const hotelRoutes = require("./routes/hotels");
const tripRoutes = require("./routes/trips");
const dayRoutes = require("./routes/days");
const nightRoutes = require("./routes/nights");
const staticRoutes = require("./routes/static");
const pdfRoutes = require("./routes/pdf");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend is working!");
});

app.use("/api/hotels", hotelRoutes);
app.use("/api/trips", tripRoutes);
app.use("/api/days", dayRoutes);
app.use("/api/nights", nightRoutes);
app.use("/api/static", staticRoutes);
app.use("/api/pdf", pdfRoutes);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});