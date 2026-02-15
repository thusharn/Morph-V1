import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Filter, Play, Plus, ChevronRight, Dumbbell, Calendar, BookOpen, Wrench } from 'lucide-react'
import WorkoutLogger from './WorkoutLogger'
import ProgramBuilder from './ProgramBuilder'
import './ExerciseModule.css'

// Import generated data
import batch1 from '../../data/exercises_batch_1.json'
import batch2 from '../../data/exercises_batch_2.json'
import batch3 from '../../data/exercises_batch_3.json'

const ALL_EXERCISES = [...batch1, ...batch2, ...batch3]

const TABS = [
    { id: 'plans', label: 'Plans', icon: Calendar },
    { id: 'log', label: 'Log', icon: Plus },
    { id: 'library', label: 'Library', icon: BookOpen },
    { id: 'builder', label: 'Builder', icon: Wrench }
]

const ExerciseModule = ({ onBack }) => {
    const [activeTab, setActiveTab] = useState('library')

    return (
        <div className="exercise-module">
            {/* Context Header */}
            <header className="module-header-nav">
                <button onClick={onBack} className="back-nav-btn">
                    <ChevronRight className="rotate-180" size={20} /> Back
                </button>
                <h2 className="module-header-title">Exercise & Programming</h2>
            </header>

            {/* Tab Navigation */}
            <nav className="module-tabs">
                {TABS.map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`module-tab ${activeTab === tab.id ? 'active' : ''}`}
                    >
                        <tab.icon size={18} />
                        <span>{tab.label}</span>
                        {activeTab === tab.id && (
                            <motion.div
                                className="tab-indicator"
                                layoutId="activeTab"
                            />
                        )}
                    </button>
                ))}
            </nav>

            {/* Content Area */}
            <div className="module-viewport">
                <AnimatePresence mode="wait">
                    {activeTab === 'library' && <ExerciseLibrary key="library" />}
                    {activeTab === 'log' && <WorkoutLogger key="log" />}
                    {activeTab === 'plans' && <WorkoutPlans key="plans" />}
                    {activeTab === 'builder' && <ProgramBuilder key="builder" />}
                </AnimatePresence>
            </div>
        </div>
    )
}

const ExerciseLibrary = () => {
    const [search, setSearch] = useState('')
    const [filter, setFilter] = useState('all')

    const filteredExercises = useMemo(() => {
        return ALL_EXERCISES.filter(ex => {
            const matchesSearch = ex.name.toLowerCase().includes(search.toLowerCase()) ||
                ex.primaryMuscles.some(m => m.includes(search.toLowerCase()))
            const matchesFilter = filter === 'all' || ex.category === filter
            return matchesSearch && matchesFilter
        })
    }, [search, filter])

    return (
        <motion.div
            className="library-view"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
        >
            <div className="library-controls">
                <div className="search-bar">
                    <Search size={18} className="search-icon" />
                    <input
                        type="text"
                        placeholder="Search exercises..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
                <div className="filter-pills">
                    {['all', 'strength', 'cardio', 'mobility'].map(f => (
                        <button
                            key={f}
                            className={`filter-pill ${filter === f ? 'active' : ''}`}
                            onClick={() => setFilter(f)}
                        >
                            {f.charAt(0).toUpperCase() + f.slice(1)}
                        </button>
                    ))}
                </div>
            </div>

            <div className="exercises-list">
                {filteredExercises.slice(0, 50).map(ex => (
                    <div key={ex.id} className="exercise-item">
                        <div className="ex-icon">
                            <Dumbbell size={20} />
                        </div>
                        <div className="ex-info">
                            <h3 className="ex-name">{ex.name}</h3>
                            <p className="ex-meta">
                                {ex.primaryMuscles.join(', ')} • {ex.difficulty}
                            </p>
                        </div>
                        <button className="ex-action">
                            <Plus size={18} />
                        </button>
                    </div>
                ))}
                {filteredExercises.length > 50 && (
                    <div className="load-more">
                        <span>Showing top 50 matches...</span>
                    </div>
                )}
            </div>
        </motion.div>
    )
}

const WorkoutPlans = () => {
    const plans = [
        { id: 1, title: 'Push / Pull / Legs', difficulty: 'Intermediate', days: 6, focus: 'Hypertrophy' },
        { id: 2, title: 'Upper / Lower', difficulty: 'Beginner', days: 4, focus: 'Strength' },
        { id: 3, title: 'Full Body Reconstruction', difficulty: 'Advanced', days: 5, focus: 'Fat Loss/Cond' },
        { id: 4, title: 'Powerbuilding 101', difficulty: 'Intermediate', days: 4, focus: 'Strength + Size' }
    ]

    return (
        <motion.div className="library-view" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h3>Essential Plans</h3>
            <div className="plans-list">
                {plans.map(p => (
                    <div key={p.id} className="plan-card-item">
                        <div className="plan-icon" style={{ background: '#f5f3ff', color: '#7c3aed' }}>
                            <Calendar size={20} />
                        </div>
                        <div className="plan-info">
                            <h4>{p.title}</h4>
                            <p>{p.days} Days • {p.difficulty}</p>
                        </div>
                        <button className="plan-select-btn">View</button>
                    </div>
                ))}
            </div>
            <div className="info-banner mt-4">
                <p>Select a plan to copy it to your schedule.</p>
            </div>
        </motion.div>
    )
}

export default ExerciseModule
