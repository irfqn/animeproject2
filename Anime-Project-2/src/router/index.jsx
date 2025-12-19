import { createBrowserRouter } from "react-router-dom"
import AnimeList from "@/pages/AnimeList"
import AddAnime from "@/pages/AddAnime"
import AnimeDetail from "@/pages/AnimeDetail"

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AnimeList />,
  },
  {
    path: "/add",
    element: <AddAnime />,
  },
  {
    path: "/anime/:id",
    element: <AnimeDetail />,
  },
])
