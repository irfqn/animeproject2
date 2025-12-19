import axios from "axios"

const API_URL = "http://localhost:5000/api/anime"

export const getAllAnime = () => axios.get(API_URL)

export const getAnimeById = (id) =>
    axios.get(`${API_URL}/${id}`)

export const createAnime = (data) =>
    axios.post(API_URL, data)

export const updateAnime = (id, data) =>
    axios.put(`${API_URL}/${id}`, data)

export const deleteAnime = (id) =>
    axios.delete(`${API_URL}/${id}`)

export const syncAnime = (malId) =>
    axios.post(`${API_URL}/sync/${malId}`)

