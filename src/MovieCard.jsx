import React from 'react'

const MovieCard = ({movie:{imdbID,Year,Poster,Type,Title}}) => {
  return (
    <>
    <div className="movie">
                <div>
                    <p>{Year}</p>
                </div>
                <div>
                    <img src={Poster !=="N/A" ? Poster:"https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/Blank_square.svg/400px-Blank_square.svg.png"} alt={Title} />
                </div>
                <div>
                    <span>{Type}</span>
                    <h3>{Title}</h3>
                </div>
            </div>
            </>
  )
}

export default MovieCard