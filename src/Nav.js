import React from 'react';
import { Link } from 'react-scroll';

const Nav = () => {
  return (
    <nav className='nav-container'>
        <ul className='ul-nav'>
            <Link to="projects" smooth={true} offset={-90} duration={500}>
              <li>Projects</li>
            </Link>
            <Link to='expertise' smooth={true} offset={-90} duration={500}>
              <li>Expertise</li>
            </Link>
            <Link to='pricing' smooth={true} offset={-90} duration={500}>
              <li>Pricing</li>
            </Link>
            <Link to="categories" smooth={true} offset={-90} duration={500}>
              <li>Categories</li>
            </Link>
        </ul>
    </nav>
  )
}

export default Nav