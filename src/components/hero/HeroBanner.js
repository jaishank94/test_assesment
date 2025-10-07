import React from 'react';
import { Button, Card, Container } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import CountDown from "../functions/CountDown";
import { motion } from "framer-motion";
import AnimationTitles from "../functions/AnimationTitles";
import { useTheme } from "../../contexts/ThemeContext";
import "./HeroBanner.css";

function HeroBanner() {
  const { isDarkMode } = useTheme();

  // Enhanced like button functionality with better animations
  function like(e) {
    const heart = e.target;
    
    // Add ripple effect
    const ripple = document.createElement('span');
    ripple.className = 'heart-ripple';
    heart.parentNode.appendChild(ripple);
    
    setTimeout(() => {
      ripple.remove();
    }, 600);

    // Toggle heart state with smooth animation
    if (heart.classList.contains('fa-regular')) {
      heart.classList.replace('fa-regular', 'fa-solid');
      heart.classList.add('text-danger', 'heart-liked');
    } else {
      heart.classList.replace('fa-solid', 'fa-regular');
      heart.classList.remove('text-danger', 'heart-liked');
    }
  }

  // Animation variants for staggered animations
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const cardVariants = {
    hidden: { x: 50, opacity: 0, scale: 0.9 },
    visible: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  return (
    <div className={`hero-banner position-relative ${isDarkMode ? 'dark' : 'light'}`}>
      <div className="hero-background">
        <div className="gradient-overlay"></div>
        <div className="animated-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
          <div className="shape shape-4"></div>
          <div className="shape shape-5"></div>
        </div>
      </div>
      
      <Container className="hero-content d-flex justify-content-between align-items-center gap-md-5 flex-column flex-md-row mt-3 mt-xl-4 overflow-hidden">
        <motion.div
          className="hero-text"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants}>
            <AnimationTitles title="Future of real estate investing" />
          </motion.div>
          
          <motion.p 
            className="hero-description mt-3 fs-5"
            variants={itemVariants}
          >
            Our real estate is virtual property you can purchase on a metaverse
            platform with cutting-edge blockchain technology
          </motion.p>
          
          <motion.div variants={itemVariants}>
            <Button className="hero-cta-btn m-0 my-3">
              <span>Explore Now</span>
              <i className="fas fa-rocket ms-2"></i>
            </Button>
          </motion.div>
          
          <motion.div
            className="hero-stats d-none d-md-flex justify-content-between align-items-center my-4"
            variants={itemVariants}
          >
            <div className="stat-item">
              <motion.h5 
                className="fw-bold fs-1 stat-number"
                initial={{ scale: 0, rotateY: -180 }}
                animate={{ scale: 1, rotateY: 0 }}
                transition={{ delay: 0.8, duration: 0.8, type: "spring" }}
                whileHover={{ scale: 1.1, rotateY: 10 }}
              >
                15K+
              </motion.h5>
              <span className="stat-label">properties</span>
            </div>
            <div className="stat-item">
              <motion.h5 
                className="fw-bold fs-1 stat-number"
                initial={{ scale: 0, rotateY: -180 }}
                animate={{ scale: 1, rotateY: 0 }}
                transition={{ delay: 1.0, duration: 0.8, type: "spring" }}
                whileHover={{ scale: 1.1, rotateY: -10 }}
              >
                12K+
              </motion.h5>
              <span className="stat-label">auctions</span>
            </div>
            <div className="stat-item">
              <motion.h5 
                className="fw-bold fs-1 stat-number"
                initial={{ scale: 0, rotateY: -180 }}
                animate={{ scale: 1, rotateY: 0 }}
                transition={{ delay: 1.2, duration: 0.8, type: "spring" }}
                whileHover={{ scale: 1.1, rotateY: 5 }}
              >
                9K+
              </motion.h5>
              <span className="stat-label">developers</span>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-cards w-100 my-5"
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="property-cards">
            {/* Card 1 - Featured Property */}
            <motion.div 
              variants={cardVariants} 
              initial="hidden" 
              animate="visible"
              whileHover={{ 
                scale: 1.05,
                rotateY: 8,
                rotateX: 5,
                transition: { duration: 0.4 }
              }}
              className="property-card-wrapper"
            >
              <Card className="property-card">
                <div className="card-image-wrapper">
                  <Card.Img
                    variant="top"
                    alt="Luxury Modern Villa"
                    src={require("../../images/julia-solonina-ci19YINguoc-unsplash.webp")}
                    className="property-image"
                  />
                  <div className="image-overlay">
                    <div className="overlay-content">
                      <span className="badge featured-badge">Featured</span>
                    </div>
                  </div>
                  <motion.i 
                    className="fa-regular fa-heart like-btn" 
                    onClick={like}
                    whileHover={{ scale: 1.3, rotate: 15 }}
                    whileTap={{ scale: 0.8 }}
                  ></motion.i>
                </div>
                <div className="card-content">
                  <h5 className="property-title">Luxury Modern Villa</h5>
                  <p className="property-agency">@Premium Real Estate</p>
                  <div className="property-details d-flex">
                    <div className="detail-item">
                      <CountDown h={18} m={21} s={8} />
                      <span className="detail-label">Time Left</span>
                    </div>
                    <div className="detail-item">
                      <h6 className="price-value">29.71 ETH</h6>
                      <span className="detail-label">Current Bid</span>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* Card 2 - Trending Property */}
            <motion.div 
              variants={cardVariants} 
              initial="hidden" 
              animate="visible"
              transition={{ delay: 0.2 }}
              whileHover={{ 
                scale: 1.05,
                rotateY: -8,
                rotateX: 5,
                transition: { duration: 0.4 }
              }}
              className="property-card-wrapper"
            >
              <Card className="property-card">
                <div className="card-image-wrapper">
                  <Card.Img
                    variant="top"
                    alt="Sky Penthouse"
                    src={require("../../images/bohdan-d-fh6o-XkVQG8-unsplash.webp")}
                    className="property-image"
                  />
                  <div className="image-overlay">
                    <div className="overlay-content">
                      <span className="badge trending-badge">Trending</span>
                    </div>
                  </div>
                  <motion.i 
                    className="fa-regular fa-heart like-btn" 
                    onClick={like}
                    whileHover={{ scale: 1.3, rotate: -15 }}
                    whileTap={{ scale: 0.8 }}
                  ></motion.i>
                </div>
                <div className="card-content">
                  <h5 className="property-title">Sky Penthouse</h5>
                  <p className="property-agency">@Urban Living Co</p>
                  <div className="property-details d-flex">
                    <div className="detail-item">
                      <CountDown h={23} m={16} s={11} />
                      <span className="detail-label">Time Left</span>
                    </div>
                    <div className="detail-item">
                      <h6 className="price-value">17.31 ETH</h6>
                      <span className="detail-label">Current Bid</span>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* Card 3 - New Property */}
            <motion.div 
              variants={cardVariants} 
              initial="hidden" 
              animate="visible"
              transition={{ delay: 0.4 }}
              whileHover={{ 
                scale: 1.05,
                rotateY: 6,
                rotateX: -5,
                transition: { duration: 0.4 }
              }}
              className="property-card-wrapper"
            >
              <Card className="property-card">
                <div className="card-image-wrapper">
                  <Card.Img
                    variant="top"
                    alt="Garden Estate"
                    src={require("../../images/theater-amazonas-manaus.webp")}
                    className="property-image"
                  />
                  <div className="image-overlay">
                    <div className="overlay-content">
                      <span className="badge new-badge">New</span>
                    </div>
                  </div>
                  <motion.i 
                    className="fa-regular fa-heart like-btn" 
                    onClick={like}
                    whileHover={{ scale: 1.3, rotate: 12 }}
                    whileTap={{ scale: 0.8 }}
                  ></motion.i>
                </div>
                <div className="card-content">
                  <h5 className="property-title">Garden Estate</h5>
                  <p className="property-agency">@Nature Homes</p>
                  <div className="property-details d-flex">
                    <div className="detail-item">
                      <CountDown h={12} m={45} s={32} />
                      <span className="detail-label">Time Left</span>
                    </div>
                    <div className="detail-item">
                      <h6 className="price-value">35.82 ETH</h6>
                      <span className="detail-label">Current Bid</span>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* Card 4 - Exclusive Property */}
            <motion.div 
              variants={cardVariants} 
              initial="hidden" 
              animate="visible"
              transition={{ delay: 0.6 }}
              whileHover={{ 
                scale: 1.05,
                rotateY: -6,
                rotateX: -5,
                transition: { duration: 0.4 }
              }}
              className="property-card-wrapper"
            >
              <Card className="property-card">
                <div className="card-image-wrapper">
                  <Card.Img
                    variant="top"
                    alt="Ocean View Mansion"
                    src={require("../../images/john-o-nolan-6f_ANCcbj3o-unsplash.webp")}
                    className="property-image"
                  />
                  <div className="image-overlay">
                    <div className="overlay-content">
                      <span className="badge exclusive-badge">Exclusive</span>
                    </div>
                  </div>
                  <motion.i 
                    className="fa-regular fa-heart like-btn" 
                    onClick={like}
                    whileHover={{ scale: 1.3, rotate: -12 }}
                    whileTap={{ scale: 0.8 }}
                  ></motion.i>
                </div>
                <div className="card-content">
                  <h5 className="property-title">Ocean View Mansion</h5>
                  <p className="property-agency">@Elite Properties</p>
                  <div className="property-details d-flex">
                    <div className="detail-item">
                      <CountDown h={8} m={30} s={15} />
                      <span className="detail-label">Time Left</span>
                    </div>
                    <div className="detail-item">
                      <h6 className="price-value">42.15 ETH</h6>
                      <span className="detail-label">Current Bid</span>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </motion.div>
      </Container>
    </div>
  );
}

export default HeroBanner;