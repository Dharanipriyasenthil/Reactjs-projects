import React from 'react';
import Logo from './Images/logo.svg';
import {FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa';
import {BiBasketball} from 'react-icons/bi';
import {GrLocation} from 'react-icons/gr';
import {FiMail, FiPhone} from 'react-icons/fi';
import {IoIosArrowUp} from 'react-icons/io';
import { Link } from 'react-scroll';

const Footer = () => {
  return (
    <footer className='footer-container'>
        <div className='footer-head'>
            <img src={Logo} alt='Logo'/>
            <form className='footer-form'>
                <label htmlFor="Email Address">Newsletter</label>
                <div className='footer-merge'>
                    <input type="text" placeholder='Email Address*'/>
                    <button>Subscribe</button>
                </div>
            </form>
        </div>
        <div className='footer-bottom'>
            <div className='footer-icon'>
                <FaInstagram className='insta'/>
                <BiBasketball className='www'/>
                <FaTwitter className='twitter'/>
                <FaYoutube className='youtube'/>
            </div>
            <div className='footer-align'>
            <div className='footer-content'>
                <div className='footer-company'>
                    <p>Company</p>
                    <div className='company'>
                        <p>Projects</p>
                        <p>Expertise</p>
                        <p>Pricing</p>
                        <p>Categories</p>
                    </div>
                </div>
                <div className='footer-support'>
                    <p>Support</p>
                    <div className='support'>
                        <p>Help center</p>
                        <p>Terms of service</p>
                        <p>Legal</p>
                        <p>Privacy Popcy</p>
                    </div>
                </div>
            </div>
            <div className='footer-address'>
                <div className='address-item'>
                    <GrLocation className='location'/> 
                    <p>925 Filbert Street Pennsylvania 18072</p>
                </div>
                <div className='address-item'>
                    <FiPhone className='phone'/>
                    <p>+ 45 34 11 44 11</p>
                </div>
                <div className='address-item'>
                    <FiMail className='mail'/>
                    <p>Info@Gmail.Com</p>
                </div>
            </div>
            </div>
        </div>
        <div className='footer-button'>
            <button className='download-button'>Download Now</button>
            <Link to='home' smooth={true} offset={-90} duration={500}>
                <button className='arrow-button'><IoIosArrowUp/></button>
            </Link>
        </div>
        <p>@2025 - All Rights Reserved by GetNextJs Templates.com - Distributed by ThemeWagon</p>
    </footer>
  )
}

export default Footer