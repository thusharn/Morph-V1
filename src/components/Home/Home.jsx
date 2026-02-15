import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import TopBar from './TopBar'
import ReviewsFlow from './ReviewsFlow'
import NotificationWidget from './NotificationWidget'
import Feed from './Feed'
import BottomNav from './BottomNav'
import CreateModal from './CreateModal'
import BuildSelector from './BuildSelector'
import BuildPage from '../Build/BuildPage'
import LumaPage from '../Luma/LumaPage'
import TrackPage from '../Track/TrackPage'
import ChatPage from '../Chat/ChatPage'
import './Home.css'

// Page transition variants
const pageVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -10 }
}

const Home = ({ user }) => {
    const [activeTab, setActiveTab] = useState('home')
    const [showCreateModal, setShowCreateModal] = useState(false)
    const [showBuildSelector, setShowBuildSelector] = useState(false)
    const [buildCategory, setBuildCategory] = useState(null)

    const handleTabChange = (tabId) => {
        if (tabId === 'build') {
            setShowBuildSelector(true)
        } else {
            setActiveTab(tabId)
            setBuildCategory(null)
        }
    }

    const handleBuildSelect = (category) => {
        setBuildCategory(category)
        setShowBuildSelector(false)
        setActiveTab('build')
    }

    const isHomePage = activeTab === 'home'

    return (
        <div className="home-container">
            {/* Top Bar - Only visible on Home */}
            <AnimatePresence>
                {isHomePage && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                    >
                        <TopBar
                            user={user}
                            onCreateClick={() => setShowCreateModal(true)}
                        />
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Main content area */}
            <main className={`home-main ${!isHomePage ? 'full-canvas' : ''}`}>
                <AnimatePresence mode="wait">
                    {activeTab === 'home' && (
                        <motion.div
                            key="home"
                            variants={pageVariants}
                            initial="initial"
                            animate="animate"
                            exit="exit"
                            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                            className="home-content"
                        >
                            {/* Notification widget */}
                            <NotificationWidget />

                            {/* Flowing reviews (replaced stories) */}
                            <ReviewsFlow />

                            {/* Community feed */}
                            <Feed user={user} />
                        </motion.div>
                    )}

                    {activeTab === 'build' && buildCategory && (
                        <motion.div
                            key={`build-${buildCategory}`}
                            variants={pageVariants}
                            initial="initial"
                            animate="animate"
                            exit="exit"
                            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                            className="full-page"
                        >
                            <BuildPage category={buildCategory} onBack={() => setActiveTab('home')} />
                        </motion.div>
                    )}

                    {activeTab === 'luma' && (
                        <motion.div
                            key="luma"
                            variants={pageVariants}
                            initial="initial"
                            animate="animate"
                            exit="exit"
                            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                            className="full-page"
                        >
                            <LumaPage user={user} />
                        </motion.div>
                    )}

                    {activeTab === 'track' && (
                        <motion.div
                            key="track"
                            variants={pageVariants}
                            initial="initial"
                            animate="animate"
                            exit="exit"
                            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                            className="full-page"
                        >
                            <TrackPage user={user} />
                        </motion.div>
                    )}

                    {activeTab === 'chat' && (
                        <motion.div
                            key="chat"
                            variants={pageVariants}
                            initial="initial"
                            animate="animate"
                            exit="exit"
                            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                            className="full-page"
                        >
                            <ChatPage user={user} />
                        </motion.div>
                    )}
                </AnimatePresence>
            </main>

            {/* Bottom Navigation */}
            <BottomNav
                activeTab={activeTab}
                onTabChange={handleTabChange}
            />

            {/* Create Modal */}
            <CreateModal
                isOpen={showCreateModal}
                onClose={() => setShowCreateModal(false)}
            />

            {/* Build Selector Modal */}
            <BuildSelector
                isOpen={showBuildSelector}
                onClose={() => setShowBuildSelector(false)}
                onSelect={handleBuildSelect}
            />
        </div>
    )
}

export default Home
