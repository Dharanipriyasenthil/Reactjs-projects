import React from 'react'
import { Element } from 'react-scroll'

const Contact = () => {
  return (
    <Element name="contact">
    <div className='contact-container'>
        <h2>Get In Touch</h2>
        <form className='contact-form'>
            <div className='contact-item'>
                <label htmlFor="firstname">First Name</label>
                <input type="text" name="firstname" id="firstname" placeholder='John'/>
            </div>
            <div className='contact-item'>
                <label htmlFor="lastname">Last Name</label>
                <input type="text" name="lastname" id="lastname" placeholder='Doe'/>
            </div>
            <div className='contact-item'>
                <label htmlFor="email">Email Address</label>
                <input type="email" name="email" id="email" placeholder='john.doe@example.com'/>
            </div>
            <div className='contact-item'>
                <label htmlFor="phonenumber">Phone Number</label>
                <input type="tel" name="phonenumber" id="phonenumber" placeholder='+ 1234567890'/>
            </div>
            <div className='contact-item'>
                <label htmlFor="message">Message</label>
                <textarea name="message" id="message" placeholder='Anything else you wanna communicate'/>
            </div>
            <button type='submit'>Submit</button>
        </form>
    </div>
    </Element>
  )
}

export default Contact