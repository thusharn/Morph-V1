
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Settings, LogOut, ChevronRight, Award, Zap, Activity, Shield, Edit2, X, Camera } from 'lucide-react'
import './ProfilePage.css'

const ProfilePage = ({ user, onDeleteAccount, onBack }) => {
    const [activeTab, setActiveTab] = useState('stats')
    const [isEditing, setIsEditing] = useState(false)

    // Mock robust profile state
    const [paramUserProfile, setParamUserProfile] = useState({
        name: user?.name || 'Morph User',
        age: 26,
        goal: 'Hypertrophy',
        bio: 'Just trying to get 1% better every day.',
        plan: 'Morph PRO'
    })

    const handleSaveProfile = (newData) => {
        setParamUserProfile({ ...paramUserProfile, ...newData })
        setIsEditing(false)
    }

    return (
        <div className="profile-page">
            <header className="profile-header">
                <button className="profile-back-btn" onClick={onBack}>
                    <ChevronRight className="rotate-180" size={24} />
                </button>
                <div className="profile-cover"></div>
                <div className="profile-info-card">
                    <div className="profile-avatar-xl">
                        {user?.avatar ? <img src={user.avatar} alt="Profile" /> : <span>{paramUserProfile.name[0]}</span>}
                        <button className="edit-avatar-btn"><Camera size={14} /></button>
                    </div>
                    <div className="profile-names">
                        <h1>{paramUserProfile.name}</h1>
                        <p className="profile-tag">{paramUserProfile.goal} • {paramUserProfile.age} y/o</p>
                    </div>

                    <button className="edit-profile-btn" onClick={() => setIsEditing(true)}>
                        <Edit2 size={14} /> Edit Profile
                    </button>

                    <div className="profile-stats-row">
                        <div className="p-stat">
                            <span className="p-val">12</span>
                            <span className="p-lbl">Streak</span>
                        </div>
                        <div className="p-stat">
                            <span className="p-val">48</span>
                            <span className="p-lbl">Workouts</span>
                        </div>
                        <div className="p-stat">
                            <span className="p-val">1.2m</span>
                            <span className="p-lbl">Volume</span>
                        </div>
                    </div>
                </div>
            </header>

            <div className="profile-content">
                <div className="profile-menu">
                    <MenuItem icon={Activity} label="Statistics" active={activeTab === 'stats'} onClick={() => setActiveTab('stats')} />
                    <MenuItem icon={Award} label="Achievements" active={activeTab === 'awards'} onClick={() => setActiveTab('awards')} />
                    <MenuItem icon={Zap} label="Subscription" active={activeTab === 'sub'} onClick={() => setActiveTab('sub')} />
                    <MenuItem icon={Settings} label="Settings" active={activeTab === 'settings'} onClick={() => setActiveTab('settings')} />
                </div>

                <div className="profile-viewport">
                    {activeTab === 'stats' && <StatsView />}
                    {activeTab === 'awards' && <AwardsView />}
                    {activeTab === 'sub' && <SubscriptionView plan={paramUserProfile.plan} />}
                    {activeTab === 'settings' && <SettingsView />}
                </div>
            </div>

            <AnimatePresence>
                {isEditing && (
                    <EditProfileModal
                        currentData={paramUserProfile}
                        onSave={handleSaveProfile}
                        onClose={() => setIsEditing(false)}
                    />
                )}
            </AnimatePresence>
        </div>
    )
}

const MenuItem = ({ icon: Icon, label, active, onClick }) => (
    <button className={`profile-menu-item ${active ? 'active' : ''}`} onClick={onClick}>
        <div className="menu-icon-wrapper"><Icon size={20} /></div>
        <span>{label}</span>
        <ChevronRight size={16} className="menu-arrow" />
    </button>
)

const StatsView = () => (
    <motion.div className="profile-section" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h3>Weekly Activity</h3>
        <div className="stats-graph-placeholder">
            <div className="bar" style={{ height: '40%' }}></div>
            <div className="bar" style={{ height: '70%' }}></div>
            <div className="bar" style={{ height: '50%' }}></div>
            <div className="bar" style={{ height: '90%' }}></div>
            <div className="bar" style={{ height: '60%' }}></div>
            <div className="bar" style={{ height: '80%' }}></div>
            <div className="bar" style={{ height: '40%' }}></div>
        </div>
        <div className="personal-records">
            <div className="pr-item">
                <span className="pr-name">Bench Press</span>
                <span className="pr-val">100 kg</span>
            </div>
            <div className="pr-item">
                <span className="pr-name">Squat</span>
                <span className="pr-val">140 kg</span>
            </div>
            <div className="pr-item">
                <span className="pr-name">Deadlift</span>
                <span className="pr-val">180 kg</span>
            </div>
        </div>
    </motion.div>
)

const AwardsView = () => (
    <motion.div className="profile-section" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h3>Badges</h3>
        <div className="badges-grid">
            <div className="badge-item unlocked">
                <div className="badge-icon">🔥</div>
                <span>7 Day Streak</span>
            </div>
            <div className="badge-item unlocked">
                <div className="badge-icon">🏋️</div>
                <span>First Workout</span>
            </div>
            <div className="badge-item locked">
                <div className="badge-icon">🏆</div>
                <span>100 Club</span>
            </div>
            <div className="badge-item locked">
                <div className="badge-icon">⚡️</div>
                <span>Power User</span>
            </div>
        </div>
    </motion.div>
)

const SubscriptionView = ({ plan }) => (
    <motion.div className="profile-section" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <div className="plan-card active">
            <div className="plan-header">
                <div>
                    <h3>{plan}</h3>
                    <span className="plan-status">Active</span>
                </div>
                <Shield size={24} className="text-accent" />
            </div>
            <ul className="plan-features">
                <li>✅ Unlimited AI Coaching</li>
                <li>✅ Advanced Analytics</li>
                <li>✅ Custom Meal Plans</li>
            </ul>
        </div>
    </motion.div>
)

const SettingsView = () => (
    <motion.div className="profile-section" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <div className="settings-group">
            <button className="setting-row">Notifications <div className="toggle active"></div></button>
            <button className="setting-row">Dark Mode <div className="toggle"></div></button>
            <button className="setting-row danger">Log Out <LogOut size={16} /></button>
        </div>
    </motion.div>
)

const EditProfileModal = ({ currentData, onSave, onClose }) => {
    const [formData, setFormData] = useState(currentData)

    return (
        <motion.div className="modal-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div className="modal-card" initial={{ y: 100 }} animate={{ y: 0 }}>
                <div className="modal-header">
                    <h3>Edit Profile</h3>
                    <button onClick={onClose}><X size={24} /></button>
                </div>

                <div className="form-group">
                    <label>Name</label>
                    <input type="text" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
                </div>

                <div className="form-row-2">
                    <div className="form-group">
                        <label>Age</label>
                        <input type="number" value={formData.age} onChange={e => setFormData({ ...formData, age: e.target.value })} />
                    </div>
                    <div className="form-group">
                        <label>Goal</label>
                        <select className="unit-select" value={formData.goal} onChange={e => setFormData({ ...formData, goal: e.target.value })} style={{ padding: '12px', width: '100%' }}>
                            <option>Hypertrophy</option>
                            <option>Strength</option>
                            <option>Fat Loss</option>
                            <option>Endurance</option>
                        </select>
                    </div>
                </div>

                <div className="form-group">
                    <label>Bio</label>
                    <textarea
                        value={formData.bio}
                        onChange={e => setFormData({ ...formData, bio: e.target.value })}
                        style={{ background: 'var(--color-bg-secondary)', border: 'none', borderRadius: '12px', padding: '12px', width: '100%' }}
                        rows="3"
                    />
                </div>

                <button className="save-btn-primary" onClick={() => onSave(formData)}>Save Changes</button>
            </motion.div>
        </motion.div>
    )
}

export default ProfilePage
