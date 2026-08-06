import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import axios from "axios"
import {
  InfoIcon,
  CheckCircle2Icon,
  CalendarIcon,
  TvIcon,
  StarIcon,
  ArrowLeftIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert"

const JIKAN_SEARCH_URL = "https://api.jikan.moe/v4/anime"
const BACKEND_SYNC_URL = "https://animeproject2-a92r.onrender.com"

export default function AddAnime() {
  const [query, setQuery] = useState("")
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState(null)

  const navigate = useNavigate()

  /* =========================
     🔍 SEARCH (DEBOUNCE)
  ========================== */
  useEffect(() => {
    if (!query || query.length < 3) {
      setResults([])
      return
    }

    const debounce = setTimeout(async () => {
      setLoading(true)
      setMessage(null)

      try {
        const res = await axios.get(
          `${JIKAN_SEARCH_URL}?q=${query}&limit=5`
        )
        setResults(res.data.data)
      } catch (err) {
        console.error(err)
        setMessage({
          type: "error",
          text: "Gagal mencari anime. Coba lagi.",
        })
      } finally {
        setLoading(false)
      }
    }, 500)

    return () => clearTimeout(debounce)
  }, [query])

  /* =========================
     ➕ ADD ANIME
  ========================== */
  const handleAddAnime = async (malId) => {
    setLoading(true)
    setMessage(null)

    try {
      await axios.post(`${BACKEND_SYNC_URL}/${malId}`)
      setMessage({
        type: "success",
        text: "Anime berhasil ditambahkan ke koleksi.",
      })

      setTimeout(() => navigate("/"), 1000)
    } catch (err) {
      console.error(err)
      setMessage({
        type: "error",
        text: "Gagal menambahkan anime ke koleksi.",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="p-6 max-w-xl mx-auto space-y-4">
      {/* 🔔 INFO */}
      <Alert className="border-blue-300 bg-blue-50 text-blue-800">
        <InfoIcon className="h-4 w-4 text-blue-600" />
        <AlertTitle>Informasi</AlertTitle>
        <AlertDescription>
          Ketik judul anime (min. 3 huruf), lalu pilih anime yang ingin
          ditambahkan ke koleksi kamu.
        </AlertDescription>
      </Alert>

      {/* 🔔 FEEDBACK */}
      {message && (
        <Alert
          variant={message.type === "error" ? "destructive" : "default"}
        >
          {message.type === "success" && (
            <CheckCircle2Icon className="h-4 w-4" />
          )}
          <AlertTitle>
            {message.type === "error" ? "Error" : "Success"}
          </AlertTitle>
          <AlertDescription>{message.text}</AlertDescription>
        </Alert>
      )}

      <Card>
        {/* 🔙 HEADER + BACK */}
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Add Anime</CardTitle>
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate("/")}
            className="flex items-center gap-1"
          >
            <ArrowLeftIcon className="w-4 h-4" />
            Back
          </Button>
        </CardHeader>

        <CardContent className="space-y-4">
          {/* SEARCH INPUT */}
          <div className="space-y-1">
            <Label className="mb-4">Search Anime</Label>
            <Input
              placeholder="contoh: Naruto, One Piece"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          {query.length > 0 && query.length < 3 && (
            <p className="text-sm text-muted-foreground">
              Ketik minimal 3 karakter untuk mencari anime
            </p>
          )}

          {loading && (
            <p className="text-sm text-muted-foreground">
              Mencari anime...
            </p>
          )}

          {/* SEARCH RESULT */}
          {results.length > 0 && (
            <div className="space-y-2 pt-2">
              {results.map((anime) => (
                <div
                  key={anime.mal_id}
                  className="flex gap-4 items-center border rounded-lg p-3"
                >
                  {/* THUMBNAIL */}
                  <img
                    src={anime.images?.jpg?.image_url}
                    alt={anime.title}
                    className="w-16 h-24 object-cover rounded-md border"
                  />

                  {/* INFO */}
                  <div className="flex-1 space-y-1">
                    <p className="font-medium leading-tight line-clamp-2">
                      {anime.title}
                    </p>

                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <CalendarIcon className="w-4 h-4" />
                        {anime.year || "-"}
                      </span>

                      <span className="flex items-center gap-1">
                        <TvIcon className="w-4 h-4" />
                        {anime.type}
                      </span>

                      {anime.score && (
                        <span className="flex items-center gap-1 text-yellow-600">
                          <StarIcon className="w-4 h-4 fill-yellow-500" />
                          {anime.score}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* ACTION */}
                  <Button
                    size="sm"
                    onClick={() => handleAddAnime(anime.mal_id)}
                    disabled={loading}
                  >
                    Add
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
