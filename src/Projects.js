import React from 'react';
import Blogforge from './Images/blogforge.webp';
import Gleamer from './Images/gleamer.webp';
import Learnaxis from './Images/learnaxis.webp';
import Studiova from './Images/studiova.webp';
import Homely from './Images/homely.webp';
import Awake from './Images/awake.webp';
import Endeavor from './Images/endeavor.webp';
import NextjsLogo from './Images/nextjslogo.svg';
import Slider from 'react-slick';
import { Element } from 'react-scroll';

const Projects = () => {
  const images = [
    {id:1, name:"Blog Forge", img: Blogforge},
    {id:2, name:"Gleamer", img: Gleamer},
    {id:3, name:"Learnaxis", img: Learnaxis}, 
    {id:4, name:"Studiova", img: Studiova}, 
    {id:5, name:"Homely", img: Homely}, 
    {id:6, name:"Awake", img: Awake}, 
    {id:7, name:"Endeavor", img:Endeavor}
  ]
  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    arrows: false,
    responsive: [
      {
        breakpoint:1024,
        settings:{ 
          slidesToShow:2
        },
      },
      {
        breakpoint:764,
        settings:{
          slidesToShow:1
        },
      },
    ],
    
  }
  return (
    <Element name="projects">
    <div id='projects-container'>
        <div className='project-content'>
            <h2>Popular Projects</h2>
            <p>Presenting Next-Generation Designs and Solutions. Create, Innovate, and Elevate.</p>
        </div>
        <div className='project-slides'>
            <Slider {...settings}>
              {images.map((image) => (
                <div key={image.id} className='slide'>
                  <img src={image.img} alt='Slide' />
                  <div className='slide-name'>
                    <img src={NextjsLogo} alt='Logo'/>
                    <p>{image.name}</p>
                  </div>
                </div>
              ))}
            </Slider>
        </div>
    </div>
    </Element>
  )
}

export default Projects;