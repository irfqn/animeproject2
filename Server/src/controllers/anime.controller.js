import Anime from "../models/Anime.js";
import { fetchAnimeFromJikan } from "../services/jikan.service.js";

/* ======================
   GET ALL ANIME
====================== */
export const getAllAnime = async (req, res) => {
    try {
        const anime = await Anime.find().sort({ updatedAt: -1 });
        res.json(anime);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

/* ======================
   GET ANIME BY ID
====================== */
export const getAnimeById = async (req, res) => {
    try {
        const anime = await Anime.findById(req.params.id);

        if (!anime) {
            return res.status(404).json({ message: "Anime not found" });
        }

        res.json(anime);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

/* ======================
   CREATE (MANUAL - OPTIONAL)
====================== */
export const createAnime = async (req, res) => {
    try {
        const anime = await Anime.create(req.body);
        res.status(201).json(anime);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

/* ======================
   UPDATE (USER DATA)
====================== */
export const updateAnime = async (req, res) => {
    try {
        const anime = await Anime.findByIdAndUpdate(
            req.params.id,
            {
                collectionStatus: req.body.collectionStatus,
                isFavorite: req.body.isFavorite,
                userRating: req.body.userRating,
                notes: req.body.notes
            },
            { new: true }
        );

        res.json(anime);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

/* ======================
   DELETE
====================== */
export const deleteAnime = async (req, res) => {
    try {
        await Anime.findByIdAndDelete(req.params.id);
        res.json({ message: "Anime deleted" });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

/* ======================
   SYNC FROM JIKAN (CORE)
====================== */
export const syncAnime = async (req, res) => {
    try {
        const data = await fetchAnimeFromJikan(req.params.mal_id);

        /* 🔗 MAP JIKAN → DB */
        const animeData = {
            malId: data.mal_id,

            titles: {
                default: data.title,
                english: data.title_english,
                japanese: data.title_japanese
            },

            imageUrl: data.images?.jpg?.large_image_url || null,

            synopsis: data.synopsis || "-",

            trailer: {
                youtubeId: data.trailer?.youtube_id || null,
                url: data.trailer?.url || null
            },

            year: data.year,
            season: data.season,
            type: data.type,
            episodes: data.episodes,
            score: data.score,

            genres: data.genres?.map(g => g.name) || []
        };

        /* 🔥 UPSERT TANPA MERUSAK USER DATA */
        const anime = await Anime.findOneAndUpdate(
            { malId: data.mal_id },
            { $set: animeData },
            { upsert: true, new: true }
        );

        res.json(anime);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Failed to sync anime" });
    }
};
