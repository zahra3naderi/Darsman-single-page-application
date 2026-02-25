import React, { useEffect, useState } from 'react'
import SidebarNew from '../../components/SidebarNew/SidebarNew'
import MainNew from '../../components/MainNew/MainNew';
import styles from './MoviesNew.module.css'
function MoviesNew() {
    const [allMovies,setAllMovies]=useState([]);
    const [activeMovies,setActiveMovies]=useState([]);
    const[inputTitle,setInputTitle]=useState("");

    useEffect(() => {
        fetch("/movies.json")
        .then(response=>response.json())
        .then(data=>{setAllMovies(data);setActiveMovies(data)})
        .catch(error=>console.error(error));

     }
        , []);

    useEffect(()=>{
      const filteredMovies=allMovies.filter(movie=>movie.Title.toLowerCase().includes(inputTitle.toLowerCase()));
      setActiveMovies(filteredMovies);
    },[inputTitle , allMovies])

   

    // console.log(allgenres) ;   

    return (
        <div className={styles.MoviesNew}>
            
            <MainNew activeMovies={activeMovies}/>
            <SidebarNew allMovies={allMovies} inputTitle={inputTitle} setInputTitle={setInputTitle} activeMovies={activeMovies} setActiveMovies={setActiveMovies}/>
        </div>
    )
}

export default MoviesNew
