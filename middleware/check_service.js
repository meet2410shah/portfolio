module.exports = (req, res, next) => {
  const { service } = req.params;
  if (
    service === "premium" ||
    service === "professional" ||
    service === "enterprise"
  ) {
    return next();
  }
  return res.redirect("/");
};
