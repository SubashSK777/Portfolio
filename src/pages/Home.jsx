import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import PageTransition from '../components/PageTransition';

const Home = () => {
  return (
    <PageTransition imageSrc="/avatar1.png" imageAlt="Subash Kumar Profile" scaleImage={true}>
      <div className="home-text-container">
        <motion.h1
          className="display-title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          SUBASH <br /> KUMAR K
        </motion.h1>

        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          Aspiring Data Analyst
        </motion.h2>

        <motion.p
          className="body-text"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          Based in India. Turning raw operational and customer datasets into clear, actionable business insights using SQL, Python, Excel, Power BI, and Tableau.
        </motion.p>

        <motion.div
          style={{ display: 'flex', gap: '2rem', marginTop: '4rem', flexWrap: 'wrap' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          <a href="https://github.com/SubashSK777" target="_blank" rel="noreferrer" className="minimal-button">
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/subashsk777/" target="_blank" rel="noreferrer" className="minimal-button">
            LinkedIn
          </a>
          <Link to="/projects" className="minimal-button">
            Projects
          </Link>
          <a href="https://pomo-pomo-app.vercel.app" target="_blank" rel="noreferrer" className="minimal-button">
            Pomo Pomo
          </a>
        </motion.div>
      </div>
    </PageTransition>
  );
};

export default Home;
