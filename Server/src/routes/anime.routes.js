import express from "express"
import {
    getAllAnime,
    getAnimeById,
    createAnime,
    updateAnime,
    deleteAnime,
    syncAnime,
} from "../controllers/anime.controller.js"

const router = express.Router()

router.get("/", getAllAnime)
router.get("/:id", getAnimeById)
router.post("/", createAnime)
router.put("/:id", updateAnime)
router.delete("/:id", deleteAnime)
router.post("/sync/:mal_id", syncAnime)

export default router
