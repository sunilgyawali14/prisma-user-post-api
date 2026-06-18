import express from "express";
import { config } from "dotenv";
import routes from "./routes/user-post.routes.js";
import authRoutes from "./routes/authRoutes.js";

config();

const app = express();

app.use(express.json());
app.use("/api", routes);
app.use("/auth", authRoutes);

app.get("/", (req, res) => {
  res.send({
    status: "ok",
    message: "Prisma Express API running on port 8000",
  });
});

const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
