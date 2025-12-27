import React from 'react';
import Star from './Images/star.svg';
import User from './Images/user.svg';
import Cart from './Images/cart.svg';


const Ratings = () => {
    const ratings = [
        {id:1, img:Star, title:"4.9 Rating", body:"Rated by 3,500+ clients on Google and Clutch platforms"},
        {id:2, img:User, title:"3,500+ Clients", body:"Trusted by global brands for design and digital solutions"},
        {id:3, img:Cart, title:"$45M+ Revenue", body:"Generated through websites, apps, and marketing globally"},
        {id:4, img:Star, title:"500+ Projects", body:"Delivered websites, branding, and full digital experiences worldwide"}
    ]
  return (
    <div className='ratings-container'>
        {ratings.map(rating => (
            <div key={rating.id} className='ratings-card'>
                <img src={rating.img} alt='Logo' width={20} height={20}/>
                <h3>{rating.title}</h3>
                <p>{rating.body}</p>
            </div>
        ))}
    </div>
  )
}

export default Ratings;