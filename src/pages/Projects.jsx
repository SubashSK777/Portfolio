import React from 'react';
import { motion } from 'framer-motion';
import PageTransition from '../components/PageTransition';

const analyticsProjects = [
    {
        id: 0,
        category: 'Business Intelligence & SQL',
        name: 'End-to-End Sales Dashboard & SQL Analysis',
        html_url: 'https://github.com/SubashSK777/End-to-End-Sales-Dashboard-and-SQL-Analysis',
        app_url: 'https://end-to-end-sales-dashboard-and-sql-analysis.streamlit.app/',
        cta_label: 'LIVE DASHBOARD',
        description: 'Analyzed 9,994 US retail orders via an automated CSV-to-SQLite pipeline and SQL window functions (RANK, PARTITION BY, SUM OVER). Identified Technology (17.4% margin) vs. Tables (negative profit), Q4 seasonality, and a projected 15.2% profit lift by capping discounts at 20%.',
        language: 'SQL (SQLite) · Python · Pandas · Streamlit · Plotly'
    },
    {
        id: 1,
        category: 'Business Analytics',
        name: 'Customer Churn & Retention Analysis',
        html_url: 'https://github.com/SubashSK777/Customer-Churn-Prediction',
        app_url: 'https://customer-churn-prediction-jfyyu7dbjpbmmfpihy6red.streamlit.app/',
        cta_label: 'LIVE DASHBOARD',
        description: 'Audited and cleaned 7,043 telecom customer records and segmented churn drivers across contract types, tenure cohorts, and monthly billing tiers. Uncovered ~42% churn on month-to-month contracts and high attrition under 12 months tenure to guide retention incentives.',
        language: 'Python · Pandas · Seaborn · Matplotlib · EDA'
    },
    {
        id: 2,
        category: 'Data Analysis & EDA',
        name: 'Residential Market & Pricing Analysis',
        html_url: 'https://github.com/SubashSK777/House-Price-Prediction',
        app_url: 'https://house-price-prediction-subashsk777.streamlit.app/',
        cta_label: 'LIVE DASHBOARD',
        description: 'Executed missing-value imputation, distribution diagnostics, correlation analysis, and derived valuation metrics (TotalSF, HouseAge, TotalBaths) across 1,460 property sales and 79 variables to quantify primary pricing drivers.',
        language: 'Python · Pandas · NumPy · Matplotlib · Seaborn'
    },
    {
        id: 3,
        category: 'Desktop Utility & Productivity',
        name: 'Pomo Pomo — Focus, Perfected.',
        html_url: 'https://github.com/SubashSK777/Pomo-Pomo',
        app_url: 'https://pomo-pomo-app.vercel.app',
        cta_label: 'VISIT WEBSITE',
        description: 'An unobtrusive desktop focus timer crafted for deep work, daily clarity, and effortless cloud continuity. Pairs Pomodoro sprints and open-ended Flow tracking with living streak heatmaps and automated Google Drive sync.',
        language: 'Electron · JavaScript · Node.js · Windows'
    }
];

const Projects = () => {
    return (
        <PageTransition imageSrc={null} imageAlt="">
            <div>
                <motion.h1
                    className="display-title"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                >
                    PROJECTS
                </motion.h1>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                >
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                        {analyticsProjects.map((repo) => (
                            <div key={repo.id} className="minimal-card">
                                <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontSize: '0.8rem', letterSpacing: '3px', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.8rem' }}>
                                    {repo.category}
                                </span>
                                <a href={repo.html_url} target="_blank" rel="noreferrer" style={{ textDecoration: 'none', display: 'block', marginBottom: '1.5rem' }}>
                                    <h2 className="section-title" style={{ color: '#fff' }}>{repo.name}</h2>
                                    <p className="body-text" style={{ opacity: 0.9 }}>
                                        {repo.description}
                                    </p>
                                </a>
                                <div style={{ display: 'flex', gap: '2rem', fontFamily: 'var(--font-display)', fontSize: '1rem', color: '#ffffff', letterSpacing: '2px', alignItems: 'center', flexWrap: 'wrap' }}>
                                    <span>{repo.language}</span>
                                    {repo.app_url && (
                                        <a
                                            href={repo.app_url}
                                            target="_blank"
                                            rel="noreferrer"
                                            style={{
                                                marginLeft: 'auto',
                                                padding: '0.6rem 1.5rem',
                                                border: '1.5px solid #fff',
                                                color: '#fff',
                                                fontSize: '0.95rem',
                                                textDecoration: 'none',
                                                transition: 'all 0.3s ease',
                                                fontWeight: 'bold'
                                            }}
                                            onMouseEnter={(e) => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.color = '#000'; }}
                                            onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#fff'; }}
                                        >
                                            {repo.cta_label || 'LIVE DASHBOARD'}
                                        </a>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </PageTransition>
    );
};

export default Projects;
