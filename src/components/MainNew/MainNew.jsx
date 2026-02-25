import styles from './MainNew.module.css'
import Movie from '../Movie/Movie'

function MainNew({ activeMovies }) {

  return (
    <div className={styles.MainNew}>
      {activeMovies.map(movie =>
        <Movie key={movie.Id} poster={movie.Poster}  title={movie.Title} director={movie.director}
        year={movie.Year} genre={movie.Genre} />)}
    </div>
  )
}

export default MainNew
