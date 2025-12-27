import React, { useEffect, useState } from 'react'
import Nav from './Nav';
import Logo from './Images/logo.svg';
import { FiSearch } from 'react-icons/fi';
import { FaBars, FaMoon, FaTimes } from 'react-icons/fa';
import { Link } from 'react-scroll';
import { MdSunny } from 'react-icons/md';

const Header = () => {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark"
  });
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const theme = darkMode ? "dark" : "light"
    document.body.className = theme
    localStorage.setItem("theme", theme)
  },[darkMode]);

  return (
    <>
    <header className='header-container'>
      <Link to='home' smooth={true} offset={-90} duration={500}>
        <img src={Logo} alt="Logo" className='logo'/>     
      </Link>
      
      <div className="desktopmenu">
          <Nav/>
          <form className='header-form'>
              <label htmlFor="search">Search:</label>
              <div className='searchbox'>
                <input type="text" placeholder='Search' id='search'/>
                <button className='searchicon'><FiSearch/></button>
              </div>
              <div className={darkMode ? "dark" : "light"}>
                <button 
                  type='button'
                  className='themebutton'
                  onClick={() => setDarkMode(prev => !prev)}>
                    {darkMode ? <MdSunny/>: <FaMoon/>}
                </button> 
              </div>
              <Link to='contact' smooth={true} offset={-60} duration={500}>
                <button className='contactbutton'>Contact Us</button>
              </Link>
          </form>
        </div>


        <div className='mobile-menu'>
          <button 
            className='themebutton'
            onClick={() => setDarkMode(prev => !prev)}>
                {darkMode ? <MdSunny/>: <FaMoon/>}
          </button>
          <FaBars className='hamburger' onClick={() => setMenuOpen(true)}/>
        </div>
    </header>

    <div className={`overlay ${menuOpen ? "show" : ""}`} onClick={() => setMenuOpen(false)} />
      <aside className={`side-menu ${menuOpen ? "open" : ""}`}>
        <div className='side-head'>
          <img src={Logo} alt="Logo" />
          <FaTimes onClick={() => setMenuOpen(false)}/>
        </div>
        <Nav/>
        <div className='side-search'>
          <input type="text" placeholder='Search' id='search'/>
          <button className='searchicon'><FiSearch/></button>
        </div>
        <button className='side-conbtn'>Contact Us</button>
      </aside>
    </>
  )
}

export default Header