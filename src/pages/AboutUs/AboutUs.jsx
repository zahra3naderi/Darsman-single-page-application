import React from 'react'
import styles from './AboutUs.module.css'
import myImage from '../../assets/images/myImage.jpg'
function AboutUs() {
  return (
    <div className={styles.AboutUs}>

      <div className={styles["text-container"]} >
        <img className={styles.image} src={myImage} alt="" />
        <h1 >درباره ما</h1>
        <p className={styles.text}>
         زهرا نادری ، برنامه نویس ،علاقمند به حوزه ی فناوریهای دیجیتال ، فارغ التحصیل رشته علوم کامپیوتر در مقطع کارشناسی و مشغول به فراگیری دوره FrontEnd و React Js هستم .
          همچنین به زبان برنامه نویسی C++ و Java SE آشنایی کامل دارم.
       
        </p>
      </div>
    </div>
  )
}

export default AboutUs
