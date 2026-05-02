const notFoundHandler = (req, res) => {
  res.status(404).json({ error: `Route ${req.method} ${req.url} not found.` });
};

module.exports = notFoundHandler;
