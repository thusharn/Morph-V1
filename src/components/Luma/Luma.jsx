import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, Cpu, Sparkles, User, Dumbbell, Apple, AlertCircle, Calendar } from 'lucide-react'
import './Luma.css'

const SUGGESTIONS = [
    { id: 'workout', label: "Build me a workout for this week", icon: Dumbbell },
    { id: 'diet', label: "Create a fat loss meal plan", icon: Apple },
    { id: 'pain', label: "Fix my shoulder pain", icon: AlertCircle },
    { id: 'schedule', label: "Plan my training around my calendar", icon: Calendar }
]

const Luma = () => {
    const [messages, setMessages] = useState([
        { id: 1, role: 'ai', content: "Systems online. I am Luma. How can I optimize your performance today?" }
    ])
    const [input, setInput] = useState('')
    const [isTyping, setIsTyping] = useState(false)
    const scrollRef = useRef(null)

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight
        }
    }, [messages, isTyping])

    const handleSend = async (text = input) => {
        if (!text.trim()) return

        const userMsg = { id: Date.now(), role: 'user', content: text }
        setMessages(prev => [...prev, userMsg])
        setInput('')
        setIsTyping(true)

        // Simulate AI processing
        setTimeout(() => {
            const aiResponse = generateMockResponse(text)
            setMessages(prev => [...prev, { id: Date.now() + 1, role: 'ai', ...aiResponse }])
            setIsTyping(false)
        }, 1500)
    }

    return (
        <div className="luma-container">
            {/* Cinematic Header */}
            <header className="luma-header">
                <div className="neon-line"></div>
                <div className="luma-title-wrapper">
                    <Cpu className="luma-icon-spin" size={24} />
                    <h1 className="luma-title">LUMA AI</h1>
                </div>
                <div className="neon-line"></div>
            </header>

            {/* Chat Viewport */}
            <div className="chat-viewport" ref={scrollRef}>
                <AnimatePresence>
                    {messages.map(msg => (
                        <motion.div
                            key={msg.id}
                            className={`message-row ${msg.role === 'user' ? 'user-row' : 'ai-row'}`}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            <div className="message-avatar">
                                {msg.role === 'ai' ? <Cpu size={20} /> : <User size={20} />}
                            </div>
                            <div className="message-bubble">
                                {msg.type === 'structured' ? (
                                    <StructuredResponse data={msg.data} type={msg.responseType} />
                                ) : (
                                    <p>{msg.content}</p>
                                )}
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>

                {isTyping && (
                    <motion.div
                        className="message-row ai-row"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                    >
                        <div className="message-avatar"><Cpu size={20} /></div>
                        <div className="typing-indicator">
                            <span></span><span></span><span></span>
                        </div>
                    </motion.div>
                )}

                {/* Floating Suggestions (Only show if few messages) */}
                {messages.length < 3 && !isTyping && (
                    <motion.div
                        className="suggestion-chips"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                    >
                        {SUGGESTIONS.map(s => (
                            <button key={s.id} className="chip" onClick={() => handleSend(s.label)}>
                                <s.icon size={14} />
                                <span>{s.label}</span>
                            </button>
                        ))}
                    </motion.div>
                )}
            </div>

            {/* Input Area */}
            <div className="input-area">
                <div className="input-wrapper">
                    <input
                        type="text"
                        placeholder="Ask Luma..."
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    />
                    <button className="send-btn" onClick={() => handleSend()}>
                        <Send size={20} />
                    </button>
                </div>
            </div>

            {/* Background Atmosphere */}
            <div className="luma-bg-glow"></div>
        </div>
    )
}

// Mock Response Generator for Demo
const generateMockResponse = (input) => {
    const text = input.toLowerCase()

    if (text.includes('workout') || text.includes('plan') || text.includes('train')) {
        return {
            type: 'structured',
            responseType: 'workout',
            content: "Here is a suggested workout based on your recovery score.",
            data: {
                title: "Hypertrophy Push A",
                focus: "Chest, Shoulders, Triceps",
                duration: "65 min",
                exercises: [
                    "Barbell Bench Press (3x8)",
                    "Incline DB Press (3x10)",
                    "Lateral Raises (4x15)"
                ]
            }
        }
    }

    if (text.includes('meal') || text.includes('diet') || text.includes('eat') || text.includes('fat loss')) {
        return {
            type: 'structured',
            responseType: 'nutrition',
            content: "Here is a high-protein meal suggestion.",
            data: {
                title: "Grilled Lemon Chicken Bowl",
                macros: { p: "45g", c: "30g", f: "12g" },
                cals: 420
            }
        }
    }

    if (text.includes('pain') || text.includes('hurt') || text.includes('shoulder')) {
        return {
            type: 'structured',
            responseType: 'rehab',
            content: "Shoulder pain is common. Try this protocol.",
            data: {
                title: "Rotator Cuff Relief",
                duration: "12 min",
                steps: ["Band Pull Aparts", "Face Pulls", "Wall Slides"]
            }
        }
    }

    return {
        type: 'text',
        content: "I am analyzing your biometrics. Your recovery score is 88%. You are primed for high-intensity training today."
    }
}

const StructuredResponse = ({ data, type }) => {
    if (type === 'workout') {
        return (
            <div className="struct-card workout-card">
                <div className="struct-header">
                    <Dumbbell size={18} />
                    <span>Recommended Workout</span>
                </div>
                <h3>{data.title}</h3>
                <p className="struct-meta">{data.focus} • {data.duration}</p>
                <ul className="struct-list">
                    {data.exercises.map((ex, i) => <li key={i}>{ex}</li>)}
                </ul>
                <button className="struct-action" onClick={() => alert('Workout Started!')}>Start Session</button>
            </div>
        )
    }

    if (type === 'nutrition') {
        return (
            <div className="struct-card nutrition-card">
                <div className="struct-header">
                    <Apple size={18} />
                    <span>Meal Suggestion</span>
                </div>
                <h3>{data.title}</h3>
                <div className="macros-grid">
                    <div className="macro-item">
                        <span className="macro-val">{data.macros.p}</span>
                        <span className="macro-label">Protein</span>
                    </div>
                    <div className="macro-item">
                        <span className="macro-val">{data.macros.c}</span>
                        <span className="macro-label">Carb</span>
                    </div>
                    <div className="macro-item">
                        <span className="macro-val">{data.macros.f}</span>
                        <span className="macro-label">Fat</span>
                    </div>
                </div>
                <button className="struct-action" onClick={() => alert('Meal Logged to Tracker')}>Log Meal</button>
            </div>
        )
    }

    if (type === 'rehab') {
        return (
            <div className="struct-card rehab-card">
                <div className="struct-header">
                    <AlertCircle size={18} />
                    <span>Rehab Protocol</span>
                </div>
                <h3>{data.title}</h3>
                <p className="struct-meta">{data.duration} • Mobility Flow</p>
                <ul className="struct-list">
                    {data.steps.map((s, i) => <li key={i}>{s}</li>)}
                </ul>
                <button className="struct-action">Start Protocol</button>
            </div>
        )
    }
    return null
}

export default Luma
