import { Home, Dumbbell, Cpu, User, Activity, MessageSquare } from 'lucide-react'
import { motion } from 'framer-motion'
import './BottomNav.css'

const NAV_ITEMS = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'build', icon: Dumbbell, label: 'Build' },
    { id: 'luma', icon: Cpu, label: 'Luma' },
    { id: 'track', icon: Activity, label: 'Track' },
    { id: 'chat', icon: MessageSquare, label: 'Chat' }
]

const BottomNav = ({ activeTab, onTabChange }) => {
    return (
        <div className="bottom-nav-container">
            <nav className="bottom-nav">
                {NAV_ITEMS.map((item) => {
                    const isActive = activeTab === item.id
                    return (
                        <button
                            key={item.id}
                            className={`nav-item ${isActive ? 'active' : ''}`}
                            onClick={() => onTabChange(item.id)}
                        >
                            <div className="icon-wrapper">
                                <item.icon
                                    size={24}
                                    strokeWidth={isActive ? 2.5 : 2}
                                    className={item.id === 'luma' ? 'luma-icon' : ''}
                                />
                                {isActive && (
                                    <motion.div
                                        className="active-indicator"
                                        layoutId="navIndicator"
                                        transition={{ type: "spring", stiffness: 500, damping: 30 }}
                                    />
                                )}
                            </div>
                            <span className="nav-label">{item.label}</span>
                        </button>
                    )
                })}
            </nav>
        </div>
    )
}

export default BottomNav
