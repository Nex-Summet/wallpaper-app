import React from 'react'

const SearchBar = ({ search, setSearch, getWallpapers }) => {
  return (
    <div className='flex justify-center gap-3 p-5'>

      <input
        type='text'
        placeholder='Search wallpapers...'
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className='border border-gray-500 px-4 py-2 rounded-lg w-full max-w-md outline-none'
      />
           
          
      <button
        onClick={getWallpapers}
        className='bg-blue-500 text-white px-5 py-2 rounded-lg hover:bg-blue-600'
      >
        Search
      </button>

    </div>
  )
}

export default SearchBar