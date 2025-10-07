import React from 'react';
import { Container, Row, Col, Card, Badge } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { useTheme } from '../../contexts/ThemeContext';
import { useIntersectionObserver } from '../../hooks';
import './FeatureShowcase.css';

const FeatureShowcase = () => {
  const { isDarkMode } = useTheme();
  const [ref, isIntersecting] = useIntersectionObserver({
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  });

  const features = [
    {
      icon: '🎨',
      title: 'Dark/Light Mode',
      description: 'Seamless theme switching with smooth transitions and system preference detection',
      badge: 'New'
    },
    {
      icon: '📱',
      title: 'Responsive Design',
      description: 'Optimized for all devices with mobile-first approach and touch-friendly controls',
      badge: 'Enhanced'
    },
    {
      icon: '⚡',
      title: 'Performance Optimized',
      description: 'Lazy loading, optimized animations, and efficient re-renders for better UX',  
      badge: 'Improved'
    },
    {
      icon: '🎭',
      title: 'Smooth Animations',
      description: 'Hardware-accelerated animations with Framer Motion for fluid interactions',
      badge: 'Enhanced'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  return (
    <section className={`feature-showcase ${isDarkMode ? 'dark' : 'light'}`} ref={ref}>
      <Container>
        <motion.div
          initial="hidden"
          animate={isIntersecting ? "visible" : "hidden"}
          variants={containerVariants}
        >
          <Row className="justify-content-center text-center mb-5">
            <Col lg={8}>
              <motion.h2 
                className="section-title"
                variants={itemVariants}
              >
                Enhanced Features & Improvements
              </motion.h2>
              <motion.p 
                className="section-description"
                variants={itemVariants}
              >
                Experience the next generation of property rental platform with modern design,
                optimized performance, and seamless user experience.
              </motion.p>
            </Col>
          </Row>

          <Row>
            {features.map((feature, index) => (
              <Col lg={6} className="mb-4" key={index}>
                <motion.div variants={itemVariants}>
                  <Card className="feature-card h-100">
                    <Card.Body className="p-4">
                      <div className="d-flex align-items-start">
                        <div className="feature-icon">
                          {feature.icon}
                        </div>
                        <div className="flex-grow-1">
                          <div className="d-flex align-items-center mb-2">
                            <h5 className="feature-title mb-0">{feature.title}</h5>
                            <Badge 
                              bg="primary" 
                              className="feature-badge ms-2"
                            >
                              {feature.badge}
                            </Badge>
                          </div>
                          <p className="feature-description mb-0">
                            {feature.description}
                          </p>
                        </div>
                      </div>
                    </Card.Body>
                  </Card>
                </motion.div>
              </Col>
            ))}
          </Row>

          <Row className="justify-content-center mt-5">
            <Col lg={8} className="text-center">
              <motion.div 
                className="demo-section"
                variants={itemVariants}
              >
                <h4 className="demo-title">Try the Theme Toggle</h4>
                <p className="demo-description">
                  Click the theme toggle in the navigation bar to see the smooth transition
                  between dark and light modes. Your preference will be saved automatically.
                </p>
                <div className="demo-indicators">
                  <div className={`theme-indicator ${isDarkMode ? 'active' : ''}`}>
                    🌙 Dark Mode
                  </div>
                  <div className={`theme-indicator ${!isDarkMode ? 'active' : ''}`}>
                    ☀️ Light Mode
                  </div>
                </div>
              </motion.div>
            </Col>
          </Row>
        </motion.div>
      </Container>
    </section>
  );
};

export default FeatureShowcase;