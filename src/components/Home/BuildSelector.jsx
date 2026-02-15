import { motion, AnimatePresence } from 'framer-motion'
import { X, Dumbbell, Apple, Heart } from 'lucide-react'
import './BuildSelector.css'

const BUILD_OPTIONS = [
    {
        id: 'exercise',
        icon: Dumbbell,
        label: 'Exercise & Programming',
        description: 'Workout plans, exercise library, custom programs',
        color: '#4A9EFF'
    },
    {
        id: 'nutrition',
        icon: Apple,
        label: 'Nutrition',
        description: 'Meal plans, recipes, supplements',
        color: '#34C759'
    },
    {
        id: 'recovery',
        icon: Heart,
        label: 'Injury & Rehab',
        description: 'Prevention, recovery protocols, mobility',
        color: '#FF6B6B'
    }
]

const BuildSelector = ({ isOpen, onClose, onSelect }) => {
    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        className="modal-backdrop"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                    />

                    {/* Modal */}
                    <motion.div
                        className="build-selector-modal"
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        transition={{ type: 'spring', damping: 25, stiffness: 400 }}
                    >
                        <div className="build-selector-header">
                            <h3>Build</h3>
                            <p>Choose your focus area</p>
                            <motion.button
                                className="close-btn"
                                onClick={onClose}
                                whileTap={{ scale: 0.9 }}
                            >
                                <X size={20} />
                            </motion.button>
                        </div>

                        <div className="build-options">
                            {BUILD_OPTIONS.map((option, index) => {
                                const Icon = option.icon
                                return (
                                    <motion.button
                                        key={option.id}
                                        className="build-option"
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: index * 0.08 }}
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        onClick={() => onSelect(option.id)}
                                    >
                                        <div
                                            className="build-option-icon"
                                            style={{
                                                background: `${option.color}15`,
                                                color: option.color
                                            }}
                                        >
                                            <Icon size={28} strokeWidth={1.5} />
                                        </div>
                                        <div className="build-option-text">
                                            <span className="build-option-label">{option.label}</span>
                                            <span className="build-option-desc">{option.description}</span>
                                        </div>
                                    </motion.button>
                                )
                            })}
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    )
}

export default BuildSelector
