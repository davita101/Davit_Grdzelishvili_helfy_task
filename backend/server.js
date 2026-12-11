import express from "express";
import cors from "cors";
import routes from "./routes/route.js";
import { notFound, errorHandler } from "./middleware/errorHandler.js";

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Task Manager API is running" });
});

app.use("/api", routes);

//### Errorhandler routes
app.use(notFound);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
