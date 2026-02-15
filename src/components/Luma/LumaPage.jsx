import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, Sparkles, Dumbbell, Moon, Activity, Brain, Calendar } from 'lucide-react'
import './LumaPage.css'

const PROMPT_CARDS = [
    {
        id: 1,
        icon: Dumbbell,
        text: "Build me a custom workout and diet based on my calendar",
        color: '#4A9EFF'
    },
    {
        id: 2,
        icon: Moon,
        text: "Create a recovery plan for the next 7 days",
        color: '#A78BFA'
    },
    {
        id: 3,
        icon: Activity,
        text: "Fix my sleep and training schedule",
        color: '#34C759'
    },
    {
        id: 4,
        icon: Brain,
        text: "Suggest mobility work for my weak areas",
        color: '#FF6B6B'
    },
    {
        id: 5,
        icon: Calendar,
        text: "Plan my week for peak performance",
        color: '#F5A623'
    }
]

const LumaPage = ({ user }) => {
    const [inputValue, setInputValue] = useState('')
    const [messages, setMessages] = useState([])
    const [isTyping, setIsTyping] = useState(false)

    const handleSend = async (text) => {
        const messageText = text || inputValue.trim()
        if (!messageText) return

        // Add user message
        const userMessage = { id: Date.now(), role: 'user', content: messageText }
        setMessages(prev => [...prev, userMessage])
        setInputValue('')
        setIsTyping(true)

        // Simulate AI response
        await new Promise(resolve => setTimeout(resolve, 1500))

        const aiResponse = {
            id: Date.now() + 1,
            role: 'assistant',
            content: `I understand you want to "${messageText.toLowerCase()}". Let me analyze your profile and create a personalized plan for you.\n\nBased on your goals and current activity level, I'll prepare a structured approach that fits your schedule. Give me a moment to optimize this for you...`
        }

        setMessages(prev => [...prev, aiResponse])
        setIsTyping(false)
    }

    const handlePromptClick = (prompt) => {
        handleSend(prompt.text)
    }

    return (
        <div className="luma-page">
            {/* Header */}
            <header className="luma-header">
                <div className="luma-brand">
                    <div className="luma-icon">
                        <Sparkles size={20} />
                    </div>
                    <div className="luma-title">
                        <h1>Luma</h1>
                        <span className="luma-status">Your AI wellness guide</span>
                    </div>
                </div>
            </header>

            {/* Messages area */}
            <div className="luma-messages">
                <AnimatePresence>
                    {messages.length === 0 ? (
                        <motion.div
                            className="luma-welcome"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                        >
                            <div className="welcome-icon">
                                <Sparkles size={32} />
                            </div>
                            <h2>How can I help you today?</h2>
                            <p>I can help with workouts, nutrition, recovery, and performance optimization.</p>

                            {/* Floating prompt cards */}
                            <div className="prompt-cards">
                                {PROMPT_CARDS.map((prompt, index) => {
                                    const Icon = prompt.icon
                                    return (
                                        <motion.button
                                            key={prompt.id}
                                            className="prompt-card"
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: index * 0.08 }}
                                            whileHover={{ scale: 1.02, y: -2 }}
                                            whileTap={{ scale: 0.98 }}
                                            onClick={() => handlePromptClick(prompt)}
                                        >
                                            <div
                                                className="prompt-icon"
                                                style={{ background: `${prompt.color}15`, color: prompt.color }}
                                            >
                                                <Icon size={18} />
                                            </div>
                                            <span className="prompt-text">{prompt.text}</span>
                                        </motion.button>
                                    )
                                })}
                            </div>
                        </motion.div>
                    ) : (
                        <div className="messages-list">
                            {messages.map((message, index) => (
                                <motion.div
                                    key={message.id}
                                    className={`message ${message.role}`}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    {message.role === 'assistant' && (
                                        <div className="message-avatar">
                                            <Sparkles size={14} />
                                        </div>
                                    )}
                                    <div className="message-bubble">
                                        <p>{message.content}</p>
                                    </div>
                                </motion.div>
                            ))}

                            {isTyping && (
                                <motion.div
                                    className="message assistant"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                >
                                    <div className="message-avatar">
                                        <Sparkles size={14} />
                                    </div>
                                    <div className="message-bubble typing">
                                        <span className="typing-dot" />
                                        <span className="typing-dot" />
                                        <span className="typing-dot" />
                                    </div>
                                </motion.div>
                            )}
                        </div>
                    )}
                </AnimatePresence>
            </div>

            {/* Input area */}
            <div className="luma-input-area">
                <div className="input-container">
                    <input
                        type="text"
                        className="luma-input"
                        placeholder="Ask a question..."
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                    />
                    <motion.button
                        className={`send-btn ${inputValue.trim() ? 'active' : ''}`}
                        onClick={() => handleSend()}
                        disabled={!inputValue.trim()}
                        whileTap={{ scale: 0.9 }}
                    >
                        <Send size={18} />
                    </motion.button>
                </div>
            </div>
        </div>
    )
}

export default LumaPage
