// Required 3rd Party Modules
const config = require(`config`);
const jwt = require(`jsonwebtoken`);

// Configuration Setup
const SECRET_KEY = config.get(`COOKIES.SECRET_KEY`);
const DURATION = config.get(`COOKIES.DURATION`);

// Databse Connection
const User = require("../../models/user");

module.exports = (req, res) => {
  res.set("Cache-Control", "no-cache, no-store, must-revalidate");
  const { name, email, contact } = req.body;
  const type = req.params.service;
  const user = new User({
    name,
    contact,
    email,
    type
  });
  user
    .save()
    .then(data => {
      jwt.sign({ data }, SECRET_KEY, { expiresIn: DURATION }, (err, token) => {
        res.cookie(`UserToken`, token, { maxAge: DURATION });
        return res.redirect(`/payment?data=${token}`);
      });
    })
    .catch(err => {
      console.log(err);
      res.redirect("/");
    });
};
