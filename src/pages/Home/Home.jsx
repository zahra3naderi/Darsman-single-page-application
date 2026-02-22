import React from 'react'
import styles from './Home.module.css'
import Slideshow from '../../components/Slideshow/Slideshow'
function Home() {
  return (
    <div className={styles.Home}>
       {/* <h1 >Home</h1>  */}
      <Slideshow/>
    </div>
  )
}

export default Home
