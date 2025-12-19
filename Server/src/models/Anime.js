import mongoose from "mongoose";

const AnimeSchema = new mongoose.Schema(
    {
        /* ======================
           REFERENCE DATA (JIKAN)
        ====================== */
        malId: {
            type: Number,
            required: true,
            unique: true,
            index: true
        },

        titles: {
            default: String,
            english: String,
            japanese: String
        },

        imageUrl: String,

        synopsis: {
            type: String,
            default: "-"
        },

        trailer: {
            youtubeId: String,
            url: String
        },

        year: Number,
        season: String,
        type: String, // TV / Movie / OVA
        episodes: Number,
        score: Number,

        genres: {
            type: [String],
            default: []
        },

        /* ======================
           USER PERSONAL DATA
        ====================== */
        collectionStatus: {
            type: String,
            enum: ["Watching", "Completed", "Plan to Watch", "Dropped"],
            default: "Plan to Watch",
            index: true
        },

        isFavorite: {
            type: Boolean,
            default: false,
            index: true
        },

        userRating: {
            type: Number,
            min: 0,
            max: 10
        },

        notes: {
            type: String,
            maxlength: 500
        }
    },
    { timestamps: true }
);

export default mongoose.model("Anime", AnimeSchema);
