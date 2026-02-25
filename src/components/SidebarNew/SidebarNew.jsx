import { useState ,useEffect } from 'react';
import styles from './SidebarNew.module.css'
/////////////////////فیلتر OR  توجه مهم //////////////////////////
function SidebarNew({  allMovies , inputTitle , setInputTitle ,activeMovies,setActiveMovies}) {
  
  const [allgenres,setAllGenres]=useState([]);
  const [activeGenres,setActiveGenres]=useState([]); 
  
   useEffect(()=>{
        let genres=[];
        allMovies.forEach(movie=>{
            let MovieGenres=movie.Genre.split(', ');
           MovieGenres.forEach(genre=>(!genres.includes(genre)) && genres.push(genre));
        });
        setAllGenres(genres);
    },[allMovies]);

    useEffect(()=>{
     
      const filteredMovies=allMovies.filter(movie=>{
        const movieGenres=movie.Genre.split(', ');
        return movieGenres.some(g=>activeGenres.includes(g));
      });
      setActiveMovies(filteredMovies);
    },[activeGenres,allMovies]);

  
    const searchedTitleHandler=(event)=>{
      setInputTitle(event.target.value);
    }

    const genreFilterHandler=(genre)=>{
      !activeGenres.includes(genre)?setActiveGenres(prev=>[...prev,genre]):setActiveGenres(prev=>prev.filter(g=>g!==genre));

    }

  

  return (

    <div className={styles.SidebarNew} >
      <input className={styles["search-box"]}type='text' placeholder='Search by movie title' value={inputTitle} onChange={searchedTitleHandler}></input>
      {allgenres.map(genre=><button key={genre}className={styles.genreBtn} onClick={()=>genreFilterHandler(genre)}>{genre}</button>)}
    </div>
  )
}

export default SidebarNew
