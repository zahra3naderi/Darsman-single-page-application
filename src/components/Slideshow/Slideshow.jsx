import  { useState } from 'react'
import styles from './Slideshow.module.css'
import image1 from '../../assets/images/1.jpg'
import image2 from '../../assets/images/2.jpg'
import image3 from '../../assets/images/3.jpg'
import image4 from '../../assets/images/4.jpg'
import image5 from '../../assets/images/5.jpg'
function Slideshow() {
    // console.log(typeof(image1));
    const images=[image1,image2,image3,image4,image5];
    const [activeIndex,setActiveIndex]=useState(0);
    
    

    const nextImageHandler=()=>{
        //    setActiveIndex(prevIndex=>(prevIndex+1<images.length)?prevIndex+1 : 0) ;
           setActiveIndex(prevIndex=>((prevIndex+1) % images.length) );                  
    }

    const prevImageHandler=()=>{
          
            // setActiveIndex(prevIndex=>prevIndex>0 ? prevIndex-1 : images.length-1)  ;
            setActiveIndex(prevIndex=>(prevIndex-1+images.length) % images.length)  ;
            
    
    }
    return (

        <div className={styles.SlideShow}>
            <button onClick={prevImageHandler}>❮</button>
            <div className={styles.slides}>
                <img src={images[activeIndex]} alt="nature" className={styles.image} />
            </div>
            <button onClick={nextImageHandler}>❯</button>

        </div>
    )
}

export default Slideshow
