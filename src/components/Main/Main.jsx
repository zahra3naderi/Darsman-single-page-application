import styles from './Main.module.css'
import Movie from '../../components/Movie/Movie'

function Main({ shownMovies }) {

  return (
    <div className={styles.Main}>
      {shownMovies.map(movie =>
        <Movie key={movie.Id} poster={movie.Poster}  title={movie.Title} director={movie.director}
        year={movie.Year} genre={movie.Genre} />)}
    </div>
  )
}

export default Main
