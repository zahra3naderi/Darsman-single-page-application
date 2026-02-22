import React from 'react'
import { Link} from 'react-router-dom'
import styles from './Header.module.css'
function Header() {
  return (
    <div className={styles.Header}>
        <Link to="/" className={styles.link}>Home</Link>
        <Link to="/Movies"className={styles.link}>Movies</Link>
        <Link to="/AboutUs" className={styles.link}>About us</Link>  
    </div>
  )
}

export default Header
