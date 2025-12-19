import axios from "axios";

export const fetchAnimeFromJikan = async (id) => {
    const response = await axios.get(
        `https://api.jikan.moe/v4/anime/${id}`
    );
    return response.data.data;
};
