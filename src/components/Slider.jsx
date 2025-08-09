import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import a1 from "../assets/fotter/25.jpg"
import a2 from "../assets/fotter/28.jpg"
import a3 from "../assets/fotter/32.jpg"


function Slider() {
  return (
    <div>
        <Swiper
        spaceBetween={30}
        centeredSlides={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        
      >
       
        <SwiperSlide><img src={a1} alt="" data-aos="fade-in" /> </SwiperSlide>
        <SwiperSlide><img src={a2} alt="" data-aos="fade-in" /> </SwiperSlide>
        <SwiperSlide><img src={a3} alt="" data-aos="fade-in" /> </SwiperSlide>
        
        
        
        <div className="autoplay-progress" slot="container-end">
          <svg viewBox="0 0 48 48" ref={progressCircle}>
            <circle cx="24" cy="24" r="20"></circle>
          </svg>
          <span ref={progressContent}></span>
        </div>
      </Swiper>
    </div>
  )
}

export default Slider