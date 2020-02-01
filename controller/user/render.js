module.exports = (req, res) => {
  const { service } = req.params;
  return res.render(service);
};
