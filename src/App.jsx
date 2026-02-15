import { useState, useEffect } from 'react'
import EntryAnimation from './components/EntryAnimation/EntryAnimation'
import Auth from './components/Auth/Auth'
import Onboarding from './components/Onboarding/Onboarding'
import HomePage from './components/Home/HomePage'
import BuildPage from './components/Build/BuildPage'
import Luma from './components/Luma/Luma'
import Track from './components/Track/Track'
import Chat from './components/Chat/Chat'
import ProfilePage from './components/Profile/ProfilePage'
import BottomNav from './components/Navigation/BottomNav'
import { useFirstVisit } from './hooks/useFirstVisit'
import './index.css'

// App states
const APP_STATES = {
    LOADING: 'loading',
    ENTRY: 'entry',
    AUTH: 'auth',
    ONBOARDING: 'onboarding',
    HOME: 'home'
}

function App() {
    const { isFirstVisit, isLoading, markAsVisited } = useFirstVisit()
    const [appState, setAppState] = useState(APP_STATES.LOADING)
    const [user, setUser] = useState(null)
    const [userProfile, setUserProfile] = useState(null)

    // Initialize app state based on stored data
    useEffect(() => {
        if (isLoading) return

        const storedUser = localStorage.getItem('morph_user')
        const storedProfile = localStorage.getItem('morph_profile')

        if (storedUser && storedProfile) {
            setUser(JSON.parse(storedUser))
            setUserProfile(JSON.parse(storedProfile))
            setAppState(APP_STATES.HOME)
        } else if (storedUser) {
            setUser(JSON.parse(storedUser))
            setAppState(APP_STATES.ONBOARDING)
        } else if (isFirstVisit) {
            setAppState(APP_STATES.ENTRY)
        } else {
            setAppState(APP_STATES.AUTH)
        }
    }, [isFirstVisit, isLoading])

    // Handle entry animation complete
    const handleEntryComplete = () => {
        markAsVisited()
        setAppState(APP_STATES.AUTH)
    }

    // Handle auth complete
    const handleAuthComplete = (userData) => {
        setUser(userData)
        localStorage.setItem('morph_user', JSON.stringify(userData))
        setAppState(APP_STATES.ONBOARDING)
    }

    // Handle onboarding complete
    const handleOnboardingComplete = (profileData) => {
        setUserProfile(profileData)
        localStorage.setItem('morph_profile', JSON.stringify(profileData))
        setAppState(APP_STATES.HOME)
    }

    // Loading state
    if (appState === APP_STATES.LOADING) {
        return (
            <div className="loading-screen">
                <div className="loading-logo">
                    <span className="logo-text">Morph</span>
                </div>
            </div>
        )
    }

    return (
        <div className="app">
            {appState === APP_STATES.ENTRY && (
                <EntryAnimation onComplete={handleEntryComplete} />
            )}

            {appState === APP_STATES.AUTH && (
                <Auth onComplete={handleAuthComplete} />
            )}

            {appState === APP_STATES.ONBOARDING && (
                <Onboarding user={user} onComplete={handleOnboardingComplete} />
            )}

            {appState === APP_STATES.HOME && (
                <>
                    <MainLayout user={user} profile={userProfile} />
                </>
            )}
        </div>
    )
}

const MainLayout = ({ user, profile }) => {
    const [activeTab, setActiveTab] = useState('home')

    return (
        <>
            <main className="main-content">
                {activeTab === 'home' && <HomePage user={user} profile={profile} onNavigate={setActiveTab} />}
                {activeTab === 'build' && <BuildPage />}
                {activeTab === 'luma' && <Luma />}
                {activeTab === 'track' && <Track />}
                {activeTab === 'profile' && <ProfilePage user={user} onBack={() => setActiveTab('home')} />}
            </main>
            {activeTab !== 'profile' && <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />}
        </>
    )
}

export default App
