import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronRight, ChevronLeft, CheckCircle, Smartphone, Calendar, User, Dumbbell } from 'lucide-react'
import './ExerciseModule.css'

const STEPS = [
    {
        id: 'goal',
        title: "What's your primary goal?",
        options: [
            { id: 'muscle', label: 'Build Muscle', icon: Dumbbell },
            { id: 'strength', label: 'Get Stronger', icon: User },
            { id: 'fatloss', label: 'Lose Fat', icon: Smartphone }, // Fallback icon
            { id: 'mobility', label: 'Improve Mobility', icon: Calendar }
        ]
    },
    {
        id: 'days',
        title: "How many days per week?",
        options: [
            { id: '3', label: '3 Days' },
            { id: '4', label: '4 Days' },
            { id: '5', label: '5 Days' },
            { id: '6', label: '6 Days' }
        ]
    },
    {
        id: 'level',
        title: "Experience Level",
        options: [
            { id: 'beginner', label: 'Beginner (0-2 years)' },
            { id: 'intermediate', label: 'Intermediate (2-5 years)' },
            { id: 'advanced', label: 'Advanced (5+ years)' }
        ]
    }
]

const ProgramBuilder = () => {
    const [step, setStep] = useState(0)
    const [answers, setAnswers] = useState({})
    const [generatedPlan, setGeneratedPlan] = useState(null)
    const [isGenerating, setIsGenerating] = useState(false)

    const handleSelect = (optionId) => {
        setAnswers({ ...answers, [STEPS[step].id]: optionId })
    }

    const nextStep = () => {
        if (step < STEPS.length - 1) {
            setStep(step + 1)
        } else {
            generateProgram()
        }
    }

    const generateProgram = () => {
        setIsGenerating(true)
        setTimeout(() => {
            setGeneratedPlan({
                title: `${answers.goal === 'muscle' ? 'Hypertrophy' : 'Strength'} Protocol`,
                duration: '8 Weeks',
                split: `${answers.days} Day Split`,
                workouts: [
                    { name: 'Upper Power', exercises: ['Bench Press', 'Pull Ups', 'OHP'] },
                    { name: 'Lower Power', exercises: ['Squat', 'RDL', 'Lunges'] },
                    { name: 'Push Hypertrophy', exercises: ['Incline Press', 'Dips', 'Laterals'] },
                    { name: 'Pull Hypertrophy', exercises: ['Rows', 'Curls', 'Face Pulls'] }
                ]
            })
            setIsGenerating(false)
        }, 1500)
    }

    return (
        <div className="builder-container">
            {!generatedPlan ? (
                /* Wizard View */
                <motion.div
                    className="wizard-card"
                    key={step}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                >
                    {isGenerating ? (
                        <div className="generating-state">
                            <div className="spinner"></div>
                            <h3>Compiling your optimal program...</h3>
                        </div>
                    ) : (
                        <>
                            <div className="step-indicator">Step {step + 1} of {STEPS.length}</div>
                            <h2 className="step-title">{STEPS[step].title}</h2>

                            <div className="options-grid">
                                {STEPS[step].options.map(opt => (
                                    <button
                                        key={opt.id}
                                        className={`option-card ${answers[STEPS[step].id] === opt.id ? 'selected' : ''}`}
                                        onClick={() => handleSelect(opt.id)}
                                    >
                                        {opt.icon && <opt.icon size={24} className="mb-2" />}
                                        <span>{opt.label}</span>
                                        {answers[STEPS[step].id] === opt.id && <div className="check-badge"><CheckCircle size={16} /></div>}
                                    </button>
                                ))}
                            </div>

                            <div className="wizard-actions">
                                {step > 0 && (
                                    <button className="back-btn-ghost" onClick={() => setStep(step - 1)}>
                                        Back
                                    </button>
                                )}
                                <button
                                    className="next-btn-primary"
                                    onClick={nextStep}
                                    disabled={!answers[STEPS[step].id]}
                                >
                                    {step === STEPS.length - 1 ? 'Generate Program' : 'Next'}
                                </button>
                            </div>
                        </>
                    )}
                </motion.div>
            ) : (
                /* Result View */
                <motion.div
                    className="plan-result"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                >
                    <div className="result-header">
                        <h2>{generatedPlan.title}</h2>
                        <p>{generatedPlan.duration} • {generatedPlan.split}</p>
                    </div>

                    <div className="plan-preview">
                        {generatedPlan.workouts.map((w, i) => (
                            <div key={i} className="preview-day">
                                <h4>{w.name}</h4>
                                <ul>
                                    {w.exercises.map(e => <li key={e}>{e}</li>)}
                                </ul>
                            </div>
                        ))}
                    </div>

                    <button className="save-program-btn" onClick={() => alert('Program Saved to Library!')}>
                        Save to Library
                    </button>
                    <button className="reset-btn" onClick={() => { setGeneratedPlan(null); setStep(0); setAnswers({}); }}>
                        Start Over
                    </button>
                </motion.div>
            )}
        </div>
    )
}

export default ProgramBuilder
