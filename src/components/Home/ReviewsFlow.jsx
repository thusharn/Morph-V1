import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import './ReviewsFlow.css'

// Mock reviews data - real user testimonials style
const REVIEWS = [
    {
        id: 1,
        name: 'Alex M.',
        avatar: 'https://i.pravatar.cc/150?img=11',
        text: "Finally found consistency. 12 weeks in, down 20 lbs and actually enjoying the process.",
        highlight: '12 weeks',
    },
    {
        id: 2,
        name: 'Jordan K.',
        avatar: 'https://i.pravatar.cc/150?img=12',
        text: "The AI programming adapts to my schedule. No more skipped workouts.",
        highlight: 'adapts',
    },
    {
        id: 3,
        name: 'Sam R.',
        avatar: 'https://i.pravatar.cc/150?img=13',
        text: "Recovered from a shoulder injury properly. The rehab guidance was exactly what I needed.",
        highlight: 'recovered',
    },
    {
        id: 4,
        name: 'Taylor L.',
        avatar: 'https://i.pravatar.cc/150?img=14',
        text: "Sleep improved, stress down, PRs up. Everything is connected now.",
        highlight: 'connected',
    },
    {
        id: 5,
        name: 'Morgan D.',
        avatar: 'https://i.pravatar.cc/150?img=15',
        text: "As a coach, this helps me manage 30+ clients seamlessly. Game changer.",
        highlight: 'coach',
    },
    {
        id: 6,
        name: 'Riley P.',
        avatar: 'https://i.pravatar.cc/150?img=16',
        text: "The nutrition tracking is effortless. No more guessing macros.",
        highlight: 'effortless',
    },
]

const ReviewsFlow = () => {
    const scrollRef = useRef(null)

    // Auto-scroll effect
    useEffect(() => {
        const container = scrollRef.current
        if (!container) return

        let animationId
        let scrollPos = 0
        const scrollSpeed = 0.5 // pixels per frame

        const animate = () => {
            scrollPos += scrollSpeed
            if (scrollPos >= container.scrollWidth / 2) {
                scrollPos = 0
            }
            container.scrollLeft = scrollPos
            animationId = requestAnimationFrame(animate)
        }

        animationId = requestAnimationFrame(animate)

        // Pause on hover
        const handleMouseEnter = () => cancelAnimationFrame(animationId)
        const handleMouseLeave = () => { animationId = requestAnimationFrame(animate) }

        container.addEventListener('mouseenter', handleMouseEnter)
        container.addEventListener('mouseleave', handleMouseLeave)
        container.addEventListener('touchstart', handleMouseEnter)
        container.addEventListener('touchend', handleMouseLeave)

        return () => {
            cancelAnimationFrame(animationId)
            container.removeEventListener('mouseenter', handleMouseEnter)
            container.removeEventListener('mouseleave', handleMouseLeave)
            container.removeEventListener('touchstart', handleMouseEnter)
            container.removeEventListener('touchend', handleMouseLeave)
        }
    }, [])

    // Duplicate reviews for infinite scroll effect
    const duplicatedReviews = [...REVIEWS, ...REVIEWS]

    return (
        <div className="reviews-container">
            <div className="reviews-header">
                <span className="reviews-label">Community Results</span>
            </div>
            <div
                className="reviews-scroll no-scrollbar"
                ref={scrollRef}
            >
                {duplicatedReviews.map((review, index) => (
                    <motion.div
                        key={`${review.id}-${index}`}
                        className="review-card"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: (index % REVIEWS.length) * 0.05, duration: 0.4 }}
                    >
                        <div className="review-header">
                            <img
                                src={review.avatar}
                                alt={review.name}
                                className="review-avatar"
                            />
                            <span className="review-name">{review.name}</span>
                        </div>
                        <p className="review-text">{review.text}</p>
                    </motion.div>
                ))}
            </div>
        </div>
    )
}

export default ReviewsFlow
