import React from 'react'

const Header = () => {
  return (
    <>
        <header className="navbar">
        <div className="logo">Ezzaldeen Albitar</div>
        <nav>
            <ul className="nav-links">
                <li><a href="#home" className="active">Home</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#contact">Contact</a></li>
            </ul>
        </nav>
    </header>
    </>
)
}

export default Header