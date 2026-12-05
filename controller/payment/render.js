// Required 3rd Party Modules
const config = require("config");
const jwt = require("jsonwebtoken");

// Configuration Setup
const SECRET_KEY = config.get("COOKIES.SECRET_KEY");

module.exports = (req, res) => {
  res.set("Cache-Control", "no-cache, no-store, must-revalidate");
  if (!SECRET_KEY) {
    return res.status(500).send("Server configuration error");
  }
  const { UserToken } = req.cookies || {};
  if (!UserToken) {
    return res.status(401).redirect("/");
  }
  jwt.verify(UserToken, SECRET_KEY, (err, authData) => {
    if (err || !authData || !authData.data) {
      return res.status(401).redirect("/");
    }
    return res.render("checkout", { data: authData.data });
  });
};
