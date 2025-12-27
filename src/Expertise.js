import React from 'react';
import Webdesign from './Images/webdesign.svg';
import Logodesign from './Images/logodesign.svg';
import Mobileapp from './Images/mobileapp.svg';
import Contentwrite from './Images/contentwrite.svg';
import SEOoptimize from './Images/seooptimize.svg';
import Digitalmarketing from './Images/digitalmarketing.svg';
import { Element } from 'react-scroll';

const Expertise = () => {
    const expertises = [
        {id:1, title:"Web Design", img:Webdesign, body:"Modern, responsive websites built to engage users and convert leads."},
        {id:2, title:"Logo Design", img:Logodesign, body:"Distinct, memorable logos crafted to define and elevate your brand."},
        {id:3, title:"Mobile App Development", img:Mobileapp, body:"Custom iOS and Android apps with seamless flow and functionality."},
        {id:4, title:"Content Writing", img:Contentwrite, body:"SEO-driven content designed to educate, engage, and boost visibility."},
        {id:5, title:"SEO Optimization", img:SEOoptimize, body:"Proven SEO strategies that increase rankings, traffic, and brand reach."},
        {id:6, title:"Digital Marketing", img:Digitalmarketing, body:"Targeted digital campaigns to build awareness and grow your audience."}
    ]
  return (
    <Element name="expertise">
    <div className='expertise-container'>
        <div className='expertise-heading'>
            <h2>Our Expertise</h2>
            <p>Our team crafts creative strategies that elevate your brand, engage your audience, and drive results.</p>
        </div>
        <div className='expertise'>
            {expertises.map(expertise => (
                <div key={expertise.id} className='expertise-card'>
                    <img src={expertise.img} alt={expertise.title}/>
                    <h3>{expertise.title}</h3>
                    <p>{expertise.body}</p>
                </div>
            ))}
        </div>
    </div>
    </Element>
  )
}

export default Expertise