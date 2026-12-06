import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, Database, BarChart3, Table } from 'lucide-react';
import PageTransition from '../components/PageTransition';

const skillGroups = [
    {
        label: 'Core Analytics',
        icon: Terminal,
        items: ['SQL', 'Python', 'Microsoft Excel', 'Statistics & EDA']
    },
    {
        label: 'Data & Databases',
        icon: Database,
        items: ['Pandas', 'NumPy', 'MySQL', 'PostgreSQL', 'SQLite']
    },
    {
        label: 'BI & Visualization',
        icon: BarChart3,
        items: ['Power BI', 'Tableau', 'Plotly', 'Streamlit']
    },
    {
        label: 'Reporting Focus',
        icon: Table,
        items: ['Data Cleaning', 'KPI Dashboards', 'Cohort & Churn Analysis', 'SQL Window Functions']
    }
];

const About = () => {
    return (
        <PageTransition imageSrc="/avatar2.png" imageAlt="Subash Kumar Side Profile" imageObjectFit="contain" scaleImage={true}>
            <div>
                <motion.h1
                    className="display-title"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                >
                    PROFILE
                </motion.h1>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                >
                    <div className="minimal-card">
                        <h2 className="section-title">Background</h2>
                        <p className="body-text">
                            I am an Aspiring Data Analyst focused on translating messy real-world datasets into structured metrics, visual stories, and practical business recommendations.
                            My work spans SQL querying, exploratory data analysis, customer retention analysis, and interactive BI dashboards.
                        </p>
                    </div>

                    <div className="minimal-card">
                        <h2 className="section-title">Education</h2>
                        <p className="body-text">
                            <strong>B.Tech</strong><br />
                            VSB College of Engineering Technical Campus<br />
                            Anna University Affiliate
                        </p>
                    </div>

                    <div className="minimal-card">
                        <h2 className="section-title">Analytics Toolkit</h2>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '2.5rem' }}>
                            {skillGroups.map((group) => {
                                const Icon = group.icon;
                                return (
                                    <div key={group.label}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                                            <Icon size={20} color="var(--text-main)" />
                                            <strong style={{ color: '#fff', fontFamily: 'var(--font-display)', fontSize: '0.95rem', textTransform: 'uppercase', letterSpacing: '2px' }}>
                                                {group.label}
                                            </strong>
                                        </div>
                                        <p className="body-text" style={{ color: '#d4d4d4', fontSize: '1.05rem', lineHeight: 1.7 }}>
                                            {group.items.join(' · ')}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    <div className="minimal-card" style={{ borderBottom: 'none' }}>
                        <h2 className="section-title">Beyond Data</h2>
                        <p className="body-text">
                            Outside of analytics, I enjoy reading psychology books, sharpening problem-solving skills, and maintaining a consistent fitness routine.
                        </p>
                    </div>
                </motion.div>
            </div>
        </PageTransition>
    );
};

export default About;
