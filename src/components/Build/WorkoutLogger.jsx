import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Trash2, Save, Clock, GripVertical, Check, Search, X } from 'lucide-react'
import './ExerciseModule.css'

// Reuse exercise data for selector
import batch1 from '../../data/exercises_batch_1.json'
const EXERCISE_DB = batch1 // Simplified for demo speed

const WorkoutLogger = () => {
    const [workoutName, setWorkoutName] = useState('Evening Workout')
    const [exercises, setExercises] = useState([])
    const [isSelecting, setIsSelecting] = useState(false)
    const [duration, setDuration] = useState(45)
    const [isSaving, setIsSaving] = useState(false)

    // Add Exercise to List
    const addExercise = (exercise) => {
        setExercises([...exercises, {
            ...exercise,
            id: Date.now(), // unique instance id
            sets: [{ reps: 0, weight: 0, rpe: 0, completed: false }]
        }])
        setIsSelecting(false)
    }

    // Add Set
    const addSet = (exId) => {
        setExercises(exercises.map(ex => {
            if (ex.id === exId) {
                return { ...ex, sets: [...ex.sets, { reps: 0, weight: 0, rpe: 0, completed: false }] }
            }
            return ex
        }))
    }

    // Update Set Data
    const updateSet = (exId, setIdx, field, value) => {
        setExercises(exercises.map(ex => {
            if (ex.id === exId) {
                const newSets = [...ex.sets]
                newSets[setIdx] = { ...newSets[setIdx], [field]: value }
                return { ...ex, sets: newSets }
            }
            return ex
        }))
    }

    // Finish & Save
    const finishWorkout = async () => {
        setIsSaving(true)
        const workoutData = {
            userId: 'user_123', // Hardcoded for V2 demo
            name: workoutName,
            duration,
            exercises: exercises.map(ex => ({
                exerciseId: ex.id,
                name: ex.name,
                sets: ex.sets
            })),
            notes: "Great session!"
        }

        try {
            const res = await fetch('http://localhost:5000/api/workouts', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(workoutData)
            })
            if (res.ok) {
                alert('Workout Saved Successfully!')
                setExercises([]) // Reset
            } else {
                alert('Failed to save workout')
            }
        } catch (e) {
            console.error(e)
            alert('Error saving workout')
        }
        setIsSaving(false)
    }

    return (
        <motion.div className="logger-container" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            {/* Header Controls */}
            <div className="logger-header">
                <input
                    type="text"
                    value={workoutName}
                    onChange={e => setWorkoutName(e.target.value)}
                    className="workout-name-input"
                />
                <div className="duration-picker">
                    <Clock size={16} />
                    <span>{duration} min</span>
                </div>
            </div>

            {/* Exercise List */}
            <div className="logger-exercises">
                {exercises.map((ex, exIdx) => (
                    <div key={ex.id} className="logger-exercise-card">
                        <div className="logger-card-header">
                            <h4>{ex.name}</h4>
                            <button className="icon-btn-sm" onClick={() => {
                                setExercises(exercises.filter(e => e.id !== ex.id))
                            }}>
                                <Trash2 size={16} />
                            </button>
                        </div>

                        <div className="sets-header">
                            <span>Set</span>
                            <span>kg</span>
                            <span>Reps</span>
                            <span>RPE</span>
                            <span>Done</span>
                        </div>

                        {ex.sets.map((set, i) => (
                            <div key={i} className="set-row">
                                <span className="set-num">{i + 1}</span>
                                <input
                                    type="number"
                                    placeholder="0"
                                    value={set.weight || ''}
                                    onChange={e => updateSet(ex.id, i, 'weight', Number(e.target.value))}
                                />
                                <input
                                    type="number"
                                    placeholder="0"
                                    value={set.reps || ''}
                                    onChange={e => updateSet(ex.id, i, 'reps', Number(e.target.value))}
                                />
                                <input
                                    type="number"
                                    placeholder="-"
                                    value={set.rpe || ''}
                                    onChange={e => updateSet(ex.id, i, 'rpe', Number(e.target.value))}
                                />
                                <button
                                    className={`check-btn ${set.completed ? 'completed' : ''}`}
                                    onClick={() => updateSet(ex.id, i, 'completed', !set.completed)}
                                >
                                    <Check size={14} />
                                </button>
                            </div>
                        ))}

                        <button className="add-set-btn" onClick={() => addSet(ex.id)}>
                            <Plus size={14} /> Add Set
                        </button>
                    </div>
                ))}

                <button className="add-exercise-main-btn" onClick={() => setIsSelecting(true)}>
                    <Plus size={20} /> Add Exercise
                </button>
            </div>

            {/* Footer Actions */}
            <div className="logger-footer">
                <button
                    className="finish-btn"
                    onClick={finishWorkout}
                    disabled={isSaving || exercises.length === 0}
                >
                    {isSaving ? 'Saving...' : 'Finish Workout'}
                </button>
            </div>

            {/* Exercise Selector Modal */}
            <AnimatePresence>
                {isSelecting && (
                    <ExerciseSelector
                        onSelect={addExercise}
                        onClose={() => setIsSelecting(false)}
                    />
                )}
            </AnimatePresence>
        </motion.div>
    )
}

const ExerciseSelector = ({ onSelect, onClose }) => {
    const [search, setSearch] = useState('')

    const filtered = EXERCISE_DB.filter(ex =>
        ex.name.toLowerCase().includes(search.toLowerCase())
    )

    return (
        <motion.div
            className="exercise-selector-overlay"
            initial={{ opacity: 0, y: '100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '100%' }}
        >
            <div className="selector-header">
                <h3>Select Exercise</h3>
                <button onClick={onClose}><X size={24} /></button>
            </div>
            <div className="selector-search">
                <Search size={18} />
                <input
                    type="text"
                    placeholder="Search..."
                    autoFocus
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                />
            </div>
            <div className="selector-list">
                {filtered.map(ex => (
                    <button key={ex.id} className="selector-item" onClick={() => onSelect(ex)}>
                        <span>{ex.name}</span>
                        <Plus size={18} />
                    </button>
                ))}
            </div>
        </motion.div>
    )
}

export default WorkoutLogger
