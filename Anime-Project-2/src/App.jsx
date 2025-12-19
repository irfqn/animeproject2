import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [anime, setAnime] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://api.jikan.moe/v4/anime/1")
      .then((res) => res.json())
      .then((json) => {
        setAnime(json.data);
        setLoading(false);
      });
  }, []);

  if (loading) return <h2>Loading data...</h2>;
  if (!anime) return <h2>Data tidak tersedia</h2>;

  return (
    <div style={{ padding: "2rem", fontFamily: "Arial" }}>
      <h1>Anime Detail (Complete Table View)</h1>

      {/* IMAGE */}
      <img
        src={anime.images.jpg.image_url}
        alt={anime.title}
        width="200"
        style={{ borderRadius: "8px", marginBottom: "1rem" }}
      />

      {/* BASIC INFORMATION */}
      <h2>Basic Information</h2>
      <table border="1" cellPadding="8" style={{ borderCollapse: "collapse", width: "100%" }}>
        <tbody>
          <tr><td><b>Title</b></td><td>{anime.title}</td></tr>
          <tr><td><b>Type</b></td><td>{anime.type}</td></tr>
          <tr><td><b>Episodes</b></td><td>{anime.episodes}</td></tr>
          <tr><td><b>Status</b></td><td>{anime.status}</td></tr>
          <tr><td><b>Score</b></td><td>{anime.score}</td></tr>
          <tr><td><b>Rating</b></td><td>{anime.rating}</td></tr>
          <tr><td><b>Season</b></td><td>{anime.season}</td></tr>
          <tr><td><b>Year</b></td><td>{anime.year}</td></tr>
          <tr><td><b>Release Date</b></td><td>{anime.aired.from}</td></tr>
        </tbody>
      </table>

      {/* STATISTICS */}
      <h2 style={{ marginTop: "2rem" }}>Statistics</h2>
      <table border="1" cellPadding="8" style={{ borderCollapse: "collapse", width: "100%" }}>
        <tbody>
          <tr><td><b>Rank</b></td><td>{anime.rank}</td></tr>
          <tr><td><b>Popularity</b></td><td>{anime.popularity}</td></tr>
          <tr><td><b>Members</b></td><td>{anime.members.toLocaleString()}</td></tr>
          <tr><td><b>Favorites</b></td><td>{anime.favorites.toLocaleString()}</td></tr>
          <tr><td><b>Scored By</b></td><td>{anime.scored_by.toLocaleString()}</td></tr>
        </tbody>
      </table>

      {/* CONTENT */}
      <h2 style={{ marginTop: "2rem" }}>Content</h2>
      <table border="1" cellPadding="8" style={{ borderCollapse: "collapse", width: "100%" }}>
        <tbody>
          <tr>
            <td><b>Synopsis</b></td>
            <td style={{ lineHeight: "1.6" }}>{anime.synopsis}</td>
          </tr>
          <tr>
            <td><b>Background</b></td>
            <td style={{ lineHeight: "1.6" }}>{anime.background || "N/A"}</td>
          </tr>
          <tr>
            <td><b>Trailer</b></td>
            <td>
              {anime.trailer?.embed_url ? (
                <a href={anime.trailer.embed_url} target="_blank" rel="noreferrer">
                  Watch Trailer
                </a>
              ) : (
                "Not available"
              )}
            </td>
          </tr>
        </tbody>
      </table>

      {/* BROADCAST SCHEDULE */}
      <h2 style={{ marginTop: "2rem" }}>Broadcast Schedule</h2>
      <table border="1" cellPadding="8" style={{ borderCollapse: "collapse", width: "100%" }}>
        <tbody>
          <tr><td><b>Day</b></td><td>{anime.broadcast?.day || "N/A"}</td></tr>
          <tr><td><b>Time</b></td><td>{anime.broadcast?.time || "N/A"}</td></tr>
          <tr><td><b>Timezone</b></td><td>{anime.broadcast?.timezone || "N/A"}</td></tr>
        </tbody>
      </table>

      {/* MULTI LANGUAGE TITLES */}
      <h2 style={{ marginTop: "2rem" }}>Titles (Multi-language)</h2>
      <table border="1" cellPadding="8" style={{ borderCollapse: "collapse", width: "100%" }}>
        <tbody>
          <tr><td><b>English</b></td><td>{anime.title_english || "N/A"}</td></tr>
          <tr><td><b>Japanese</b></td><td>{anime.title_japanese || "N/A"}</td></tr>
          <tr>
            <td><b>All Titles</b></td>
            <td>
              {anime.titles.map((t, i) => (
                <div key={i}>
                  {t.type}: {t.title}
                </div>
              ))}
            </td>
          </tr>
        </tbody>
      </table>

      {/* CATEGORIES */}
      <h2 style={{ marginTop: "2rem" }}>Categories</h2>
      <table border="1" cellPadding="8" style={{ borderCollapse: "collapse", width: "100%" }}>
        <tbody>
          <tr>
            <td><b>Genres</b></td>
            <td>{anime.genres.map(g => g.name).join(", ")}</td>
          </tr>
          <tr>
            <td><b>Themes</b></td>
            <td>{anime.themes.map(t => t.name).join(", ")}</td>
          </tr>
          <tr>
            <td><b>Studios</b></td>
            <td>{anime.studios.map(s => s.name).join(", ")}</td>
          </tr>
          <tr>
            <td><b>Producers</b></td>
            <td>{anime.producers.map(p => p.name).join(", ")}</td>
          </tr>
        </tbody>
      </table>

    </div>
  );
}

export default App;
