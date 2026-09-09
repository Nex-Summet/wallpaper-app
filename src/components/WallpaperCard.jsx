import React from 'react'

    const WallpaperCard = ({image}) =>{
  return (
    <div className= "bg-yellow-200 rounded-xl overflow-hidden shadow-lg hover:scale-105 transition duration-300">
      <img
      src={image.src.large}
      alt='wallpaper'
      className='h-72 w-full object-cover'
      />
       <div className='p-3'>
        <h2 className='text-lg font-semibold'>
            {image.photographer}
        </h2>
        <a
        href={image.src.original}
          target="_blank"
          rel="noreferrer"
          className="inline-block mt-3 bg-green-500 px-4 py-2 rounded-lg hover:bg-green-600 text-white"
        >
            Download
        </a>
       </div>
    </div>
  )
}

export default WallpaperCard

