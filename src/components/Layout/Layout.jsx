import React from 'react'
import Header from '../Header/Header'
import { Outlet } from 'react-router-dom'
import styles from './Layout.module.css'
function Layout() {
  return (
    <div className={styles.Layout}>
        <Header/>
        <main className=""> 
            <Outlet/>
        </main>  
    </div>
  )
}

export default Layout
