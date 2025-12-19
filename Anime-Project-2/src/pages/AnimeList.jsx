import { useEffect, useMemo, useState } from "react"
import { getAllAnime, deleteAnime } from "@/api/anime.api"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Trash2, Pencil, Star } from "lucide-react"
import { useNavigate } from "react-router-dom"

/* 📊 CHARTS */
import AnimeStatusPieChart from "@/components/charts/AnimeStatusPieChart"
import TopGenreColumnChart from "@/components/charts/TopGenreColumnChart"

export default function AnimeList() {
  const [animeList, setAnimeList] = useState([])
  const [loading, setLoading] = useState(false)

  /* 🎯 FILTER STATE */
  const [statusFilter, setStatusFilter] = useState("all")
  const [genreFilter, setGenreFilter] = useState("all")

  /* 🗑️ DELETE TARGET */
  const [deleteTarget, setDeleteTarget] = useState(null)

  const navigate = useNavigate()

  /* 📥 FETCH DATA */
  const fetchAnime = async () => {
    try {
      setLoading(true)
      const res = await getAllAnime()
      setAnimeList(res.data)
    } catch (error) {
      console.error("Failed to fetch anime:", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchAnime()
  }, [])

  /* ❌ DELETE HANDLER */
  const handleDelete = async () => {
    if (!deleteTarget) return
    try {
      await deleteAnime(deleteTarget)
      fetchAnime()
    } catch (err) {
      console.error("Delete failed", err)
    } finally {
      setDeleteTarget(null)
    }
  }

  /* 🎨 STATUS BADGE STYLE */
  const statusClass = (status) => {
    switch (status) {
      case "Watching":
        return "bg-blue-100 text-blue-700 border-blue-300"
      case "Plan to Watch":
        return "bg-gray-100 text-gray-700 border-gray-300"
      case "Completed":
        return "bg-green-100 text-green-700 border-green-300"
      case "Dropped":
        return "bg-red-100 text-red-700 border-red-300"
      default:
        return "bg-gray-100 text-gray-700 border-gray-300"
    }
  }

  /* 🎯 GENRE LIST */
  const allGenres = useMemo(() => {
    return Array.from(
      new Set(animeList.flatMap((a) => a.genres || []))
    )
  }, [animeList])

  /* 🔍 FILTERED DATA */
  const filteredAnimeList = useMemo(() => {
    return animeList.filter((anime) => {
      const statusMatch =
        statusFilter === "all" ||
        anime.collectionStatus === statusFilter

      const genreMatch =
        genreFilter === "all" ||
        anime.genres?.includes(genreFilter)

      return statusMatch && genreMatch
    })
  }, [animeList, statusFilter, genreFilter])

  return (
    <TooltipProvider>
      <div className="px-8 py-8 space-y-6">
        {/* HEADER */}
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">Anime Management</h1>
          <Button onClick={() => navigate("/add")}>
            Add Anime
          </Button>
        </div>

        {/* 🎛️ FILTER BAR */}
        <div className="flex flex-wrap gap-4">
          <div className="w-[220px]">
            <Select
              value={statusFilter}
              onValueChange={setStatusFilter}
            >
              <SelectTrigger>
                <SelectValue placeholder="Filter by Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="Watching">Watching</SelectItem>
                <SelectItem value="Plan to Watch">
                  Plan to Watch
                </SelectItem>
                <SelectItem value="Completed">Completed</SelectItem>
                <SelectItem value="Dropped">Dropped</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="w-[220px]">
            <Select
              value={genreFilter}
              onValueChange={setGenreFilter}
            >
              <SelectTrigger>
                <SelectValue placeholder="Filter by Genre" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Genres</SelectItem>
                {allGenres.map((genre) => (
                  <SelectItem key={genre} value={genre}>
                    {genre}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* 📊 DASHBOARD */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <AnimeStatusPieChart animeList={animeList} />
          <TopGenreColumnChart animeList={animeList} />
        </div>

        {/* 📋 TABLE */}
        <div className="border rounded-lg overflow-hidden">
          <Table>
            <TableHeader className="bg-muted">
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Genres</TableHead>
                <TableHead>Year</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Favorite</TableHead>
                <TableHead>Updated At</TableHead>
                <TableHead className="text-right">
                  Action
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {filteredAnimeList.map((anime, index) => (
                <TableRow
                  key={anime._id}
                  className={
                    index % 2 === 0
                      ? "bg-white"
                      : "bg-muted/50"
                  }
                >
                  <TableCell className="font-medium">
                    {anime.titles?.english ||
                      anime.titles?.default}
                  </TableCell>

                  <TableCell className="text-sm">
                    {anime.genres?.join(", ") || "-"}
                  </TableCell>

                  <TableCell>{anime.year || "-"}</TableCell>

                  <TableCell>
                    <Badge
                      variant="outline"
                      className={statusClass(
                        anime.collectionStatus
                      )}
                    >
                      {anime.collectionStatus}
                    </Badge>
                  </TableCell>

                  <TableCell>
                    {anime.isFavorite && (
                      <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                    )}
                  </TableCell>

                  <TableCell>
                    {new Date(
                      anime.updatedAt
                    ).toLocaleDateString()}
                  </TableCell>

                  {/* ACTION */}
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      {/* DETAIL */}
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button
                            size="icon"
                            className="bg-blue-600 text-white hover:bg-blue-700"
                            onClick={() =>
                              navigate(`/anime/${anime._id}`)
                            }
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent className="bg-blue-600 text-white border-blue-600">
                          Detail / Edit
                        </TooltipContent>
                      </Tooltip>

                      {/* DELETE */}
                      <AlertDialog>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <AlertDialogTrigger asChild>
                              <Button
                                size="icon"
                                className="bg-red-600 text-white hover:bg-red-700"
                                onClick={() =>
                                  setDeleteTarget(anime._id)
                                }
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </AlertDialogTrigger>
                          </TooltipTrigger>
                          <TooltipContent className="bg-red-600 text-white border-red-600">
                            Delete Anime
                          </TooltipContent>
                        </Tooltip>

                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>
                              Are you absolutely sure?
                            </AlertDialogTitle>
                            <AlertDialogDescription>
                              This action cannot be undone. This
                              anime will be permanently removed.
                            </AlertDialogDescription>
                          </AlertDialogHeader>

                          <AlertDialogFooter>
                            <AlertDialogCancel>
                              Cancel
                            </AlertDialogCancel>
                            <AlertDialogAction
                              className="bg-red-600 hover:bg-red-700"
                              onClick={handleDelete}
                            >
                              Delete
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {loading && (
          <p className="text-sm text-muted-foreground">
            Loading...
          </p>
        )}
      </div>
    </TooltipProvider>
  )
}
