import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './EntryAnimation.css'

// SVG path data for body silhouettes
const BODY_PATHS = {
    // Thin male silhouette
    thinMale: "M50,10 C55,10 58,15 58,22 C58,28 55,32 50,32 C45,32 42,28 42,22 C42,15 45,10 50,10 M50,32 L50,35 M42,40 L50,35 L58,40 M50,35 L50,60 M50,60 L42,85 M50,60 L58,85",
    // Fit male silhouette
    fitMale: "M50,10 C56,10 60,15 60,22 C60,28 56,32 50,32 C44,32 40,28 40,22 C40,15 44,10 50,10 M50,32 L50,35 M38,42 L50,35 L62,42 M50,35 L50,58 M50,58 L38,85 M50,58 L62,85",
    // Thin female silhouette  
    thinFemale: "M50,10 C54,10 57,14 57,20 C57,26 54,30 50,30 C46,30 43,26 43,20 C43,14 46,10 50,10 M50,30 L50,34 M44,38 L50,34 L56,38 M50,34 L50,55 M50,55 L44,85 M50,55 L56,85",
    // Fit female silhouette
    fitFemale: "M50,10 C55,10 58,14 58,20 C58,26 55,30 50,30 C45,30 42,26 42,20 C42,14 45,10 50,10 M50,30 L50,34 M40,40 L50,34 L60,40 M50,34 L50,52 M50,52 L40,85 M50,52 L60,85"
}

const EntryAnimation = ({ onComplete }) => {
    const [phase, setPhase] = useState('transform') // transform, logo, complete
    const [currentTransform, setCurrentTransform] = useState(0)
    const containerRef = useRef(null)

    const transformations = [
        { from: BODY_PATHS.thinMale, to: BODY_PATHS.fitMale, label: 'Transform' },
        { from: BODY_PATHS.thinFemale, to: BODY_PATHS.fitFemale, label: 'Evolve' },
    ]

    useEffect(() => {
        // Progress through transformations
        const timer1 = setTimeout(() => {
            setCurrentTransform(1)
        }, 3000)

        const timer2 = setTimeout(() => {
            setPhase('logo')
        }, 6000)

        const timer3 = setTimeout(() => {
            setPhase('complete')
            onComplete()
        }, 8500)

        return () => {
            clearTimeout(timer1)
            clearTimeout(timer2)
            clearTimeout(timer3)
        }
    }, [onComplete])

    return (
        <div className="entry-animation" ref={containerRef}>
            <AnimatePresence mode="wait">
                {phase === 'transform' && (
                    <motion.div
                        key="transforms"
                        className="transform-stage"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="silhouettes-container">
                            {transformations.map((transform, index) => (
                                <motion.div
                                    key={index}
                                    className={`silhouette-pair ${currentTransform >= index ? 'active' : ''}`}
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{
                                        opacity: currentTransform === index ? 1 : 0.3,
                                        y: 0,
                                        scale: currentTransform === index ? 1 : 0.9
                                    }}
                                    transition={{ duration: 0.8, delay: index * 0.2 }}
                                >
                                    <svg viewBox="0 0 100 100" className="body-svg">
                                        <motion.path
                                            d={transform.from}
                                            fill="none"
                                            stroke="var(--color-text-tertiary)"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            initial={{ pathLength: 0, opacity: 1 }}
                                            animate={{
                                                pathLength: 1,
                                                opacity: currentTransform > index ? 0 : 0.5
                                            }}
                                            transition={{ duration: 1.5, ease: "easeInOut" }}
                                        />
                                        <motion.path
                                            d={transform.to}
                                            fill="none"
                                            stroke="var(--color-accent)"
                                            strokeWidth="2.5"
                                            strokeLinecap="round"
                                            initial={{ pathLength: 0, opacity: 0 }}
                                            animate={{
                                                pathLength: currentTransform >= index ? 1 : 0,
                                                opacity: currentTransform >= index ? 1 : 0
                                            }}
                                            transition={{ duration: 1.8, ease: "easeOut", delay: 0.5 }}
                                        />
                                    </svg>
                                </motion.div>
                            ))}
                        </div>

                        <motion.p
                            className="transform-text"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5 }}
                        >
                            {currentTransform === 0 ? 'Transform' : 'Evolve'}
                        </motion.p>
                    </motion.div>
                )}

                {phase === 'logo' && (
                    <motion.div
                        key="logo"
                        className="logo-stage"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.1 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <motion.div
                            className="logo-container"
                            initial={{ y: 20 }}
                            animate={{ y: 0 }}
                            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                        >
                            <motion.span
                                className="logo-text"
                                initial={{ opacity: 0, letterSpacing: '0.3em' }}
                                animate={{ opacity: 1, letterSpacing: '0.1em' }}
                                transition={{ duration: 1.2, ease: "easeOut" }}
                            >
                                Morph
                            </motion.span>
                            <motion.span
                                className="logo-tagline"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.5 }}
                            >
                                Transform Yourself
                            </motion.span>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}

export default EntryAnimation
