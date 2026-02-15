import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Bell, ChevronRight, Lightbulb, TrendingUp, AlertCircle } from 'lucide-react'
import './NotificationWidget.css'

const NOTIFICATIONS = [
    {
        id: 1,
        type: 'insight',
        icon: Lightbulb,
        title: 'Sleep pattern detected',
        message: 'Your recovery improves 23% when you sleep before 11pm',
        time: '2h ago',
    },
    {
        id: 2,
        type: 'progress',
        icon: TrendingUp,
        title: 'Weekly goal achieved',
        message: 'You completed 5 workouts this week. New streak!',
        time: '5h ago',
    },
    {
        id: 3,
        type: 'reminder',
        icon: AlertCircle,
        title: 'Recovery day tomorrow',
        message: 'Based on your training load, consider active recovery',
        time: '1d ago',
    },
]

const NotificationWidget = () => {
    const [isExpanded, setIsExpanded] = useState(false)
    const [dismissedIds, setDismissedIds] = useState(new Set())

    const visibleNotifications = NOTIFICATIONS.filter(n => !dismissedIds.has(n.id))
    const latestNotification = visibleNotifications[0]

    const dismissNotification = (id, e) => {
        e.stopPropagation()
        setDismissedIds(prev => new Set([...prev, id]))
    }

    if (visibleNotifications.length === 0) return null

    return (
        <div className="notification-widget">
            <AnimatePresence mode="wait">
                {!isExpanded ? (
                    <motion.div
                        key="collapsed"
                        className="notification-collapsed"
                        onClick={() => setIsExpanded(true)}
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        <div className="notification-icon-wrapper">
                            <Bell size={16} />
                            {visibleNotifications.length > 1 && (
                                <span className="notification-badge">{visibleNotifications.length}</span>
                            )}
                        </div>
                        <div className="notification-preview">
                            <span className="notification-preview-title">{latestNotification.title}</span>
                            <span className="notification-preview-time">{latestNotification.time}</span>
                        </div>
                        <ChevronRight size={16} className="notification-chevron" />
                    </motion.div>
                ) : (
                    <motion.div
                        key="expanded"
                        className="notification-expanded"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                    >
                        <div className="notification-header">
                            <span className="notification-header-title">
                                <Bell size={14} />
                                Notifications
                            </span>
                            <button
                                className="notification-close"
                                onClick={() => setIsExpanded(false)}
                            >
                                <X size={16} />
                            </button>
                        </div>
                        <div className="notification-list">
                            {visibleNotifications.map((notification, index) => {
                                const Icon = notification.icon
                                return (
                                    <motion.div
                                        key={notification.id}
                                        className="notification-item"
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.05 }}
                                    >
                                        <div className={`notification-item-icon ${notification.type}`}>
                                            <Icon size={14} />
                                        </div>
                                        <div className="notification-item-content">
                                            <span className="notification-item-title">{notification.title}</span>
                                            <span className="notification-item-message">{notification.message}</span>
                                        </div>
                                        <button
                                            className="notification-dismiss"
                                            onClick={(e) => dismissNotification(notification.id, e)}
                                        >
                                            <X size={14} />
                                        </button>
                                    </motion.div>
                                )
                            })}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}

export default NotificationWidget
