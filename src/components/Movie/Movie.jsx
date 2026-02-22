import React from 'react'
import styles from './Movie.module.css'
function Movie({title,poster,director,year,genre}) {
  return (
    <div className={styles.Movie}>
        <img src={poster} alt="" className={styles.poster} />
        <h4>{title}</h4>
        <div><span>{director}</span> <span>{year}</span></div>
        <p>{genre}</p>  
    </div>
  )
}

export default Movie
