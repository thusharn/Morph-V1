import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Bell, Calendar as CalendarIcon, MessageSquare, Heart, Share2, MoreHorizontal, Plus, User, Video, Image as ImageIcon, FileText, Zap } from 'lucide-react'
import './HomePage.css'

const HomePage = ({ user, profile, onNavigate }) => {
    const [greeting, setGreeting] = useState('')

    useEffect(() => {
        const hour = new Date().getHours()
        if (hour < 12) setGreeting('Good Morning')
        else if (hour < 18) setGreeting('Good Afternoon')
        else setGreeting('Good Evening')
    }, [])

    const [showQuickActions, setShowQuickActions] = useState(false)

    return (
        <div className="home-container">
            {/* Header / Greeting */}
            <header className="home-header">
                <div className="header-text">
                    <motion.h1
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="greeting"
                    >
                        {greeting}, <span className="user-name">{user?.name || 'Morph User'}</span>
                    </motion.h1>
                    <p className="status-text">Ready to evolve today?</p>
                </div>
                <div className="header-actions">
                    <button className="icon-btn notification-btn">
                        <Bell size={20} />
                        <span className="badge">2</span>
                    </button>

                    <button className="icon-btn profile-btn" onClick={() => onNavigate('profile')}>
                        {user?.avatar ?
                            <img src={user.avatar} alt="Profile" className="header-avatar-img" /> :
                            <div className="header-avatar-placeholder"><User size={20} /></div>
                        }
                    </button>

                    <div className="quick-action-wrapper">
                        <button
                            className={`icon - btn plus - btn ${showQuickActions ? 'active' : ''} `}
                            onClick={() => setShowQuickActions(!showQuickActions)}
                        >
                            <Plus size={24} />
                        </button>

                        <AnimatePresence>
                            {showQuickActions && (
                                <QuickActionsMenu onClose={() => setShowQuickActions(false)} />
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </header>

            {/* Widgets Grid */}
            <div className="widgets-grid">
                {/* Calendar Strip Widget */}
                <CalendarWidget />

                {/* Up Next / Notification Widget */}
                <NotificationWidget />
            </div>

            {/* Community Feed */}
            <section className="feed-section">
                <h2 className="section-title">Community Feed</h2>
                <div className="feed-list">
                    <FeedPost
                        user="Alex Rivera"
                        avatar="https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=100&auto=format&fit=crop&q=60"
                        time="2h ago"
                        content="Just crushed a new PR on deadlifts! 405lbs moving smoothly. The Morph strength program is no joke."
                        image="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&auto=format&fit=crop&q=60"
                        likes={124}
                        comments={18}
                        tag="Strength"
                    />
                    <FeedPost
                        user="Sarah Chen"
                        avatar="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&auto=format&fit=crop&q=60"
                        time="5h ago"
                        content="Morning mobility flow complete. Currently loving the 'Spine Hygiene' routine in the Recovery module. 🧘‍♀️"
                        likes={89}
                        comments={12}
                        tag="Recovery"
                    />
                    <FeedPost
                        user="Marcus Johnson"
                        avatar="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=60"
                        time="8h ago"
                        content="Meal prep Sunday in full effect. High protein, complex carbs. Fueling for the week ahead! 🥗🍗"
                        image="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&auto=format&fit=crop&q=60"
                        likes={256}
                        comments={34}
                        tag="Nutrition"
                    />
                </div>
            </section>
        </div>
    )
}

const CalendarWidget = () => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
    const today = new Date()
    const currentDay = today.getDay()

    return (
        <motion.div
            className="widget calendar-widget"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
        >
            <div className="widget-header">
                <h3>This Week</h3>
                <CalendarIcon size={16} className="text-secondary" />
            </div>
            <div className="calendar-strip">
                {days.map((day, idx) => (
                    <div key={day} className={`calendar - day ${idx === currentDay ? 'active' : ''} `}>
                        <span className="day-name">{day}</span>
                        <span className="day-date">{today.getDate() - currentDay + idx}</span>
                        {idx === currentDay && <div className="day-dot" />}
                    </div>
                ))}
            </div>
        </motion.div>
    )
}

const NotificationWidget = () => (
    <motion.div
        className="widget notification-widget"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
    >
        <div className="widget-header">
            <h3>Up Next</h3>
        </div>
        <div className="next-up-content">
            <div className="time-pill">17:00</div>
            <div className="activity-info">
                <h4>Upper Body Power</h4>
                <p>45 min • Strength</p>
            </div>
            <button className="start-btn-sm">Start</button>
        </div>
    </motion.div>
)

const QuickActionsMenu = ({ onClose }) => (
    <>
        <div className="quick-actions-overlay" onClick={onClose} />
        <motion.div
            className="quick-actions-menu"
            initial={{ opacity: 0, scale: 0.9, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: -10 }}
        >
            <button className="qa-item">
                <div className="qa-icon" style={{ background: '#e0f2fe', color: '#0ea5e9' }}><ImageIcon size={20} /></div>
                <span>Photo</span>
            </button>
            <button className="qa-item">
                <div className="qa-icon" style={{ background: '#fce7f3', color: '#ec4899' }}><Video size={20} /></div>
                <span>Video</span>
            </button>
            <button className="qa-item">
                <div className="qa-icon" style={{ background: '#dcfce7', color: '#22c55e' }}><FileText size={20} /></div>
                <span>Post</span>
            </button>
            <button className="qa-item">
                <div className="qa-icon" style={{ background: '#fef3c7', color: '#d97706' }}><Zap size={20} /></div>
                <span>Highlight</span>
            </button>
        </motion.div>
    </>
)

const FeedPost = ({ user, avatar, time, content, image, likes, comments, tag }) => (
    <motion.div
        className="feed-card"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
    >
        <div className="feed-header">
            <img src={avatar} alt={user} className="feed-avatar" />
            <div className="feed-meta">
                <span className="feed-user">{user}</span>
                <span className="feed-time">{time}</span>
            </div>
            <button className="more-btn">
                <MoreHorizontal size={16} />
            </button>
        </div>

        <div className="feed-content">
            <p>{content}</p>
            {image && (
                <div className="feed-image-container">
                    <img src={image} alt="Post content" loading="lazy" />
                    <div className="feed-tag">{tag}</div>
                </div>
            )}
        </div>

        <div className="feed-actions">
            <button className="action-btn">
                <Heart size={20} />
                <span>{likes}</span>
            </button>
            <button className="action-btn">
                <MessageSquare size={20} />
                <span>{comments}</span>
            </button>
            <button className="action-btn share-btn">
                <Share2 size={20} />
            </button>
        </div>
    </motion.div>
)

export default HomePage
