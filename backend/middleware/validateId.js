//### Checks [ :id ] in the url if is a positive whole number!
const validateId = (req, res, next) => {
  const { id } = Number(req.params);
  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({ error: "Invalid task id" });
  }

  next();
};

export default validateId;
