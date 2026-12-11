//#### Runs when no route matched the request
export const notFound = (req, res) => {
  res.status(404).json({ error: "Route not found" });
};

//#### Catches all errors from routes and middleware
export const errorHandler = (err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Invalid JSON" });
  }

  console.error(err);
  res.status(500).json({ error: "Something went wrong" });
};
