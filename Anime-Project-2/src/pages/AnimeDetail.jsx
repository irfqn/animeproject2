import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import axios from "axios"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

const API_URL = "http://localhost:5000/api/anime"

export default function AnimeDetail() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [anime, setAnime] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchAnime()
  }, [id])

  const fetchAnime = async () => {
    try {
      const res = await axios.get(`${API_URL}/${id}`)
      setAnime(res.data)
    } catch (err) {
      alert("Failed to load anime")
    }
  }

  const handleUpdate = async () => {
    setLoading(true)
    try {
      await axios.put(`${API_URL}/${id}`, anime)
      alert("Anime updated")
      navigate("/")
    } catch (err) {
      alert("Update failed")
    } finally {
      setLoading(false)
    }
  }

  if (!anime) return <p className="p-6">Loading...</p>

  return (
    <div className="px-8 py-6 space-y-6 max-w-5xl mx-auto">
      {/* 🔙 BACK */}
      <Button variant="outline" onClick={() => navigate("/")}>
        ← Back to List
      </Button>

      {/* ================= HEADER INFO ================= */}
      <Card>
        <CardContent className="p-6 space-y-6">
          <div className="flex gap-6">
            {/* POSTER */}
            <img
              src={anime.imageUrl}
              alt={anime.titles?.english}
              className="w-48 h-72 object-cover rounded-lg border"
            />

            {/* INFO */}
            <div className="flex-1 space-y-3">
              <h1 className="text-2xl font-bold">
                {anime.titles?.english || anime.titles?.default}
              </h1>

              <p className="text-sm text-muted-foreground">
                {anime.year || "-"} • {anime.type || "-"} •{" "}
                {anime.episodes ? `${anime.episodes} eps` : "-"}
              </p>

              {/* SCORE */}
              {anime.score && (
                <p className="text-yellow-600 font-medium">
                  ⭐ {anime.score}
                </p>
              )}

              {/* GENRES */}
              <div className="flex gap-2 flex-wrap">
                {anime.genres?.length ? (
                  anime.genres.map((g) => (
                    <Badge key={g} variant="secondary">
                      {g}
                    </Badge>
                  ))
                ) : (
                  <span className="text-sm text-muted-foreground">-</span>
                )}
              </div>
            </div>
          </div>

          {/* SYNOPSIS */}
          <div>
            <h2 className="font-semibold mb-1">Synopsis</h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {anime.synopsis || "-"}
            </p>
          </div>

          {/* TRAILER */}
          {anime.trailer?.youtubeId && (
            <div className="pt-4">
              <h2 className="font-semibold mb-2">Trailer</h2>
              <iframe
                className="w-full h-64 rounded-lg border"
                src={`https://www.youtube.com/embed/${anime.trailer.youtubeId}`}
                allowFullScreen
              />
            </div>
          )}
        </CardContent>
      </Card>

      {/* ================= PERSONAL SETTINGS ================= */}
      <Card>
        <CardContent className="p-6 space-y-6">
          <h2 className="font-semibold text-lg">Personal Settings</h2>

          {/* FORM GRID */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* STATUS */}
            <div className="space-y-2">
              <Label>Status</Label>
              <Select
                value={anime.collectionStatus}
                onValueChange={(v) =>
                  setAnime({ ...anime, collectionStatus: v })
                }
              >
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Watching">Watching</SelectItem>
                  <SelectItem value="Completed">Completed</SelectItem>
                  <SelectItem value="Plan to Watch">
                    Plan to Watch
                  </SelectItem>
                  <SelectItem value="Dropped">Dropped</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* FAVORITE */}
            <div className="space-y-2">
              <Label>Favorite</Label>
              <Select
                value={anime.isFavorite ? "yes" : "no"}
                onValueChange={(v) =>
                  setAnime({ ...anime, isFavorite: v === "yes" })
                }
              >
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="yes">Yes</SelectItem>
                  <SelectItem value="no">No</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* NOTES */}
          <div className="space-y-2 max-w-2xl">
            <Label>Notes</Label>
            <Textarea
              className="min-h-[120px]"
              placeholder="Tulis catatan pribadi..."
              value={anime.notes || ""}
              onChange={(e) =>
                setAnime({ ...anime, notes: e.target.value })
              }
            />
          </div>

          {/* ACTION */}
          <div className="flex justify-end gap-2 pt-4">
            <Button variant="outline" onClick={() => navigate("/")}>
              Cancel
            </Button>
            <Button onClick={handleUpdate} disabled={loading}>
              {loading ? "Updating..." : "Update"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
