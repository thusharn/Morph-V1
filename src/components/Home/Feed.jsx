import { useState } from 'react'
import { motion } from 'framer-motion'
import { Heart, MessageCircle, Bookmark, MoreHorizontal } from 'lucide-react'
import './Feed.css'

// Mock feed data
const POSTS = [
    {
        id: 1,
        author: {
            name: 'Jordan Lee',
            avatar: 'https://i.pravatar.cc/150?img=12',
            badge: 'Coach'
        },
        content: "Just wrapped up an 8-week transformation with a client. Went from struggling with 135lb squat to hitting 225lb for reps. The key wasn't just programming—it was building consistency one day at a time. 🔥",
        image: null,
        likes: 247,
        comments: 34,
        time: '2h'
    },
    {
        id: 2,
        author: {
            name: 'Sam Rodriguez',
            avatar: 'https://i.pravatar.cc/150?img=13',
            badge: null
        },
        content: "Sleep quality up 40% since I started tracking with Morph. Never realized how much late-night screen time was killing my recovery. 📱➡️📖",
        image: null,
        likes: 89,
        comments: 12,
        time: '4h'
    },
    {
        id: 3,
        author: {
            name: 'Alex Chen',
            avatar: 'https://i.pravatar.cc/150?img=11',
            badge: 'Athlete'
        },
        content: "Week 12 check-in. The nutrition guidance in here is next level. Down 18lbs while maintaining strength. Form check on these deadlifts?",
        image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400&h=300&fit=crop',
        likes: 412,
        comments: 67,
        time: '6h'
    },
    {
        id: 4,
        author: {
            name: 'Morgan Davis',
            avatar: 'https://i.pravatar.cc/150?img=14',
            badge: null
        },
        content: "First time doing mobility work consistently for 30 days. My squat depth is completely different now. Should have started years ago.",
        image: null,
        likes: 156,
        comments: 23,
        time: '8h'
    }
]

const Feed = ({ user }) => {
    const [likedPosts, setLikedPosts] = useState(new Set())
    const [savedPosts, setSavedPosts] = useState(new Set())

    const toggleLike = (postId) => {
        setLikedPosts(prev => {
            const newSet = new Set(prev)
            if (newSet.has(postId)) {
                newSet.delete(postId)
            } else {
                newSet.add(postId)
            }
            return newSet
        })
    }

    const toggleSave = (postId) => {
        setSavedPosts(prev => {
            const newSet = new Set(prev)
            if (newSet.has(postId)) {
                newSet.delete(postId)
            } else {
                newSet.add(postId)
            }
            return newSet
        })
    }

    return (
        <div className="feed">
            {POSTS.map((post, index) => (
                <motion.article
                    key={post.id}
                    className="post"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.4 }}
                >
                    {/* Post Header */}
                    <div className="post-header">
                        <div className="post-author">
                            <img
                                src={post.author.avatar}
                                alt={post.author.name}
                                className="author-avatar"
                            />
                            <div className="author-info">
                                <span className="author-name">{post.author.name}</span>
                                {post.author.badge && (
                                    <span className="author-badge">{post.author.badge}</span>
                                )}
                            </div>
                        </div>
                        <div className="post-meta">
                            <span className="post-time">{post.time}</span>
                            <button className="more-button">
                                <MoreHorizontal size={18} />
                            </button>
                        </div>
                    </div>

                    {/* Post Content */}
                    <div className="post-content">
                        <p>{post.content}</p>
                        {post.image && (
                            <img
                                src={post.image}
                                alt="Post image"
                                className="post-image"
                            />
                        )}
                    </div>

                    {/* Post Actions */}
                    <div className="post-actions">
                        <motion.button
                            className={`action-button ${likedPosts.has(post.id) ? 'liked' : ''}`}
                            onClick={() => toggleLike(post.id)}
                            whileTap={{ scale: 0.9 }}
                        >
                            <Heart
                                size={20}
                                fill={likedPosts.has(post.id) ? 'var(--color-error)' : 'none'}
                            />
                            <span>{likedPosts.has(post.id) ? post.likes + 1 : post.likes}</span>
                        </motion.button>

                        <motion.button
                            className="action-button"
                            whileTap={{ scale: 0.9 }}
                        >
                            <MessageCircle size={20} />
                            <span>{post.comments}</span>
                        </motion.button>

                        <motion.button
                            className={`action-button save ${savedPosts.has(post.id) ? 'saved' : ''}`}
                            onClick={() => toggleSave(post.id)}
                            whileTap={{ scale: 0.9 }}
                        >
                            <Bookmark
                                size={20}
                                fill={savedPosts.has(post.id) ? 'var(--color-accent)' : 'none'}
                            />
                        </motion.button>
                    </div>
                </motion.article>
            ))}
        </div>
    )
}

export default Feed
