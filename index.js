const connection = require("./database/connection");

const express = require("express");
const app = express();

const cookieParser = require(`cookie-parser`);

app.set("view engine", "ejs");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(__dirname + `/client/build/`));
app.use(cookieParser());

/*
const service = require("./routes/service");
const cms = require("./routes/cms");
const payment = require("./routes/payment");

app.use("/services", service);
app.use("/cms", cms);
app.use("/payment", payment);

app.get("/", (req, res) => {
  res.render("index");
});
*/
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server Started");
});
