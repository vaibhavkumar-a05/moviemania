import "./css/style.css"
import SearchIcon from "./search.svg"
import MovieCard from "./MovieCard"
import { useState,useEffect } from "react"
const url = "https://www.omdbapi.com/?apikey=84608b62"
export default function App(){
    const[movies,setMovies]=useState([])
    const[searchTerm,setSearchTerm]=useState("")

    const searchMovie=async (title)=>{
        const response = await fetch (`${url}&s=${title}`);
        const data = await response.json();
        setMovies(data.Search)
    }
    useEffect(()=>{
        searchMovie("Batman")
    },[])
    return(
        <>
        <div className="app">
            <h1>MovieMania</h1>
            <div className="search">
                <input type="text" placeholder="Search for Movies" value={searchTerm} onChange={(evt)=>setSearchTerm(evt.target.value)}/>
                <img src={SearchIcon} alt="search" onClick={()=>searchMovie(searchTerm)} />
            </div>

            {
                movies?.length>0?(
                    <div className="container">
                        {movies.map((movie)=>(
                            <MovieCard movie={movie}/>
                        ))}
                    </div>
                ):(
                    <div className="empty">
                        <h2>No Movies Found</h2>
                    </div>
                )
            }

            
        </div>
        </>
    )
}