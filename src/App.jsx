import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import Loader from "./components/Loader";
import WallpaperCard from "./components/WallpaperCard";


const App = () => {
   const [search, setSearch] = useState("nature");
  const [wallpapers, setWallpapers] = useState([]);
  const [loading, setLoading] = useState(false);

  const API_KEY = " zHWbtOWBnTKL1CCIrbj8fKsadOmX2mAW0OREApOmdZr2IyxLPvMYYQRJ ";
  const getWallpapers = async () => {
    try{
      setLoading(true);
      const response = await fetch(
         `https://api.pexels.com/v1/search?query=${search}&per_page=20`,
      {
        headers:{
          Authorization: API_KEY,
        },
  }
)
const data = await response.json()
setWallpapers(data.photos)
setLoading(false)
    
    }catch(error){
      console.log(error)
      setLoading(false)
    }
  }
  useEffect(()=>{
    getWallpapers();
  },[]);
  return (
    <div>
      
      <Navbar/>

      <SearchBar
      search= {search}
      setSearch={setSearch}
      getWallpapers={getWallpapers}
      />
      {
        loading ?(
          <Loader/>
        ):(
          <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-5'>
            {
              wallpapers.map((image)=>(
                <WallpaperCard
                key={image.id}
                image={image}
                />
              ))
            }
          </div>
        )
        
      }
       
    </div>
  )
}

export default App
