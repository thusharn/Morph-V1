import { motion } from 'framer-motion'
import { Home, Layers, Sparkles, Activity, MessageCircle } from 'lucide-react'
import './BottomNav.css'

const NAV_ITEMS = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'build', icon: Layers, label: 'Build' },
    { id: 'luma', icon: Sparkles, label: 'Luma', isCenter: true },
    { id: 'track', icon: Activity, label: 'Track' },
    { id: 'chat', icon: MessageCircle, label: 'Chat' },
]

const BottomNav = ({ activeTab, onTabChange }) => {
    return (
        <nav className="bottom-nav">
            <div className="nav-inner">
                {NAV_ITEMS.map((item) => {
                    const Icon = item.icon
                    const isActive = activeTab === item.id ||
                        (item.id === 'build' && activeTab === 'build')

                    return (
                        <motion.button
                            key={item.id}
                            className={`nav-item ${isActive ? 'active' : ''} ${item.isCenter ? 'center-item' : ''}`}
                            onClick={() => onTabChange(item.id)}
                            whileTap={{ scale: 0.9 }}
                        >
                            <div className={`nav-icon ${item.isCenter ? 'center-icon' : ''}`}>
                                <Icon size={item.isCenter ? 24 : 22} strokeWidth={isActive ? 2.5 : 2} />
                                {isActive && !item.isCenter && (
                                    <motion.div
                                        className="active-dot"
                                        layoutId="activeDot"
                                        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                                    />
                                )}
                            </div>
                            <span className="nav-label">{item.label}</span>
                        </motion.button>
                    )
                })}
            </div>
        </nav>
    )
}

export default BottomNav
