
import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import Loader from "./components/Loader";
import WallpaperCard from "./components/WallpaperCard";


const App = () => {
  const [search, setSearch] = useState("nature");
  const [wallpapers, setWallpapers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [orientation, setOrientation] = useState("");

const API_KEY = import.meta.env.VITE_PEXELS_API_KEY;

  const getWallpapers = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        `https://api.pexels.com/v1/search?query=${search}&per_page=20${
          orientation ? `&orientation=${orientation}` : ""
        }`,
        {
          headers: {
            Authorization: API_KEY,
          },
        }
      );

      const data = await response.json();
      setWallpapers(data.photos || []);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getWallpapers();
  }, []);

  return (
  <div>
    <Navbar />

    <div className="max-w-7xl mx-auto">
      {/* Main Content */}
      <div className="flex-1">
        <SearchBar
          search={search}
          setSearch={setSearch}
          getWallpapers={getWallpapers}
          orientation={orientation}
          setOrientation={setOrientation}
        />

        {loading ? (
          <Loader />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-5">
            {wallpapers.map((image) => (
              <WallpaperCard
                key={image.id}
                image={image}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  </div>
  );
};

export default App;
