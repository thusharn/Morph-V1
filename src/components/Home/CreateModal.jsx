import { motion, AnimatePresence } from 'framer-motion'
import { X, PenLine, Video, Zap } from 'lucide-react'
import './CreateModal.css'

const CreateModal = ({ isOpen, onClose }) => {
    const options = [
        {
            id: 'post',
            icon: PenLine,
            label: 'Create Post',
            description: 'Share your thoughts or progress',
            color: '#4A9EFF'
        },
        {
            id: 'highlight',
            icon: Zap,
            label: 'Quick Highlight',
            description: 'Short update, progress, thought, or win',
            color: '#FFD60A'
        },
        {
            id: 'video',
            icon: Video,
            label: 'Post Video',
            description: 'Record or upload a video',
            color: '#FF6B6B'
        },
    ]

    const handleOptionClick = (optionId) => {
        // For now, just close the modal
        // In a real app, this would navigate to creation flows
        console.log(`Creating: ${optionId}`)
        onClose()
    }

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
                        className="create-modal"
                        initial={{ opacity: 0, y: 100 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 100 }}
                        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                    >
                        <div className="modal-header">
                            <h3>Create</h3>
                            <motion.button
                                className="close-btn"
                                onClick={onClose}
                                whileTap={{ scale: 0.9 }}
                            >
                                <X size={20} />
                            </motion.button>
                        </div>

                        <div className="modal-options">
                            {options.map((option, index) => {
                                const Icon = option.icon
                                return (
                                    <motion.button
                                        key={option.id}
                                        className="create-option"
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.08 }}
                                        whileTap={{ scale: 0.98 }}
                                        onClick={() => handleOptionClick(option.id)}
                                    >
                                        <div
                                            className="option-icon"
                                            style={{
                                                background: `${option.color}20`,
                                                color: option.color
                                            }}
                                        >
                                            <Icon size={24} />
                                        </div>
                                        <div className="option-text">
                                            <span className="option-label">{option.label}</span>
                                            <span className="option-desc">{option.description}</span>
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

export default CreateModal
