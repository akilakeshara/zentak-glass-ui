import React, { useState, useEffect, useRef } from 'react';
import './style.css';

const navItemsData = [
  { id: 0, title: 'Home', icon: 'fa-house', color: '#00d2ff', iconType: 'solid' },
  { id: 1, title: 'Profile', icon: 'fa-user', color: '#e100ff', iconType: 'regular' },
  { id: 2, title: 'Chat', icon: 'fa-comment', color: '#00ff87', iconType: 'regular' },
  { id: 3, title: 'Photos', icon: 'fa-camera', color: '#ffb703', iconType: 'solid' },
  { id: 4, title: 'Settings', icon: 'fa-gear', color: '#ff0076', iconType: 'solid' },
];

export default function MagicNavbar({ className = '' }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [indicatorStyle, setIndicatorStyle] = useState({});
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 0);
  const listRefs = useRef([]);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const activeElement = listRefs.current[activeIndex];
    if (activeElement) {
      const activeColor = navItemsData[activeIndex].color;
      const offsetLeft = activeElement.offsetLeft;
      const elementWidth = activeElement.offsetWidth;
      // The CSS indicator width is 70px -> so half is 35px
      const indicatorOffset = offsetLeft + (elementWidth / 2) - 35;
      
      setIndicatorStyle({
        transform: `translateX(${indicatorOffset}px)`,
      });
      
      // Pass color to indicator dynamically via the wrapper
      if (activeElement.parentElement?.parentElement?.parentElement) {
        activeElement.parentElement.parentElement.parentElement.style.setProperty('--active-clr', activeColor);
      }
    }
  }, [activeIndex, windowWidth]);

  return (
    <div className={`magic-nav-wrapper ${className}`} style={{ '--active-clr': navItemsData[activeIndex].color }}>
      <nav className="magic-navigation">
        <ul className="relative flex w-full w-full px-2.5 m-0 p-0">
          {navItemsData.map((item, index) => (
            <li 
              key={item.id}
              ref={(el) => (listRefs.current[index] = el)}
              className={`magic-nav-item ${activeIndex === index ? 'active' : ''}`}
              style={{ '--clr': item.color }}
              onClick={() => setActiveIndex(index)}
            >
              <a href="#" onClick={(e) => e.preventDefault()}>
                <span className="icon">
                  <i className={`fa-${item.iconType} ${item.icon}`}></i>
                </span>
                <span className="text">{item.title}</span>
              </a>
            </li>
          ))}
          <div className="magic-indicator" style={indicatorStyle}></div>
        </ul>
      </nav>
    </div>
  );
}
