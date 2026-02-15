import { motion } from 'framer-motion'
import {
    Activity,
    Dumbbell,
    Apple,
    Moon,
    Brain,
    Footprints,
    Heart,
    TrendingUp,
    ChevronRight
} from 'lucide-react'
import './TrackPage.css'

const TRACKING_SECTIONS = [
    {
        id: 'exercise',
        icon: Dumbbell,
        label: 'Exercise',
        value: '3 workouts',
        subtext: 'this week',
        color: '#4A9EFF',
        trend: '+1'
    },
    {
        id: 'nutrition',
        icon: Apple,
        label: 'Nutrition',
        value: '1,850 cal',
        subtext: 'today',
        color: '#34C759',
        trend: null
    },
    {
        id: 'sleep',
        icon: Moon,
        label: 'Sleep',
        value: '7h 23m',
        subtext: 'last night',
        color: '#A78BFA',
        trend: '+45m'
    },
    {
        id: 'stress',
        icon: Brain,
        label: 'Stress',
        value: 'Low',
        subtext: 'current',
        color: '#10B981',
        trend: null
    },
    {
        id: 'steps',
        icon: Footprints,
        label: 'Steps',
        value: '8,432',
        subtext: 'today',
        color: '#F59E0B',
        trend: null
    },
    {
        id: 'heartrate',
        icon: Heart,
        label: 'Heart Rate',
        value: '62 bpm',
        subtext: 'resting',
        color: '#EF4444',
        trend: '-3'
    }
]

const TrackPage = ({ user }) => {
    return (
        <div className="track-page">
            {/* Header */}
            <header className="track-header">
                <div className="track-title-area">
                    <Activity size={20} className="track-icon" />
                    <h1>Track</h1>
                </div>
                <span className="track-date">Today, Feb 10</span>
            </header>

            {/* Summary card */}
            <div className="track-summary">
                <div className="summary-content">
                    <div className="summary-score">
                        <span className="score-value">82</span>
                        <span className="score-label">Wellness Score</span>
                    </div>
                    <div className="summary-trend">
                        <TrendingUp size={16} />
                        <span>+5 from last week</span>
                    </div>
                </div>
                <div className="summary-ring">
                    <svg viewBox="0 0 100 100">
                        <circle
                            cx="50" cy="50" r="40"
                            fill="none"
                            stroke="var(--color-bg-tertiary)"
                            strokeWidth="8"
                        />
                        <circle
                            cx="50" cy="50" r="40"
                            fill="none"
                            stroke="var(--color-accent)"
                            strokeWidth="8"
                            strokeLinecap="round"
                            strokeDasharray="251"
                            strokeDashoffset="45"
                            transform="rotate(-90 50 50)"
                        />
                    </svg>
                </div>
            </div>

            {/* Tracking grid */}
            <div className="track-content">
                <h3 className="section-title">Metrics</h3>
                <div className="tracking-grid">
                    {TRACKING_SECTIONS.map((section, index) => {
                        const Icon = section.icon
                        return (
                            <motion.button
                                key={section.id}
                                className="tracking-card"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05, duration: 0.3 }}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                <div className="tracking-header">
                                    <div
                                        className="tracking-icon"
                                        style={{ background: `${section.color}15`, color: section.color }}
                                    >
                                        <Icon size={18} />
                                    </div>
                                    {section.trend && (
                                        <span
                                            className="tracking-trend"
                                            style={{ color: section.trend.startsWith('+') ? '#34C759' : '#EF4444' }}
                                        >
                                            {section.trend}
                                        </span>
                                    )}
                                </div>
                                <div className="tracking-value">{section.value}</div>
                                <div className="tracking-label">
                                    <span className="tracking-name">{section.label}</span>
                                    <span className="tracking-subtext">{section.subtext}</span>
                                </div>
                            </motion.button>
                        )
                    })}
                </div>

                {/* Quick log */}
                <div className="quick-log">
                    <h3 className="section-title">Quick Log</h3>
                    <div className="log-buttons">
                        <motion.button className="log-btn" whileTap={{ scale: 0.95 }}>
                            <Dumbbell size={18} />
                            <span>Workout</span>
                        </motion.button>
                        <motion.button className="log-btn" whileTap={{ scale: 0.95 }}>
                            <Apple size={18} />
                            <span>Meal</span>
                        </motion.button>
                        <motion.button className="log-btn" whileTap={{ scale: 0.95 }}>
                            <Moon size={18} />
                            <span>Sleep</span>
                        </motion.button>
                        <motion.button className="log-btn" whileTap={{ scale: 0.95 }}>
                            <Brain size={18} />
                            <span>Mood</span>
                        </motion.button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default TrackPage
