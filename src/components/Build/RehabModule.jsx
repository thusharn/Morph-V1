import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronRight, Heart, Activity, Play, Info } from 'lucide-react'
import './ExerciseModule.css'

const RehabModule = ({ onBack }) => {
    const [activeTab, setActiveTab] = useState('protocols')

    const protocols = [
        { id: 1, name: 'Lower Back Relief', duration: '15 min', level: 'Beginner' },
        { id: 2, name: 'Shoulder Mobility', duration: '12 min', level: 'Intermediate' },
        { id: 3, name: 'Knee Strengthening', duration: '20 min', level: 'Beginner' },
        { id: 4, name: 'Hip Opener Flow', duration: '18 min', level: 'All Levels' }
    ]

    return (
        <div className="exercise-module">
            <header className="module-header-nav">
                <button onClick={onBack} className="back-nav-btn">
                    <ChevronRight className="rotate-180" size={20} /> Back
                </button>
                <h2 className="module-header-title">Injury & Rehab</h2>
            </header>

            <nav className="module-tabs">
                {['protocols', 'mobility', 'prehab'].map(tab => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`module-tab ${activeTab === tab ? 'active' : ''}`}
                    >
                        <span className="capitalize">{tab}</span>
                        {activeTab === tab && <motion.div className="tab-indicator" layoutId="activeTab" />}
                    </button>
                ))}
            </nav>

            <div className="module-viewport">
                <motion.div
                    className="library-view"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                >
                    <div className="info-banner" style={{ background: '#fff1f2', color: '#be123c', padding: '12px', borderRadius: '12px', marginBottom: '16px', fontSize: '13px', display: 'flex', gap: '8px' }}>
                        <Info size={16} className="shrink-0 mt-0.5" />
                        <p>Always consult with a medical professional before starting a rehab program.</p>
                    </div>

                    <div className="exercises-list">
                        {protocols.map(p => (
                            <div key={p.id} className="exercise-item">
                                <div className="ex-icon" style={{ color: '#f43f5e', background: '#ffe4e6' }}>
                                    <Heart size={20} />
                                </div>
                                <div className="ex-info">
                                    <h3 className="ex-name">{p.name}</h3>
                                    <p className="ex-meta">{p.duration} • {p.level}</p>
                                </div>
                                <button className="ex-action">
                                    <Play size={18} fill="currentColor" />
                                </button>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </div>
    )
}

export default RehabModule
