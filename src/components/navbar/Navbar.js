import React, { useEffect, useRef } from "react";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import logo from "../../images/logo/logo.png";
import { Button } from "react-bootstrap";
import "./navbar.css";
import "bootstrap/dist/css/bootstrap.min.css";
import ThemeToggle from "../theme/ThemeToggle";
import { useTheme } from "../../contexts/ThemeContext";
import { useScrollEffect } from "../../hooks";

function NavBar() {
  const { isDarkMode } = useTheme();
  const { isScrolled } = useScrollEffect(50);
  const navbarRef = useRef(null);

  // Force background color update for navbar collapse
  useEffect(() => {
    const navbar = navbarRef.current;
    if (navbar) {
      const collapse = navbar.querySelector('.navbar-collapse');
      if (collapse) {
        const bgColor = isDarkMode 
          ? 'rgba(18, 20, 32, 0.98)' 
          : 'rgba(255, 255, 255, 0.98)';
        
        // Remove any Bootstrap classes that might interfere
        collapse.classList.remove('bg-body-tertiary', 'bg-light', 'bg-dark');
        
        // Force styles with maximum priority
        collapse.style.setProperty('background-color', bgColor, 'important');
        collapse.style.setProperty('background', bgColor, 'important');
        collapse.setAttribute('data-forced-bg', 'true');
        
        // Also target any child elements that might have background
        const childElements = collapse.querySelectorAll('*');
        childElements.forEach(child => {
          if (child.style.backgroundColor && child.style.backgroundColor !== 'transparent') {
            child.style.setProperty('background-color', 'transparent', 'important');
          }
        });
      }
    }
  }, [isDarkMode]);

  // Force background color update
  useEffect(() => {
    if (navbarRef.current) {
      const navbar = navbarRef.current;
      const bgColor = isDarkMode 
        ? 'rgba(18, 20, 32, 0.95)' 
        : 'rgba(255, 255, 255, 0.95)';
      
      navbar.style.setProperty('background-color', bgColor, 'important');
      navbar.style.setProperty('background', bgColor, 'important');
    }
  }, [isDarkMode]);

  // Monitor for Bootstrap class changes and override them
  useEffect(() => {
    const navbar = navbarRef.current;
    if (!navbar) return;

    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
          const collapse = navbar.querySelector('.navbar-collapse');
          if (collapse) {
            const bgColor = isDarkMode 
              ? 'rgba(18, 20, 32, 0.98)' 
              : 'rgba(255, 255, 255, 0.98)';
            
            collapse.style.setProperty('background-color', bgColor, 'important');
            collapse.style.setProperty('background', bgColor, 'important');
          }
        }
      });
    });

    observer.observe(navbar, {
      attributes: true,
      subtree: true,
      attributeFilter: ['class']
    });

    return () => observer.disconnect();
  }, [isDarkMode]);

  return (
    <Navbar 
      ref={navbarRef}
      expand="lg" 
      className={`navbar-custom ${isScrolled ? 'scrolled' : ''} ${isDarkMode ? 'navbar-dark' : 'navbar-light'}`}
      fixed="top"
      data-theme={isDarkMode ? 'dark' : 'light'}
      style={{
        backgroundColor: isDarkMode 
          ? 'rgba(18, 20, 32, 0.95)' 
          : 'rgba(255, 255, 255, 0.95)',
        background: isDarkMode 
          ? 'rgba(18, 20, 32, 0.95)' 
          : 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)'
      }}
    >
      <Container>
        <Navbar.Brand href="#" className="me-lg-5 brand-logo">
          <img className="logo" src={logo} alt="Property Rental Logo" />
        </Navbar.Brand>
        
        <div className="d-flex align-items-center d-lg-none mobile-controls">
          <div className="notification-icon me-2">
            <i className="fa-regular fa-heart"></i>
            <span className="notification-badge"></span>
          </div>
          <ThemeToggle />
          <Navbar.Toggle 
            aria-controls="navbarScroll" 
            className="ms-2"
            style={{
              border: `1px solid ${isDarkMode ? 'rgba(255, 255, 255, 0.2)' : 'rgba(0, 0, 0, 0.1)'}`,
              borderRadius: '8px',
              padding: '8px 10px'
            }}
          >
            <span 
              className="navbar-toggler-icon"
              style={{
                backgroundImage: 'none',
                width: '22px',
                height: '2px',
                backgroundColor: isDarkMode ? '#ffffff' : '#495057',
                borderRadius: '2px',
                position: 'relative',
                display: 'inline-block'
              }}
            ></span>
          </Navbar.Toggle>
        </div>
        
        <Navbar.Collapse 
          id="navbarScroll"
          className={`custom-collapse ${isDarkMode ? 'dark-collapse' : 'light-collapse'}`}
          style={{
            backgroundColor: isDarkMode 
              ? 'rgba(18, 20, 32, 0.98) !important' 
              : 'rgba(255, 255, 255, 0.98) !important',
            background: isDarkMode 
              ? 'rgba(18, 20, 32, 0.98)' 
              : 'rgba(255, 255, 255, 0.98)',
          }}
        >
          <Nav className="me-auto my-2 my-lg-0 navbar-nav-custom" navbarScroll>
            <Nav.Link href="#marketplace" className="nav-link-custom">
              <span>Marketplace</span>
            </Nav.Link>
            <Nav.Link href="#about" className="nav-link-custom px-lg-3">
              <span>About Us</span>
            </Nav.Link>
            <Nav.Link href="#developers" className="nav-link-custom">
              <span>Developers</span>
            </Nav.Link>
          </Nav>
          
          <div className="d-flex align-items-center navbar-actions">
            <span className="separator-line d-lg-inline-block d-none"></span>
            <div className="notification-icon d-lg-block d-none">
              <i className="fa-regular fa-heart"></i>
              <span className="notification-badge"></span>
            </div>
            <div className="d-none d-lg-block">
              <ThemeToggle />
            </div>
            <Button
              variant="primary"
              className="connect-wallet-btn"
              style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                border: 'none',
                color: '#ffffff'
              }}
            >
              <span>Connect Wallet</span>
              <i className="fas fa-wallet ms-2"></i>
            </Button>
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavBar;
