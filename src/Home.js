import React from 'react';
import './App.css'
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import Slider from 'react-slick';
import BlogforgeCover from './Images/blogforgeCover.webp';
import GleamerCover from './Images/gleamerCover.webp';
import LearnaxisCover from './Images/learnaxisCover.webp';
import StudiovaCover from './Images/studiovaCover.webp';
import {Element} from 'react-scroll';

const Home = () => {
  const images = [
    BlogforgeCover, GleamerCover, LearnaxisCover, StudiovaCover
  ];
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true
  };
  return (
    <Element name="home"> 
    <div className='home-container'>
        <div className='home-content'>
            <h1>Design Portfolio A Journey in Art & Innovation</h1>
            <div className='home-button'>
              <button className='explore-button'>Explore</button>
              <button className='create-button'>Create</button>
            </div>
        </div>
        <div className='homeslides'>
          <Slider {...settings}>
            {images.map((image, index) => (
              <div key={index} className='slide'>
                <img src={image} alt='Slide'/>
              </div>
            ))}
          </Slider>
        </div>
    </div>
    </Element>
  )
}

export default Home