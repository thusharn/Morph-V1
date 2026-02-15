import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
    MessageCircle,
    Search,
    Plus,
    Image,
    Video,
    Mic,
    Phone,
    VideoIcon,
    FileText,
    Send,
    ChevronRight,
    Users,
    MoreVertical
} from 'lucide-react'
import './ChatPage.css'

// Mock conversations
const CONVERSATIONS = [
    {
        id: 1,
        type: 'direct',
        name: 'Alex Chen',
        avatar: 'https://i.pravatar.cc/150?img=11',
        lastMessage: "That's a great PR! Let's catch up tomorrow about the program",
        time: '2m',
        unread: 2,
        online: true
    },
    {
        id: 2,
        type: 'group',
        name: 'Morning Crew 🌅',
        avatar: null,
        members: 8,
        lastMessage: 'Jordan: Crushed the 5am session today',
        time: '15m',
        unread: 5,
        online: false
    },
    {
        id: 3,
        type: 'direct',
        name: 'Coach Taylor',
        avatar: 'https://i.pravatar.cc/150?img=14',
        lastMessage: 'Your form looks much better. Keep it up!',
        time: '1h',
        unread: 0,
        online: true
    },
    {
        id: 4,
        type: 'group',
        name: 'Nutrition Support',
        avatar: null,
        members: 24,
        lastMessage: 'Sam: Anyone got good high-protein meal prep ideas?',
        time: '2h',
        unread: 0,
        online: false
    },
    {
        id: 5,
        type: 'direct',
        name: 'Jordan Lee',
        avatar: 'https://i.pravatar.cc/150?img=12',
        lastMessage: 'Thanks for the tips on the squat form!',
        time: '1d',
        unread: 0,
        online: false
    }
]

const ChatPage = ({ user }) => {
    const [searchQuery, setSearchQuery] = useState('')
    const [selectedChat, setSelectedChat] = useState(null)

    const filteredConversations = CONVERSATIONS.filter(conv =>
        conv.name.toLowerCase().includes(searchQuery.toLowerCase())
    )

    return (
        <div className="chat-page">
            {/* Header */}
            <header className="chat-header">
                <div className="chat-title-area">
                    <MessageCircle size={20} className="chat-icon" />
                    <h1>Chat</h1>
                </div>
                <motion.button
                    className="new-chat-btn"
                    whileTap={{ scale: 0.95 }}
                >
                    <Plus size={20} />
                </motion.button>
            </header>

            {/* Search */}
            <div className="chat-search">
                <Search size={18} className="search-icon" />
                <input
                    type="text"
                    placeholder="Search conversations..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>

            {/* Quick actions */}
            <div className="chat-actions">
                <motion.button className="action-pill" whileTap={{ scale: 0.95 }}>
                    <Image size={16} />
                    <span>Photo</span>
                </motion.button>
                <motion.button className="action-pill" whileTap={{ scale: 0.95 }}>
                    <Video size={16} />
                    <span>Video</span>
                </motion.button>
                <motion.button className="action-pill" whileTap={{ scale: 0.95 }}>
                    <Mic size={16} />
                    <span>Voice</span>
                </motion.button>
                <motion.button className="action-pill" whileTap={{ scale: 0.95 }}>
                    <Phone size={16} />
                    <span>Call</span>
                </motion.button>
                <motion.button className="action-pill" whileTap={{ scale: 0.95 }}>
                    <FileText size={16} />
                    <span>File</span>
                </motion.button>
            </div>

            {/* Conversations list */}
            <div className="conversations-list">
                {filteredConversations.map((conv, index) => (
                    <motion.button
                        key={conv.id}
                        className="conversation-item"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        whileTap={{ scale: 0.99 }}
                        onClick={() => setSelectedChat(conv)}
                    >
                        <div className="conv-avatar-wrapper">
                            {conv.type === 'group' ? (
                                <div className="group-avatar">
                                    <Users size={18} />
                                </div>
                            ) : (
                                <img src={conv.avatar} alt={conv.name} className="conv-avatar" />
                            )}
                            {conv.online && <span className="online-indicator" />}
                        </div>

                        <div className="conv-content">
                            <div className="conv-header">
                                <span className="conv-name">{conv.name}</span>
                                <span className="conv-time">{conv.time}</span>
                            </div>
                            <div className="conv-preview">
                                <span className="conv-message">{conv.lastMessage}</span>
                                {conv.unread > 0 && (
                                    <span className="unread-badge">{conv.unread}</span>
                                )}
                            </div>
                        </div>

                        <ChevronRight size={16} className="conv-arrow" />
                    </motion.button>
                ))}
            </div>

            {/* Selected chat modal (simplified) */}
            <AnimatePresence>
                {selectedChat && (
                    <motion.div
                        className="chat-modal"
                        initial={{ opacity: 0, y: '100%' }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                    >
                        <div className="chat-modal-header">
                            <motion.button
                                className="close-chat"
                                onClick={() => setSelectedChat(null)}
                                whileTap={{ scale: 0.95 }}
                            >
                                ←
                            </motion.button>
                            <div className="modal-user">
                                {selectedChat.type === 'group' ? (
                                    <div className="group-avatar small">
                                        <Users size={14} />
                                    </div>
                                ) : (
                                    <img src={selectedChat.avatar} alt={selectedChat.name} className="modal-avatar" />
                                )}
                                <div className="modal-user-info">
                                    <span className="modal-name">{selectedChat.name}</span>
                                    <span className="modal-status">
                                        {selectedChat.type === 'group'
                                            ? `${selectedChat.members} members`
                                            : selectedChat.online ? 'Online' : 'Offline'}
                                    </span>
                                </div>
                            </div>
                            <div className="modal-actions">
                                <motion.button whileTap={{ scale: 0.9 }}><Phone size={18} /></motion.button>
                                <motion.button whileTap={{ scale: 0.9 }}><VideoIcon size={18} /></motion.button>
                                <motion.button whileTap={{ scale: 0.9 }}><MoreVertical size={18} /></motion.button>
                            </div>
                        </div>

                        <div className="chat-modal-messages">
                            <div className="empty-chat">
                                <MessageCircle size={32} />
                                <p>Start a conversation</p>
                            </div>
                        </div>

                        <div className="chat-modal-input">
                            <motion.button className="attach-btn" whileTap={{ scale: 0.9 }}>
                                <Plus size={20} />
                            </motion.button>
                            <input type="text" placeholder="Type a message..." />
                            <motion.button className="voice-btn" whileTap={{ scale: 0.9 }}>
                                <Mic size={20} />
                            </motion.button>
                            <motion.button className="send-chat-btn" whileTap={{ scale: 0.9 }}>
                                <Send size={18} />
                            </motion.button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}

export default ChatPage
