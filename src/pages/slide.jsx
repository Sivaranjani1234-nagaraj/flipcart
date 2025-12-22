import React from 'react'
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import '../styles/Home.css'
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/effect-fade";
import hero1 from '../images/hero2.jpg'
import hero2 from '../images/hero3.jpg'
import hero4 from '../images/hero4.jpg'
function slide() {
  return (
   <div className='hero'>
              <Swiper   modules={[Autoplay, Pagination, Navigation]} 
              
                        slidesPerView={1}
                        spaceBetween={0}
                         loop={true}
                       autoplay={{ delay: 3000, disableOnInteraction: false }}
                         pagination={{ clickable: true }}
                      navigation={true}
                       effect="fade"
              >
               <SwiperSlide><img src={hero1} alt="hero1" /></SwiperSlide>
               <SwiperSlide><img src={hero2} alt="hero2" /></SwiperSlide>
               <SwiperSlide><img src={hero4} alt="hero3" /></SwiperSlide>
              </Swiper>
           </div>
  )
}

export default slide