import express from "express";
import cors from "cors";
import animeRoutes from "./routes/anime.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/anime", animeRoutes);

app.get("/", (req, res) => {
  res.send("Anime API is running 🚀");
});

export default app;
