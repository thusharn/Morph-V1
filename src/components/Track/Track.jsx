import { motion } from 'framer-motion'
import { Activity, Flame, Moon, TrendingUp, Plus, ChevronRight } from 'lucide-react'
import './Track.css'

const Track = ({ onNavigate }) => { // Accepting navigation prop if passed
    return (
        <div className="track-module">
            <header className="track-header">
                <h1>Analytics</h1>
                <div className="date-toggle">
                    <button className="active">Week</button>
                    <button>Month</button>
                    <button>Year</button>
                </div>
            </header>

            <div className="track-content">
                {/* Quick Log Action Area */}
                <div className="quick-log-area">
                    <button className="quick-log-btn workout" onClick={() => alert('Redirecting to Workout Log...')}>
                        <div className="ql-icon"><Activity size={24} /></div>
                        <div className="ql-info">
                            <h3>Log Workout</h3>
                            <p>Track sets & reps</p>
                        </div>
                        <ChevronRight size={20} className="ql-arrow" />
                    </button>
                    <button className="quick-log-btn nutrition" onClick={() => alert('Redirecting to Meal Log...')}>
                        <div className="ql-icon"><Flame size={24} /></div>
                        <div className="ql-info">
                            <h3>Log Nutrition</h3>
                            <p>Track calories & macros</p>
                        </div>
                        <ChevronRight size={20} className="ql-arrow" />
                    </button>
                </div>

                {/* Key Metrics */}
                <div className="metrics-grid">
                    <MetricCard
                        title="Workout Volume"
                        value="12,450"
                        unit="kg"
                        icon={Activity}
                        color="#3b82f6"
                        trend="+12%"
                    />
                    <MetricCard
                        title="Calories Burned"
                        value="2,840"
                        unit="kcal"
                        icon={Flame}
                        color="#f97316"
                        trend="-5%"
                    />
                </div>

                {/* Charts Placeholder */}
                <div className="chart-card">
                    <div className="chart-header">
                        <h3>Activity Trends</h3>
                        <TrendingUp size={16} className="text-gray-400" />
                    </div>
                    <div className="chart-placeholder">
                        <div className="bar" style={{ height: '40%' }}></div>
                        <div className="bar" style={{ height: '60%' }}></div>
                        <div className="bar" style={{ height: '30%' }}></div>
                        <div className="bar" style={{ height: '80%' }}></div>
                        <div className="bar" style={{ height: '50%' }}></div>
                        <div className="bar" style={{ height: '90%' }}></div>
                        <div className="bar" style={{ height: '70%' }}></div>
                    </div>
                    <div className="chart-labels">
                        <span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span>
                    </div>
                </div>

                {/* Recent History */}
                <div className="history-section">
                    <h3>Recent Activity</h3>
                    <div className="history-list">
                        <HistoryItem
                            title="Upper Body Power"
                            date="Today, 5:30 PM"
                            type="Workout"
                            val="45 min"
                        />
                        <HistoryItem
                            title="Logged Lunch"
                            date="Today, 1:15 PM"
                            type="Nutrition"
                            val="850 kcal"
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}

const MetricCard = ({ title, value, unit, icon: Icon, color, trend }) => (
    <motion.div
        className="metric-card"
        whileHover={{ scale: 1.02 }}
    >
        <div className="metric-icon" style={{ background: `${color}20`, color: color }}>
            <Icon size={20} />
        </div>
        <div className="metric-data">
            <span className="metric-value">{value}</span>
            <span className="metric-unit">{unit}</span>
        </div>
        <div className="metric-footer">
            <span className="metric-title">{title}</span>
            <span className={`metric-trend ${trend.includes('+') ? 'positive' : 'negative'}`}>
                {trend}
            </span>
        </div>
    </motion.div>
)

const HistoryItem = ({ title, date, type, val }) => (
    <div className="history-item">
        <div className={`history-indicator ${type.toLowerCase()}`}></div>
        <div className="history-info">
            <h4>{title}</h4>
            <p>{date}</p>
        </div>
        <div className="history-val">{val}</div>
    </div>
)

export default Track
