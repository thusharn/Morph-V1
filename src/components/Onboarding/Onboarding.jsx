import { useState, useRef } from 'react'
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion'
import { ChevronRight, Check, Sparkles, ArrowRight, Trophy } from 'lucide-react'
import './Onboarding.css'

// Question data structure
const QUESTIONS = [
    {
        id: 'experience',
        category: 'physical',
        question: "How long have you been training?",
        type: 'single',
        options: [
            { value: 'beginner', label: "Just starting", icon: '🌱' },
            { value: 'intermediate', label: "1-2 years", icon: '💪' },
            { value: 'advanced', label: "3-5 years", icon: '🔥' },
            { value: 'expert', label: "5+ years", icon: '🏆' }
        ]
    },
    {
        id: 'goal',
        category: 'physical',
        question: "What's your primary goal?",
        type: 'single',
        options: [
            { value: 'strength', label: "Build strength", icon: '🏋️' },
            { value: 'muscle', label: "Gain muscle", icon: '💪' },
            { value: 'fat_loss', label: "Lose fat", icon: '🔥' },
            { value: 'endurance', label: "Build endurance", icon: '🏃' },
            { value: 'health', label: "General health", icon: '❤️' },
            { value: 'performance', label: "Athletic performance", icon: '⚡' }
        ]
    },
    {
        id: 'struggles',
        category: 'physical',
        question: "What challenges do you face?",
        subtitle: "Select all that apply",
        type: 'multi',
        options: [
            { value: 'consistency', label: "Staying consistent" },
            { value: 'programming', label: "Creating workouts" },
            { value: 'nutrition', label: "Eating right" },
            { value: 'recovery', label: "Rest & recovery" },
            { value: 'injury', label: "Working around injuries" },
            { value: 'time', label: "Finding time" }
        ]
    },
    {
        id: 'nutrition_challenge',
        category: 'nutrition',
        question: "Biggest nutrition challenge?",
        type: 'single',
        options: [
            { value: 'tracking', label: "Tracking calories", icon: '📊' },
            { value: 'protein', label: "Getting enough protein", icon: '🥩' },
            { value: 'cooking', label: "Meal prep & cooking", icon: '🍳' },
            { value: 'cravings', label: "Managing cravings", icon: '🍕' },
            { value: 'none', label: "I've got this covered", icon: '✅' }
        ]
    },
    {
        id: 'injury',
        category: 'physical',
        question: "Any current injuries or limitations?",
        type: 'single',
        options: [
            { value: 'none', label: "No injuries", icon: '✨' },
            { value: 'minor', label: "Minor issues", icon: '🩹' },
            { value: 'recovering', label: "Currently recovering", icon: '🏥' },
            { value: 'chronic', label: "Chronic condition", icon: '⚕️' }
        ]
    },
    {
        id: 'motivation',
        category: 'mental',
        question: "What holds you back most?",
        type: 'single',
        options: [
            { value: 'motivation', label: "Lack of motivation", icon: '😴' },
            { value: 'confidence', label: "Self-doubt", icon: '🤔' },
            { value: 'stress', label: "Stress & burnout", icon: '😰' },
            { value: 'accountability', label: "No accountability", icon: '👥' },
            { value: 'nothing', label: "Nothing really", icon: '💪' }
        ]
    },
    {
        id: 'identity',
        category: 'identity',
        question: "Which describes you best?",
        type: 'single',
        options: [
            { value: 'general', label: "General fitness enthusiast", icon: '🙋' },
            { value: 'athlete', label: "Competitive athlete", icon: '🏅' },
            { value: 'coach', label: "Trainer or coach", icon: '📋' }
        ]
    }
]

const Onboarding = ({ user, onComplete }) => {
    const [currentIndex, setCurrentIndex] = useState(0)
    const [answers, setAnswers] = useState({})
    const [isCompleting, setIsCompleting] = useState(false)
    const [persona, setPersona] = useState(null)
    const [xp, setXp] = useState(100)

    const currentQuestion = QUESTIONS[currentIndex]
    const progress = ((currentIndex) / QUESTIONS.length) * 100
    const isComplete = currentIndex >= QUESTIONS.length

    const handleSelect = (value) => {
        const question = QUESTIONS[currentIndex]

        if (question.type === 'multi') {
            const current = answers[question.id] || []
            const updated = current.includes(value)
                ? current.filter(v => v !== value)
                : [...current, value]
            setAnswers({ ...answers, [question.id]: updated })
        } else {
            setAnswers({ ...answers, [question.id]: value })
            // XP Burst
            setXp(prev => prev + 150)

            // Auto-advance
            setTimeout(() => {
                handleNext()
            }, 300)
        }
    }

    const handleNext = () => {
        if (currentIndex < QUESTIONS.length - 1) {
            setCurrentIndex(currentIndex + 1)
        } else {
            finishOnboarding()
        }
    }

    const finishOnboarding = async () => {
        setIsCompleting(true)

        // Determine persona
        let detectedPersona = 'fitness_enthusiast'
        let themeColor = 'var(--color-primary-dark)'

        if (answers.identity === 'coach') {
            detectedPersona = 'coach'
            themeColor = '#4c1d95' // Deep Violet
        } else if (answers.identity === 'athlete' ||
            answers.experience === 'expert' ||
            (answers.experience === 'advanced' && answers.goal === 'performance')) {
            detectedPersona = 'athlete'
            themeColor = '#06b6d4' // Cyan
        }

        setPersona(detectedPersona)

        // API Call Simulation
        /* 
        try {
            await fetch('http://localhost:5000/api/users/onboarding', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...answers, persona: detectedPersona })
            })
        } catch (e) { console.error('Onboarding sync failed', e) }
        */

        // Small delay for reveal animation
        await new Promise(resolve => setTimeout(resolve, 2500))

        onComplete({
            ...answers,
            persona: detectedPersona,
            onboardedAt: new Date().toISOString()
        })
    }

    const isOptionSelected = (value) => {
        const answer = answers[currentQuestion?.id]
        if (Array.isArray(answer)) {
            return answer.includes(value)
        }
        return answer === value
    }

    const canProceed = () => {
        if (!currentQuestion) return false
        const answer = answers[currentQuestion.id]
        if (currentQuestion.type === 'multi') {
            return Array.isArray(answer) && answer.length > 0
        }
        return true
    }

    if (isCompleting) {
        return (
            <div className="onboarding-container result-view" data-persona={persona}>
                <motion.div
                    className="persona-reveal"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <motion.div
                        className="xp-badge"
                        initial={{ y: -50, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.5 }}
                    >
                        <Trophy size={24} className="text-yellow-400" />
                        <span>+{xp} XP Earned</span>
                    </motion.div>

                    <h2 className="reveal-title">Analysis Complete</h2>
                    <div className="persona-card">
                        <div className="persona-icon">
                            {persona === 'coach' ? '📋' : persona === 'athlete' ? '⚡' : '🔥'}
                        </div>
                        <h3 className="persona-name">
                            {persona === 'coach' ? 'The Coach' : persona === 'athlete' ? 'The Athlete' : 'Fitness Enthusiast'}
                        </h3>
                        <p className="persona-desc">
                            {persona === 'coach'
                                ? 'You lead by example. Metric-driven and structured.'
                                : persona === 'athlete'
                                    ? 'Performance is your language. You push limits.'
                                    : 'Consistent, balanced, and ready to evolve.'}
                        </p>
                    </div>

                    <motion.button
                        className="enter-app-btn"
                        onClick={() => onComplete({ ...answers, persona })}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.5 }}
                    >
                        Enter Morph V2 <ArrowRight size={20} />
                    </motion.button>
                </motion.div>
            </div>
        )
    }

    return (
        <div className="onboarding-container">
            {/* Gamified Header */}
            <header className="onboarding-header">
                <div className="level-indicator">
                    <span className="level-label">Level 1</span>
                    <div className="xp-bar-container">
                        <motion.div
                            className="xp-bar"
                            initial={{ width: 0 }}
                            animate={{ width: `${(currentIndex / QUESTIONS.length) * 100}%` }}
                        />
                    </div>
                </div>
                <div className="streak-badge">
                    🔥 1
                </div>
            </header>

            {/* Card Stack */}
            <div className="card-stack">
                <AnimatePresence mode="popLayout">
                    <motion.div
                        key={currentQuestion.id}
                        className="question-card stacked"
                        initial={{ opacity: 0, x: 100, rotate: 5 }}
                        animate={{ opacity: 1, x: 0, rotate: 0 }}
                        exit={{ opacity: 0, x: -100, rotate: -5 }}
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    >
                        <div className="question-content">
                            <span className="question-cat">{currentQuestion.category}</span>
                            <h2 className="question-text">{currentQuestion.question}</h2>
                            {currentQuestion.subtitle && <p className="question-sub">{currentQuestion.subtitle}</p>}

                            <div className={`options-list ${currentQuestion.type === 'multi' ? 'grid-2' : ''}`}>
                                {currentQuestion.options.map((option, idx) => (
                                    <motion.button
                                        key={option.value}
                                        className={`option-btn ${isOptionSelected(option.value) ? 'selected' : ''}`}
                                        onClick={() => handleSelect(option.value)}
                                        whileTap={{ scale: 0.98 }}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: idx * 0.05 }}
                                    >
                                        <span className="opt-icon">{option.icon || '•'}</span>
                                        <span className="opt-label">{option.label}</span>
                                        {isOptionSelected(option.value) && <Check size={16} className="opt-check" />}
                                    </motion.button>
                                ))}
                            </div>
                        </div>

                        {currentQuestion.type === 'multi' && (
                            <div className="card-footer">
                                <button
                                    className="continue-btn"
                                    onClick={handleNext}
                                    disabled={!canProceed()}
                                >
                                    Confirm Selection
                                </button>
                            </div>
                        )}
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    )
}

export default Onboarding
