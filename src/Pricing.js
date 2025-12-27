import React,{useState} from 'react';
import Actor from './Images/actor.webp';
import {FaCheck} from 'react-icons/fa6';
import { Element } from 'react-scroll';

const Pricing = () => {
    const [cost, setCost] = useState("month");
    const pricing = [
        {id:1, type:"Basic", month:9, year: 95, body:"Ideal For Freelancers And Startups.",
            content:{
                point1:"Consultation with strategy session",
                point2:"Basic design and development",
                point3:"One revision per project",
                point4:"Responsive on all devices",
                point5:"Email support included only"
            }
        },
        {id:2, type:"Pro", month:19, year:185, body:"Perfect for small growing teams.",
            content:{
                point1:"Advanced project planning support",
                point2:"Premium design and development",
                point3:"Three revisions per project",
                point4:"Fully responsive and optimized",
                point5:"Priority email and chat support"
            }
        }
    ]
  return (
    <Element name="pricing">
    <div className='pricing-container'>
        <h2>Choose the Plan That Fits You Best</h2>
        <p>Explore pricing that aligns with your goals and delivers measurable results.</p>
        <div className='price-button'>
            <button
                className={cost === "month" ? "active" : ""}
                onClick={() => setCost("month")}
            >
                Monthly
            </button>
            <button
                className={cost === "year" ? "active" : ""}
                onClick={() => setCost("year")}
            >
                Yearly
            </button>
        </div>
        <div className='pricing'>
            <div className='pricing-image'>
                <h3>Choosing Yearly Plan Gives You <b>Big 35% Discount</b></h3>
                <img src={Actor} alt='Actor-Image'/>
            </div>
            <div className='price-plan'>
                {pricing.map(price => (
                    <div key={price.id} className='price-detail'>
                        <h3>{price.type}</h3>
                        <p className="price"><span>$
                            {cost === "month"
                                ? price.month
                                : price.year}
                            </span>/{cost}
                        </p>
                        <p>{price.body}</p>
                        <hr className='line'/>
                        <ul>
                            <li><FaCheck className='li-icon'/>{price.content.point1}</li>
                            <li><FaCheck className='li-icon'/>{price.content.point2}</li>
                            <li><FaCheck className='li-icon'/>{price.content.point3}</li>
                            <li><FaCheck className='li-icon'/>{price.content.point4}</li>
                            <li><FaCheck className='li-icon'/>{price.content.point5}</li>
                        </ul>
                        <button className='price-buybtn'>Buy Now</button>
                    </div>
                ))}
            </div>
        </div>
    </div>
    </Element>
  )
}

export default Pricing