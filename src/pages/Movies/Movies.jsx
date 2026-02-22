
import { useState, useEffect } from 'react'
import styles from './Movies.module.css'
import Sidebar from '../../components/Sidebar/Sidebar'
import Main from '../../components/Main/Main'


function Movies() {
  const [movies, setMovies] = useState([]);
  const [shownMovies, setShownMovies] = useState([]);

  useEffect(() => {

    fetch("/movies.json")
      .then(response => response.json())
      .then(data => setMovies(data))
      .catch(error => console.error("Fetch Error"))

  }, [])

  useEffect(() => {

    setShownMovies(movies);

  }, [movies])


  return (
    <div className={styles.Movies}>

      <Main shownMovies={shownMovies} />
      <Sidebar movies={movies} shownMovies={shownMovies} setShownMovies={setShownMovies} />

    </div>
  )
}

export default Movies
