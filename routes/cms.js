const router = require("express").Router();

router.get("/:cms", (req, res) => {
  if (req.params.cms === "wordpress") {
    res.render("wordpress");
  } else if (req.params.cms === "joomla") {
    res.render("joomla");
  } else if (req.params.cms === "drupal") {
    res.render("drupal");
  } else {
    res.redirect("/");
  }
});

module.exports = router;
