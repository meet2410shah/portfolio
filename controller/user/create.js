// Required 3rd Party Modules
const config = require("config");
const jwt = require("jsonwebtoken");

// Configuration Setup
const SECRET_KEY = config.get("COOKIES.SECRET_KEY");
const DURATION = config.get("COOKIES.DURATION");

// Database Model
const User = require("../../models/user");

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

module.exports = (req, res) => {
  res.set("Cache-Control", "no-cache, no-store, must-revalidate");
  if (!SECRET_KEY) {
    return res.status(500).send("Server configuration error");
  }

  const { name, email, contact } = req.body || {};
  const type = req.params.service;

  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    (typeof contact !== "string" && typeof contact !== "number")
  ) {
    return res.status(400).redirect("/");
  }

  const cleanName = name.trim();
  const cleanEmail = email.trim().toLowerCase();
  const cleanContact = String(contact).trim();

  if (
    !cleanName ||
    cleanName.length > 100 ||
    !EMAIL_RE.test(cleanEmail) ||
    !/^\d{7,15}$/.test(cleanContact)
  ) {
    return res.status(400).redirect("/");
  }

  const user = new User({
    name: cleanName,
    contact: Number(cleanContact),
    email: cleanEmail,
    type
  });

  user
    .save()
    .then(data => {
      const tokenPayload = {
        _id: data._id,
        name: data.name,
        email: data.email,
        contact: data.contact,
        type: data.type
      };
      jwt.sign(
        { data: tokenPayload },
        SECRET_KEY,
        { expiresIn: Math.floor(Number(DURATION) / 1000) || 3000 },
        (err, token) => {
          if (err || !token) {
            return res.status(500).redirect("/");
          }
          res.cookie("UserToken", token, {
            maxAge: DURATION,
            httpOnly: true,
            sameSite: "lax",
            secure: process.env.NODE_ENV === "production"
          });
          return res.redirect("/payment");
        }
      );
    })
    .catch(() => {
      return res.status(500).redirect("/");
    });
};
