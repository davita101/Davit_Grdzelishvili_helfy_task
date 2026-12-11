const PRIORITIES = ["low", "medium", "high"];

// ###### Checks body for POST and PUT requests
const validateTask = (req, res, next) => {
  const { title, description, priority } = req.body || {};

  if (typeof title !== "string" || title.trim() === "") {
    return res.status(400).json({ error: "Title is required." });
  }

  if (description !== undefined && typeof description !== "string") {
    return res.status(400).json({ error: "Description must be a string." });
  }

  if (!PRIORITIES.includes(priority)) {
    return res
      .status(400)
      .json({ error: "Priority must be low or medium or high." });
  }

  next();
};

export default validateTask;
