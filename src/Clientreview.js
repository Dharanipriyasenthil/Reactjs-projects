import React from 'react';
import 'swiper/css';
import {Swiper, SwiperSlide} from 'swiper/react';
import {Autoplay, Pagination} from "swiper/modules";
import Daniel from './Images/daniel.webp';
import Sophia from './Images/sophia.webp';
import Marcus from './Images/marcus.webp';
import Greentick from './Images/greentick.svg';
import StarRating from './StarRating';

const Clientreview = () => {
    const clientreview = [
        {id:1, name:"Daniel Reid", img:Daniel, greenimg:Greentick, body:"Pixelize Nailed Our Website Redesign. Clean Layout, Fast Loading, And Mobile-friendly. Highly Recommended!", ratings:4},
        {id:2, name:"Sophia Turner", img:Sophia, greenimg:Greentick, body:"The UI/UX Improvements Boosted Our User Engagement And Conversions. Truly a Professional Team!", ratings:4.5},
        {id:3, name:"Marcus Lee", img:Marcus, greenimg:Greentick, body:"They Understood Our Brand Vision Perfectly And Delivered A Logo That Stands Out In Our Industry.", ratings:4.5}
    ];
    const slides = [...clientreview, ...clientreview];
    
  return (
    <div className='clientreview-container'>
        <h2>Client reviews</h2>
        <div className='clientreview'>
          <Swiper
            modules={[Autoplay, Pagination]}
            autoplay={{
              delay: 2000,
              disableOnInteraction: false
            }}
            pagination={{clickable:true}}
            loop={true}
            speed={600}
            grabCursor={true}
            spaceBetween={20}
            slidesPerView={3}
            breakpoints={{
              0:{slidesPerView:1},
              764:{slidesPerView:2},
              1024:{slidesPerView:3}
            }}
          >
          {slides.map((review, index) => (
            <SwiperSlide key={index}>
            <div className='client-card'>
              <div className='review-name'>
                <div className='review-images'>
                  <img className="name-image" src={review.img} alt={review.name} />
                  <img className="greentickimg" src={review.greenimg} alt='Greentick'/>
                </div>
                <div className='reviw-info'>
                  <h3 className='info-name'>{review.name}</h3>
                  <StarRating rating={review.ratings}/>
                </div>
              </div>
              <p>{review.body}</p>
            </div>
            </SwiperSlide>
          ))}
          </Swiper>
        </div>
    </div>
  )
}

export default Clientreview;