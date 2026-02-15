import { motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import './TopBar.css'

const TopBar = ({ user, onCreateClick }) => {
    return (
        <header className="top-bar">
            <motion.button
                className="create-button"
                onClick={onCreateClick}
                whileTap={{ scale: 0.9 }}
            >
                <Plus size={22} />
            </motion.button>

            <div className="brand">
                <span className="brand-name">Morph</span>
            </div>

            <motion.button
                className="profile-button"
                whileTap={{ scale: 0.95 }}
            >
                <img
                    src={user?.avatar || 'https://i.pravatar.cc/150?img=11'}
                    alt={user?.name || 'Profile'}
                    className="profile-avatar"
                />
            </motion.button>
        </header>
    )
}

export default TopBar
