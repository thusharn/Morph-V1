import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, Image as ImageIcon, Video, Paperclip, MoreVertical, Search, Phone, Video as VideoIcon, Mic, FileText, X, ChevronRight } from 'lucide-react'
import './Chat.css'

const Chat = () => {
    // Load state from localStorage or default
    const [activeChat, setActiveChat] = useState(() => {
        const saved = localStorage.getItem('morph_active_chat')
        return saved ? saved : null
    })

    // Default messages
    const defaultMessages = {
        'c1': [{ id: 1, sender: 'them', text: 'Hey! Ready for the new block?', time: '9:00 AM', type: 'text' }],
        'c2': [{ id: 2, sender: 'them', text: 'How is the knee feeling?', time: 'Yesterday', type: 'text' }]
    }

    const [messages, setMessages] = useState(() => {
        const saved = localStorage.getItem('morph_chat_history')
        return saved ? JSON.parse(saved) : defaultMessages
    })

    const [input, setInput] = useState('')
    const [isInCall, setIsInCall] = useState(false) // 'video' | 'audio' | false

    // Save to localStorage whenever state changes
    useEffect(() => {
        localStorage.setItem('morph_chat_history', JSON.stringify(messages))
    }, [messages])

    useEffect(() => {
        if (activeChat) localStorage.setItem('morph_active_chat', activeChat)
        else localStorage.removeItem('morph_active_chat')
    }, [activeChat])

    // Mock Contacts
    const contacts = [
        { id: 'c1', name: 'Coach Mike', avatar: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=100&auto=format&fit=crop&q=60', status: 'online', lastMsg: messages['c1']?.slice(-1)[0]?.text || 'Start new chat' },
        { id: 'c2', name: 'Dr. Sarah', avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=100&auto=format&fit=crop&q=60', status: 'offline', lastMsg: messages['c2']?.slice(-1)[0]?.text || 'Start new chat' },
        { id: 'c3', name: 'Training Group', avatar: '', status: 'active', lastMsg: messages['c3']?.slice(-1)[0]?.text || 'Start new chat', isGroup: true }
    ]

    const handleSend = (text = input, type = 'text', media = null) => {
        if (!text.trim() && type === 'text') return

        const newMsg = {
            id: Date.now(),
            sender: 'me',
            text: text,
            type: type,
            media: media,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            status: 'sent'
        }

        setMessages(prev => ({
            ...prev,
            [activeChat]: [...(prev[activeChat] || []), newMsg]
        }))
        setInput('')

        // Simulate reply
        if (activeChat === 'c1') {
            setTimeout(() => {
                const reply = {
                    id: Date.now() + 1,
                    sender: 'them',
                    text: 'Got it. Looks good!',
                    type: 'text',
                    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                }
                setMessages(prev => ({ ...prev, [activeChat]: [...(prev[activeChat] || []), newMsg, reply] }))
            }, 2000)
        }
    }

    return (
        <div className="chat-module">
            {activeChat ? (
                <ChatWindow
                    contact={contacts.find(c => c.id === activeChat)}
                    messages={messages[activeChat] || []}
                    onBack={() => setActiveChat(null)}
                    onSend={handleSend}
                    input={input}
                    setInput={setInput}
                    onCall={(type) => setIsInCall(type)}
                />
            ) : (
                <ChatList
                    contacts={contacts}
                    onSelect={setActiveChat}
                />
            )}

            <AnimatePresence>
                {isInCall && (
                    <CallOverlay
                        type={isInCall}
                        contact={contacts.find(c => c.id === activeChat)}
                        onEnd={() => setIsInCall(false)}
                    />
                )}
            </AnimatePresence>
        </div>
    )
}

const ChatList = ({ contacts, onSelect }) => (
    <motion.div className="chat-list-view" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <header className="chat-header-main">
            <h1>Messages</h1>
            <div className="chat-actions">
                <button className="icon-btn"><Search size={20} /></button>
            </div>
        </header>

        <div className="contacts-list">
            {contacts.map(contact => (
                <button key={contact.id} className="contact-item" onClick={() => onSelect(contact.id)}>
                    <div className="contact-avatar">
                        {contact.avatar ? <img src={contact.avatar} alt={contact.name} /> : <div className="avatar-placeholder">{contact.name[0]}</div>}
                        {contact.status === 'online' && <div className="status-dot" />}
                    </div>
                    <div className="contact-info">
                        <div className="contact-top">
                            <h3>{contact.name}</h3>
                            <span className="msg-time">10:30 AM</span>
                        </div>
                        <p className="last-msg">{contact.lastMsg}</p>
                    </div>
                </button>
            ))}
        </div>
    </motion.div>
)

const ChatWindow = ({ contact, messages, onBack, onSend, input, setInput, onCall }) => {
    const scrollRef = useRef(null)
    const [showAttach, setShowAttach] = useState(false)

    useEffect(() => {
        if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }, [messages])

    const handleFileUpload = (type) => {
        const fileName = type === 'pdf' ? 'Training_Plan.pdf' : (type === 'excel' ? 'Macros_v2.xlsx' : 'Video_Log.mp4');
        onSend(fileName, 'file', type);
        setShowAttach(false);
    }

    return (
        <motion.div className="chat-window">
            <header className="chat-header-window">
                <button className="back-btn" onClick={onBack}>
                    <ChevronRight className="rotate-180" size={24} />
                </button>
                <div className="chat-header-info">
                    <h3>{contact?.name || 'User'}</h3>
                    <span className="status-text">{contact?.status}</span>
                </div>
                <div className="chat-actions">
                    <button className="icon-btn" onClick={() => onCall('audio')}><Phone size={20} /></button>
                    <button className="icon-btn" onClick={() => onCall('video')}><VideoIcon size={20} /></button>
                </div>
            </header>

            <div className="messages-area" ref={scrollRef}>
                {messages.map(msg => (
                    <div key={msg.id} className={`message-bubble ${msg.sender === 'me' ? 'me' : 'them'} ${msg.type}`}>
                        {msg.type === 'text' && <p>{msg.text}</p>}
                        {msg.type === 'file' && (
                            <div className="file-attachment">
                                <FileText size={20} />
                                <span>{msg.text}</span>
                            </div>
                        )}
                        <span className="msg-meta">{msg.time}</span>
                    </div>
                ))}
            </div>

            <div className="chat-input-area">
                <div className="relative">
                    <button className="attach-btn" onClick={() => setShowAttach(!showAttach)}><MoreVertical size={20} /></button>
                    <AnimatePresence>
                        {showAttach && (
                            <motion.div className="attach-menu" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}>
                                <button onClick={() => handleFileUpload('image')}><ImageIcon size={18} /> Photos</button>
                                <button onClick={() => handleFileUpload('video')}><Video size={18} /> Video</button>
                                <button onClick={() => handleFileUpload('pdf')}><FileText size={18} /> Document</button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                <div className="chat-input-wrapper">
                    <input
                        type="text"
                        placeholder="Type a message..."
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && onSend()}
                    />
                    <button className="mic-btn"><Mic size={18} /></button>
                </div>
                <button className="send-msg-btn" onClick={() => onSend()}>
                    <Send size={20} />
                </button>
            </div>
        </motion.div>
    )
}

const CallOverlay = ({ type, contact, onEnd }) => (
    <motion.div className="call-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
        <div className="call-content">
            <div className="call-avatar">
                {contact?.avatar ? <img src={contact.avatar} alt={contact.name} /> : <div className="avatar-placeholder-lg">{contact?.name?.[0]}</div>}
            </div>
            <h2>{contact?.name}</h2>
            <p>{type === 'video' ? 'Video Calling...' : 'Calling...'}</p>

            <div className="call-actions">
                <button className="call-btn mute"><Mic size={24} /></button>
                <button className="call-btn end" onClick={onEnd}><Phone size={32} style={{ transform: 'rotate(135deg)' }} /></button>
                {type === 'video' && <button className="call-btn camera"><VideoIcon size={24} /></button>}
            </div>
        </div>
    </motion.div>
)

export default Chat
