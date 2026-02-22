import { useState } from 'react';
import styles from './Sidebar.module.css'

function Sidebar({  movies ,setShownMovies,}) {
  const [title,setTitle]=useState("");
  

  const uniqGenre = [];
  let tempGenre = [];

  movies.forEach(movie => {
    tempGenre = movie.Genre.split(",");
    const trimedTempGenre = tempGenre.map(Genre => Genre.trim());
    tempGenre = [...trimedTempGenre];

    // console.log(tempGenre);
    tempGenre.forEach(Genre => !(uniqGenre.includes(Genre)) && uniqGenre.push(Genre));
    // console.log(uniqGenre);
  });

const searchTitleHandler = (event) => {
  const inputValue = event.target.value;
  setTitle(inputValue);
  const newShownMovies = movies.filter(movie =>
    movie.Title.toLowerCase().includes(inputValue.toLowerCase())
  );
  setShownMovies(newShownMovies);
};

const genreHandler = (genre) => {
  
  const newShownMovies = movies.filter(movie =>
    movie.Genre.toLowerCase().includes(genre.toLowerCase())
  );
  setShownMovies(newShownMovies);
};

  return (

    <div className={styles.Sidebar} >
      <input className={styles["search-box"]}type='text' placeholder='Search by movie title' value={title} onChange={event => searchTitleHandler(event)}></input>
      {uniqGenre.map(Genre => <button key={Genre}className={styles.genreBtn} onClick={()=>genreHandler(Genre)}>{Genre}</button>)}
    </div>
  )
}

export default Sidebar
