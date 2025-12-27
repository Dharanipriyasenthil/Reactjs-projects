import React from 'react';
import Digitalmarket from './Images/digitalmarket.webp';
import Contentwriting from './Images/contentwrite.webp';
import Mobileappdev from './Images/mobileapp.webp';
import Logodesign from './Images/logods.webp';
import Webdev from './Images/webdev.webp';
import Greentick from './Images/greentick.svg';
import { Element } from 'react-scroll';

const Categories = () => {
  return (
    <Element name='categories'>
    <div className='categories-container'>
        <h2>Discover What We Can Do</h2>
        <p>Dive into our categories to find tailored services that drive results.</p>
        <div className='category-image'>
            <div className='single-image'>
              <img src={Webdev} alt="Web Design" />
              <div className='image-name'>
                <img src={Greentick} alt="Greentick" />
                <h3>Web Design</h3>
              </div>
            </div>
            <div className='image-card'>
              <img src={Logodesign} alt="Logo Design" />
              <div className='image-name'>
                <img src={Greentick} alt="Greentick" />
                <h3>Logo Design</h3>
              </div>
            </div>
            <div className='image-card'>
              <img src={Mobileappdev} alt="Mobile app development" />
              <div className='image-name'>
                <img src={Greentick} alt="Greentick" />
                <h3>Mobile App Development</h3>
              </div>
            </div>
            <div className='image-card'>
              <img src={Contentwriting} alt="Content Writing" />
              <div className='image-name'>
                <img src={Greentick} alt="Greentick" />
                <h3>Content Writing</h3>
              </div>
            </div>
            <div className='image-card'>
              <img src={Digitalmarket} alt="Digitalmarketting" />
              <div className='image-name'>
                <img src={Greentick} alt="Greentick" />
                <h3>Digital Marketting</h3>
              </div>
            </div>
        </div>
    </div>
    </Element>
  )
}

export default Categories