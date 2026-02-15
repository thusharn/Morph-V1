import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, Dumbbell, Apple, Heart, Activity, ChefHat, Stethoscope } from 'lucide-react'
import ExerciseModule from './ExerciseModule'
import NutritionModule from './NutritionModule'
import RehabModule from './RehabModule'
import './BuildPage.css'

const CATEGORIES = [
    {
        id: 'exercise',
        title: 'Exercise & Programming',
        icon: Dumbbell,
        color: 'var(--color-accent)', // Cyan
        gradient: 'linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)',
        desc: 'Log workouts, build programs, browse library'
    },
    {
        id: 'nutrition',
        title: 'Nutrition',
        icon: Apple,
        color: '#10b981', // Emerald
        gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
        desc: 'Track meals, find recipes, supplement guide'
    },
    {
        id: 'recovery',
        title: 'Injury & Rehab',
        icon: Heart,
        color: '#f43f5e', // Rose
        gradient: 'linear-gradient(135deg, #f43f5e 0%, #e11d48 100%)',
        desc: 'Recovery protocols, mobility, prevention'
    }
]

const BuildPage = ({ onBack }) => {
    const [selectedCategory, setSelectedCategory] = useState(null)

    const handleSelect = (id) => {
        setSelectedCategory(id)
    }

    return (
        <div className="build-page-container">
            <AnimatePresence mode="wait">
                {!selectedCategory ? (
                    <motion.div
                        className="build-selector"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <header className="selector-header">
                            <h1 className="selector-title">Focus Area</h1>
                            <p className="selector-subtitle">Select a domain to evolve</p>
                        </header>

                        <div className="cards-grid">
                            {CATEGORIES.map((cat, index) => (
                                <motion.button
                                    key={cat.id}
                                    className="category-card"
                                    onClick={() => handleSelect(cat.id)}
                                    whileHover={{ scale: 1.02, y: -5 }}
                                    whileTap={{ scale: 0.98 }}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                >
                                    <div
                                        className="card-bg"
                                        style={{ background: cat.gradient }}
                                    />
                                    <div className="card-content">
                                        <div className="card-icon-wrapper">
                                            <cat.icon size={32} color="white" />
                                        </div>
                                        <h2 className="card-title">{cat.title}</h2>
                                        <p className="card-desc">{cat.desc}</p>
                                    </div>
                                    <div className="card-glow" style={{ background: cat.color }} />
                                </motion.button>
                            ))}
                        </div>
                    </motion.div>
                ) : (
                    <ModuleRenderer category={selectedCategory} onBack={() => setSelectedCategory(null)} />
                )}
            </AnimatePresence>
        </div>
    )
}

const ModuleRenderer = ({ category, onBack }) => {
    switch (category) {
        case 'exercise':
            return <ExerciseModule onBack={onBack} />
        case 'nutrition':
            return <NutritionModule onBack={onBack} />
        case 'recovery':
            return <RehabModule onBack={onBack} />
        default:
            return null
    }
}

const BuildModule = ({ category, onBack }) => {
    return (
        <motion.div
            className="build-module"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
        >
            <header className="module-header">
                <button onClick={onBack} className="back-btn">
                    <ArrowLeft size={24} />
                </button>
                <h1 className="module-title" style={{ color: category.color }}>
                    {category.title}
                </h1>
            </header>

            <div className="module-content">
                <p className="placeholder-text">Module content loading...</p>
                {/* Placeholder for specific module content */}
            </div>
        </motion.div>
    )
}

export default BuildPage
